import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import ItineraryCard from "@/components/sections/ItineraryCard";
import CtaBand from "@/components/sections/CtaBand";
import { getItineraries } from "@/lib/repositories/itineraries";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const metadata = {
  title: "Safari itineraries",
  description: "Ready-to-book safari itineraries across East and southern Africa, from 5 to 9 nights.",
};

// SSR on purpose: the filter lives in the URL (?destination=serengeti) so results are shareable.
export default async function ItinerariesPage({ searchParams }) {
  const { destination } = await searchParams;
  const [itineraries, destinations] = await Promise.all([getItineraries({ destination }), getDestinations()]);
  const active = destinations.find((d) => d.slug === destination);

  const chip = (on) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${on ? "border-night bg-night text-stone" : "border-night/30 hover:border-night"}`;

  return (
    <>
      <PageHero title="Itineraries" intro="Every trip is private to your group. Use these as a starting point and change anything." image={IMG.vehicle} />
      <Container className="py-16 sm:py-24">
        <nav aria-label="Filter by destination" className="flex flex-wrap gap-2">
          <Link href="/itineraries" className={chip(!destination)} aria-current={!destination ? "page" : undefined}>
            All
          </Link>
          {destinations.map((d) => (
            <Link key={d.id} href={`/itineraries?destination=${d.slug}`} className={chip(destination === d.slug)} aria-current={destination === d.slug ? "page" : undefined}>
              {d.name}
            </Link>
          ))}
        </nav>

        {itineraries.length ? (
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {itineraries.map((i) => (
              <ItineraryCard key={i.id} itinerary={i} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-sage p-10">
            <h2 className="text-2xl font-bold">No set itinerary for {active?.name ?? "this destination"} yet.</h2>
            <p className="mt-3 text-muted">We can still build one. Tell us your dates and we will design it for you.</p>
            <Link href="/tailor-made" className="mt-6 inline-block font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Start a tailor-made trip
            </Link>
          </div>
        )}
      </Container>
      <CtaBand />
    </>
  );
}
