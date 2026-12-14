import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const metadata = {
  title: "Tailor-made safaris",
  description: "Tell us your dates, group and interests and we will design a private safari around them.",
};

const steps = [
  { title: "Tell us what you want", text: "Fill in the form below. Rough ideas are fine." },
  { title: "Get a route and a price", text: "A planner who has been to every camp replies within one working day with a proposed route." },
  { title: "Adjust until it is right", text: "Swap camps, add a balloon flight, change the dates. We rework it as many times as needed." },
  { title: "Confirm and travel", text: "We book everything, send your pre-departure pack and are on call throughout the trip." },
];

// SSR: reads ?destination= so a destination page can pre-select its place in the form.
export default async function TailorMadePage({ searchParams }) {
  const { destination = "" } = await searchParams;
  const destinations = await getDestinations();

  return (
    <>
      <PageHero title="A safari built around you" intro="Private vehicle, your dates, your pace." image={IMG.camp} />
      <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="not-italic self-start lg:sticky lg:top-24">
          <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
          <ol className="mt-8 space-y-7">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold font-bold">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Request your trip</h2>
          <EnquiryForm type="tailor-made" destinations={destinations} defaultDestination={destination} />
        </div>
      </Container>
    </>
  );
}
