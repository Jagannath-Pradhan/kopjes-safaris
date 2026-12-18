import Container from "@/components/ui/Container";
import { site } from "@/config/site";

export default function LegalPage({ doc }) {
  return (
    <>
      <header className="bg-night pb-14 pt-32 text-stone sm:pb-20 sm:pt-40">
        <Container>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{doc.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-stone/80">{doc.intro}</p>
          <p className="mt-4 text-sm text-stone/60">Last updated: {doc.updated}</p>
        </Container>
      </header>

      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold text-muted">On this page</p>
          <ol className="mt-4 space-y-2 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="underline-offset-4 hover:underline">{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-12">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
              <h2 id={`${s.id}-title`} className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
              <div className="mt-4 space-y-4 text-lg text-muted">
                {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
                {s.list && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-gold">
                    {s.list.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <p className="border-t border-night/15 pt-8 text-lg text-muted">
            Questions about this page? Email{" "}
            <a href={`mailto:${site.contact.email}`} className="font-semibold text-night underline decoration-gold decoration-2 underline-offset-4">
              {site.contact.email}
            </a>.
          </p>
        </div>
      </Container>
    </>
  );
}