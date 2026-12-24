import Link from "next/link";
import Parallax from "@/components/ui/Parallax";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import DestinationCard from "@/components/sections/DestinationCard";
import ItineraryCard from "@/components/sections/ItineraryCard";
import ActivityCard from "@/components/sections/ActivityCard";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import { getFeaturedDestinations } from "@/lib/repositories/destinations";
import { getFeaturedItineraries } from "@/lib/repositories/itineraries";
import { getActivities, getTestimonials } from "@/lib/repositories/content";
import { IMG } from "@/lib/data/images";

// Static at build time, refreshed at most hourly, or instantly via /api/revalidate.
export const revalidate = 3600;

const promises = [
  { title: "Guides who live here", text: "Every guide is Kenyan, Tanzanian, Batswana, Namibian, Ugandan, Rwandan, Zimbabwen or Zambian, KATO or FGASA certified, and has years of tracking behind them." },
  { title: "Small by design", text: "Camps of twelve guests or fewer, and vehicles that carry at most six, so you are never watching over someone's shoulder." },
  { title: "Money that stays local", text: "Our camps are in community and private conservancies. Fees go to the people and land that protect the wildlife." },
];

export default async function HomePage() {
  const [destinations, itineraries, activities, testimonials] = await Promise.all([
    getFeaturedDestinations(),
    getFeaturedItineraries(),
    getActivities(),
    getTestimonials(),
  ]);
  const [first, ...others] = destinations.slice(0, 3);

  return (
    <>
      <Parallax
        src={IMG.savanna}
        alt="Giraffes and acacia trees on the African plains at sunset"
        priority
        speed={0.1}
        overlay="bg-gradient-to-t from-night/90 via-night/35 to-night/40"
        className="text-stone"
      >
        <Container className="flex min-h-svh flex-col justify-end pb-14 pt-32 sm:pb-24">
          <h1 className="max-w-5xl text-5xl font-extrabold leading-[1.02] sm:text-7xl lg:text-8xl">
            Wake up where the herds are moving.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-stone/90 sm:text-xl">
            Small-group and private safaris across Kenya, Tanzania, Botswana, Uganda, Rwanda, Namibia, Zimbabwe and Zambia, led by guides who grew up in the bush.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/itineraries">Browse itineraries</Button>
            <Button href="/tailor-made" variant="outline">
              Plan a tailor-made trip
            </Button>
          </div>
        </Container>
      </Parallax>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="Where we go"
            intro="Eight places we know well, each at its best at a different time of year."
            href="/destinations"
            linkLabel="See all destinations"
          />
          {first && (
            <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
              <DestinationCard destination={first} className="lg:col-span-2 lg:row-span-2 lg:min-h-[34rem]" sizes="(min-width: 1024px) 66vw, 100vw" priority />
              {others.map((d) => (
                <DestinationCard key={d.id} destination={d} sizes="(min-width: 1024px) 33vw, 100vw" />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {promises.map((p) => (
              <div key={p.title} className="border-t-2 border-night pt-5">
                <h2 className="text-2xl font-bold">{p.title}</h2>
                <p className="mt-3 text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sage py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="Itineraries we run every season"
            intro="Each one is a starting point. Change the dates, the camps or the length."
            href="/itineraries"
            linkLabel="See all itineraries"
          />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {itineraries.slice(0, 3).map((i) => (
              <ItineraryCard key={i.id} itinerary={i} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading title="Things to do out there" href="/activities" linkLabel="All activities" />
        </Container>
        <ul className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:mx-auto lg:max-w-7xl [scrollbar-width:thin]">
          {activities.slice(0, 6).map((a) => (
            <li key={a.id} className="w-[80%] shrink-0 snap-start sm:w-[22rem]">
              <ActivityCard activity={a} className="h-full" sizes="(min-width: 640px) 22rem, 80vw" />
            </li>
          ))}
        </ul>
      </section>

      <Testimonials items={testimonials} />

      <section className="py-20 text-center sm:py-28">
        <Container>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">New to safari? Start with our travel guide.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">When to go, what to pack and how to behave around wildlife.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/travel-guide" variant="dark">Read the guide</Button>
            <Link href="/contact" className="inline-flex items-center px-4 font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Ask a planner
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
