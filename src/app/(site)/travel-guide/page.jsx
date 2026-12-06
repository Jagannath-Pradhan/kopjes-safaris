import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import MonthStrip from "@/components/ui/MonthStrip";
import CtaBand from "@/components/sections/CtaBand";
import { guide } from "@/lib/data/guide";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "Safari travel guide",
  description: "When to go, visas, health, what to pack, safari etiquette and answers to common questions.",
};

export default async function TravelGuidePage() {
  const destinations = await getDestinations();
  return (
    <>
      <PageHero title="Travel guide" intro="Practical answers before you book." image={IMG.zebra} />
      <Container className="py-16 sm:py-24">
        <section aria-labelledby="when">
          <h2 id="when" className="text-3xl font-bold sm:text-4xl">When to go</h2>
          <div className="mt-8 space-y-8">
            {destinations.map((d) => (
              <div key={d.id}>
                <h3 className="text-xl font-bold">{d.name}, {d.country}</h3>
                <p className="mt-1 text-muted">{d.bestTime}.</p>
                <div className="mt-3"><MonthStrip best={d.bestMonths} /></div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="essentials" className="mt-20">
          <h2 id="essentials" className="text-3xl font-bold sm:text-4xl">Essentials</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {guide.essentials.map((e) => (
              <div key={e.title} className="border-t-2 border-night pt-4">
                <h3 className="text-xl font-bold">{e.title}</h3>
                <p className="mt-2 text-muted">{e.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <section aria-labelledby="packing">
            <h2 id="packing" className="text-3xl font-bold">What to pack</h2>
            <ul className="mt-6 space-y-3 text-muted">
              {guide.packing.map((p) => <li key={p} className="border-b border-night/10 pb-3">{p}</li>)}
            </ul>
          </section>
          <section aria-labelledby="etiquette">
            <h2 id="etiquette" className="text-3xl font-bold">Safari etiquette</h2>
            <ul className="mt-6 space-y-3 text-muted">
              {guide.etiquette.map((p) => <li key={p} className="border-b border-night/10 pb-3">{p}</li>)}
            </ul>
          </section>
        </div>

        <section aria-labelledby="faq" className="mt-20 max-w-3xl">
          <h2 id="faq" className="text-3xl font-bold sm:text-4xl">Questions we hear most</h2>
          <div className="mt-8 divide-y divide-night/15 border-y border-night/15">
            {guide.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
      <CtaBand />
    </>
  );
}
