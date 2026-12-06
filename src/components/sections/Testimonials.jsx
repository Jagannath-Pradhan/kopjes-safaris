import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function Stars({ rating }) {
  return (
    <p className="text-gold" role="img" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-sage">{"★".repeat(5 - rating)}</span>
    </p>
  );
}

export default function Testimonials({ items, title = "What guests say after they get home" }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <section className="bg-night py-20 text-stone sm:py-28">
      <Container>
        <SectionHeading title={title} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <figure>
            <Stars rating={lead.rating} />
            <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug sm:text-4xl">
              {lead.quote}
            </blockquote>
            <figcaption className="mt-6 text-stone/75">
              {lead.name}, {lead.from}. {lead.trip}.
            </figcaption>
          </figure>
          <ul className="divide-y divide-stone/15">
            {rest.slice(0, 3).map((t) => (
              <li key={t.id} className="py-6 first:pt-0">
                <Stars rating={t.rating} />
                <p className="mt-3 text-stone/90">{t.quote}</p>
                <p className="mt-3 text-sm text-stone/65">
                  {t.name}, {t.from}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
