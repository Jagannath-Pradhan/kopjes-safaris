import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MonthStrip from "@/components/ui/MonthStrip";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeading from "@/components/ui/SectionHeading";
import ItineraryCard from "@/components/sections/ItineraryCard";
import ActivityCard from "@/components/sections/ActivityCard";
import CtaBand from "@/components/sections/CtaBand";
import { getDestination, getDestinations } from "@/lib/repositories/destinations";
import { getItineraries } from "@/lib/repositories/itineraries";
import { getActivities } from "@/lib/repositories/content";

export const revalidate = 3600;

// SSG: pre-render every published destination. Slugs added later by the admin are
// rendered on first request (dynamicParams defaults to true) and then cached.
export async function generateStaticParams() {
  return (await getDestinations()).map((d) => ({ country: d.countrySlug, slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { country, slug } = await params;
  const d = await getDestination(slug);
  if (!d || d.countrySlug !== country) return {};

  return {
    title: `${d.name}, ${d.country}`,
    description: d.summary,
    openGraph: { images: [d.image] },
  };
}

export default async function DestinationPage({ params }) {
  const { country, slug } = await params;
  const destination = await getDestination(slug);
  if (!destination || destination.countrySlug !== country) notFound();

  const [itineraries, activities] = await Promise.all([
    getItineraries({ destination: slug }),
    getActivities({ destination: slug }),
  ]);

  return (
    <>
      <PageHero title={destination.name} intro={destination.tagline} image={destination.image} alt={`${destination.name}, ${destination.country}`}>
        <p className="mt-4 text-stone/75">{destination.country}</p>
        <Link href={`/destinations/${destination.countrySlug}`} className="mt-4 w-fit text-stone/80 underline underline-offset-4 hover:text-gold">
          More in {destination.country}
        </Link>
      </PageHero>

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_20rem] lg:gap-20">
        <div>
          <p className="text-xl font-medium sm:text-2xl">{destination.summary}</p>
          <div className="mt-6 max-w-prose space-y-5 text-lg text-muted">
            {destination.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h2 className="mt-14 text-3xl font-bold">Best time to visit</h2>
          <p className="mt-3 text-muted">{destination.bestTime}.</p>
          <div className="mt-5">
            <MonthStrip best={destination.bestMonths} />
          </div>

          <h2 className="mt-14 text-3xl font-bold">Highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {destination.highlights.map((h) => (
              <li key={h} className="rounded-xl bg-sage px-5 py-4 font-medium">
                {h}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl bg-night p-7 text-stone lg:sticky lg:top-28">
          <dl className="space-y-5">
            <div>
              <dt className="text-sm text-stone/65">Country</dt>
              <dd className="mt-1 font-semibold">{destination.country}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone/65">Ideal for</dt>
              <dd className="mt-1 font-semibold">{destination.idealFor.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone/65">Wildlife you may see</dt>
              <dd className="mt-1 font-semibold">{destination.wildlife.join(", ")}</dd>
            </div>
          </dl>
          <Button href={`/tailor-made?destination=${destination.slug}`} className="mt-7 w-full">
            Plan a trip here
          </Button>
        </aside>
      </Container>

      <Container className="pb-16 sm:pb-24">
        <ul className="grid gap-4 sm:grid-cols-3">
          {destination.gallery.map((src, i) => (
            <li key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night">
              <SafeImage src={src} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </Container>

      {itineraries.length > 0 && (
        <section className="bg-sage py-16 sm:py-24">
          <Container>
            <SectionHeading title={`Itineraries that include ${destination.name}`} />
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {itineraries.map((i) => (
                <ItineraryCard key={i.id} itinerary={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {activities.length > 0 && (
        <section className="py-16 sm:py-24">
          <Container>
            <SectionHeading title="What you can do here" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activities.slice(0, 4).map((a) => (
                <ActivityCard key={a.id} activity={a} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
