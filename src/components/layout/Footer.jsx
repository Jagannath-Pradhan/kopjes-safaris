import Link from "next/link";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-night text-stone">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-extrabold">{site.name}</p>
          <p className="mt-4 max-w-sm text-stone/75">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-display text-lg font-semibold">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-stone/80 md:grid-cols-1">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tailor-made" className="hover:text-gold">
                Tailor-made safaris
              </Link>
            </li>
          </ul>
        </nav>
        <address className="not-italic">
          <p className="font-display text-lg font-semibold">Talk to a safari planner</p>
          <ul className="mt-4 space-y-2 text-stone/80">
            <li>
              <a href={`mailto:${site.contact.email}`} className="hover:text-gold">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {site.contact.phone}
              </a>
            </li>
            <li>{site.contact.address}</li>
            <li>{site.contact.hours}</li>
          </ul>
        </address>
      </Container>
      <div className="border-t border-stone/15">
        <Container className="flex flex-col gap-2 py-6 text-sm text-stone/60 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Licensed and insured safari operator.</p>
        </Container>
      </div>
    </footer>
  );
}
