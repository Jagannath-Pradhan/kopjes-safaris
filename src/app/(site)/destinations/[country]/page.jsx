import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import DestinationCard from "@/components/sections/DestinationCard";
import CtaBand from "@/components/sections/CtaBand";
import { getCountries, getCountry } from "@/lib/repositories/countries";
import { getDestinationsByCountry } from "@/lib/repositories/destinations";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getCountries()).map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }) {
  const { country: slug } = await params;
  const country = await getCountry(slug);
  if (!country) return {};
  return { title: `Safaris in ${country.name}`, description: country.summary, openGraph: { images: [country.image] } };
}

export default async function CountryPage({ params }) {
  const { country: slug } = await params;
  const country = await getCountry(slug);
  if (!country) notFound();

  const places = await getDestinationsByCountry(slug);

  return (
    <>
      <PageHero title={country.name} intro={country.tagline} image={country.image} alt={country.name}>
        <Link href="/destinations" className="mt-4 w-fit text-stone/80 underline underline-offset-4 hover:text-gold">
          All destinations
        </Link>
      </PageHero>

      <Container className="py-16 sm:py-24">
        <p className="max-w-2xl text-xl font-medium sm:text-2xl">{country.summary}</p>

        {places.length ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((d) => <DestinationCard key={d.id} destination={d} className="min-h-96" />)}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl bg-sage p-10">
            <h2 className="text-2xl font-bold">Our {country.name} guides are being written.</h2>
            <p className="mt-3 max-w-xl text-muted">We can still plan a trip here. Tell us your dates and what you hope to see.</p>
            <Link href="/tailor-made" className="mt-6 inline-block font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Start a tailor-made trip
            </Link>
          </div>
        )}
      </Container>
      {itineraries.length > 0 && (
  <section className="bg-sage py-16 sm:py-24">
    <Container>
      <SectionHeading title={`${country.name} itineraries`} href={`/itineraries?country=${country.slug}`} linkLabel="See all and filter" />
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {itineraries.slice(0, 3).map((i) => <ItineraryCard key={i.id} itinerary={i} />)}
      </div>
    </Container>
  </section>
)}
      <CtaBand />
    </>
  );
}