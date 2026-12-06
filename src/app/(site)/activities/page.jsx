import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import ActivityCard from "@/components/sections/ActivityCard";
import CtaBand from "@/components/sections/CtaBand";
import { getActivities } from "@/lib/repositories/content";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "Safari activities",
  description: "Game drives, walking safaris, balloon flights, gorilla trekking, mokoro trips and more.",
};

export default async function ActivitiesPage() {
  const [activities, destinations] = await Promise.all([getActivities(), getDestinations()]);
  const nameOf = (slug) => destinations.find((d) => d.slug === slug)?.name;

  return (
    <>
      <PageHero title="More than a drive in a jeep" intro="Mix and match. Most itineraries include several of these." image={IMG.giraffe} />
      <Container className="py-16 sm:py-24">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((a) => (
            <li key={a.id} className="flex flex-col">
              <ActivityCard activity={a} className="min-h-80" />
              <p className="mt-4 text-muted">{a.description}</p>
              <p className="mt-2 text-sm font-medium">Where: {a.destinations.map(nameOf).filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand />
    </>
  );
}
