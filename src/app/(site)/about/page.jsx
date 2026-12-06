import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import { getTestimonials } from "@/lib/repositories/content";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "About us",
  description: "A Nairobi-based safari company run by guides, conservationists and planners.",
};

const values = [
  { title: "Guides first", text: "We hire for tracking skill and character, pay above the market rate and send guides on yearly training." },
  { title: "Fewer vehicles, better sightings", text: "We favour private conservancies and cap group sizes so sightings are quiet." },
  { title: "Honest pricing", text: "One price per trip. Park fees, flights and transfers are in it, and the exclusions are listed on every itinerary page." },
];

const team = [
  { name: "Joseph Mwangi", role: "Head guide, Maasai Mara", bio: "Twenty years guiding in the Mara, and the reason many guests come back." },
  { name: "Amina Hassan", role: "Safari planner", bio: "Has stayed in every camp we use and builds routes that avoid long drives." },
  { name: "Kabelo Dube", role: "Botswana operations", bio: "Grew up near the Delta and runs our flights and mokoro logistics." },
];

export default async function AboutPage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <PageHero title="We are a small team that loves long mornings in the bush." intro="Founded in Nairobi and run by guides, conservationists and planners." image={IMG.lion} />

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <h2 className="text-3xl font-bold sm:text-5xl">Why we started</h2>
        <div className="space-y-5 text-lg text-muted">
          <p>Kopje Safaris began when a group of guides noticed that the best sightings were rarely on the standard routes. A kopje is a small rock outcrop on the plains, where a lion lies in the shade or a guide stops to scan the horizon.</p>
          <p>Today we plan trips across six countries. We still do it the same way: one planner who knows the ground, a private guide and a route that follows the animals instead of a brochure.</p>
        </div>
      </Container>

      <section className="bg-sage py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-bold sm:text-5xl">What we stand for</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-night pt-5">
                <h3 className="text-2xl font-bold">{v.title}</h3>
                <p className="mt-3 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <h2 className="text-3xl font-bold sm:text-5xl">People you will talk to</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {team.map((p) => (
            <li key={p.name}>
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-sm font-medium text-acacia">{p.role}</p>
              <p className="mt-3 text-muted">{p.bio}</p>
            </li>
          ))}
        </ul>
      </Container>

      <Testimonials items={testimonials} title="In our guests' words" />
      <CtaBand />
    </>
  );
}
