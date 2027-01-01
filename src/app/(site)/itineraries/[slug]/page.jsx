import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CtaBand from "@/components/sections/CtaBand";
import { getItinerary, getItineraries } from "@/lib/repositories/itineraries";
import { getDestinations } from "@/lib/repositories/destinations";
import { formatPrice } from "@/lib/utils";
import { destinationHref } from "@/lib/routes";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getItineraries()).map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const i = await getItinerary(slug);
  if (!i) return {};
  return { title: i.title, description: i.summary, openGraph: { images: [i.image] } };
}

export default async function ItineraryPage({ params }) {
  const { slug } = await params;
  const [itinerary, destinations] = await Promise.all([getItinerary(slug), getDestinations()]);
  if (!itinerary) notFound();

  const places = itinerary.destinations.map((s) => destinations.find((d) => d.slug === s)).filter(Boolean);

  return (
    <>
      <PageHero title={itinerary.title} intro={itinerary.summary} image={itinerary.image} alt={itinerary.title} />

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <h2 className="text-3xl font-bold">Day by day</h2>
          <ol className="mt-8 border-l-2 border-night/20">
            {itinerary.days.map((d) => (
              <li key={d.day} className="relative pb-10 pl-8 last:pb-0">
                <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-gold ring-4 ring-stone" aria-hidden="true" />
                <p className="text-sm font-medium text-muted">Day {d.day}</p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">{d.title}</h3>
                <p className="mt-2 max-w-prose text-muted">{d.text}</p>
                {d.overnight && <p className="mt-2 text-sm font-medium">Overnight: {d.overnight}</p>}
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Included</h2>
              <ul className="mt-4 space-y-2 text-muted">
                {itinerary.included.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Not included</h2>
              <ul className="mt-4 space-y-2 text-muted">
                {itinerary.excluded.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-night p-7 text-stone lg:sticky lg:top-28">
          <p className="text-sm text-stone/65">From</p>
          <p className="font-display text-4xl font-extrabold">{formatPrice(itinerary.priceFrom)}</p>
          <p className="text-sm text-stone/65">per person, sharing a room</p>
          <dl className="mt-6 space-y-4 border-t border-stone/15 pt-6">
          <div className="flex justify-between gap-4"><dt className="text-stone/65">Countries</dt><dd className="text-right font-semibold">{itinerary.countryNames.join(", ")}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-stone/65">Length</dt><dd className="font-semibold">{itinerary.nights} nights</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-stone/65">Pace</dt><dd className="font-semibold">{itinerary.pace}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-stone/65">Group</dt><dd className="font-semibold">{itinerary.groupSize}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-stone/65">Best season</dt><dd className="text-right font-semibold">{itinerary.bestSeason}</dd></div>
          </dl>
          <Button href={`/contact?trip=${encodeURIComponent(itinerary.title)}`} className="mt-7 w-full">
            Enquire about this trip
          </Button>
          <ul className="mt-6 space-y-2 text-sm text-stone/75">
            {places.map((p) => (
              <li key={p.id}>
                <Link href={destinationHref(p)} className="underline underline-offset-4 hover:text-gold">
                  About {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
      <CtaBand />
    </>
  );
}
