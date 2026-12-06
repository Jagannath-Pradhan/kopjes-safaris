import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SafeImage from "@/components/ui/SafeImage";
import CtaBand from "@/components/sections/CtaBand";
import { getVehicles } from "@/lib/repositories/content";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "Our vehicles",
  description: "Safari vehicles built for viewing and photography, with a window seat for every guest.",
};

export default async function VehiclesPage() {
  const vehicles = await getVehicles();
  return (
    <>
      <PageHero title="Built for watching, not just getting there" intro="Every vehicle is serviced before each trip and carries a radio, first aid kit and recovery gear." image={IMG.vehicle} />
      <Container className="space-y-20 py-16 sm:py-24">
        {vehicles.map((v, i) => (
          <article key={v.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-night ${i % 2 ? "lg:order-2" : ""}`}>
              <SafeImage src={v.image} alt={v.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">{v.name}</h2>
              <p className="mt-2 font-medium text-acacia">{v.seats}. Best for {v.bestFor.toLowerCase()}.</p>
              <p className="mt-4 text-lg text-muted">{v.description}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {v.features.map((f) => (
                  <li key={f} className="rounded-xl bg-sage px-4 py-3 text-sm font-medium">{f}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Container>
      <CtaBand />
    </>
  );
}
