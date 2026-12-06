import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DestinationCard from "@/components/sections/DestinationCard";
import CtaBand from "@/components/sections/CtaBand";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "Safari destinations in Africa",
  description: "Serengeti, Maasai Mara, Okavango Delta, Etosha, Kruger and Bwindi: where to go and when.",
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  const countries = [...new Set(destinations.map((d) => d.country))];

  return (
    <>
      <PageHero
        title="Six places. Each one at its best at a different time."
        intro={`Across ${countries.length} countries: ${countries.join(", ")}.`}
        image={IMG.elephant}
      />
      <Container className="py-16 sm:py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.id} destination={d} className="min-h-96" priority={i < 3} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
