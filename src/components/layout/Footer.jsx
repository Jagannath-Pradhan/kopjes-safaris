// import Link from "next/link";
// import { site } from "@/config/site";
// import Container from "@/components/ui/Container";

// export default function Footer() {
//   return (
//     <footer className="bg-night text-stone">
//       <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
//         <div>
//           <p className="font-display text-2xl font-extrabold">{site.name}</p>
//           <p className="mt-4 max-w-sm text-stone/75">{site.description}</p>
//         </div>
//         <nav aria-label="Footer">
//           <p className="font-display text-lg font-semibold">Explore</p>
//           <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-stone/80 md:grid-cols-1">
//             {site.nav.map((l) => (
//               <li key={l.href}>
//                 <Link href={l.href} className="hover:text-gold">
//                   {l.label}
//                 </Link>
//               </li>
//             ))}
//             <li>
//               <Link href="/tailor-made" className="hover:text-gold">
//                 Tailor-made safaris
//               </Link>
//             </li>
//           </ul>
//         </nav>
//         <address className="not-italic">
//           <p className="font-display text-lg font-semibold">Talk to a safari planner</p>
//           <ul className="mt-4 space-y-2 text-stone/80">
//             <li>
//               <a href={`mailto:${site.contact.email}`} className="hover:text-gold">
//                 {site.contact.email}
//               </a>
//             </li>
//             <li>
//               <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
//                 {site.contact.phone}
//               </a>
//             </li>
//             <li>{site.contact.address}</li>
//             <li>{site.contact.hours}</li>
//           </ul>
//         </address>
//       </Container>
//       <div className="border-t border-stone/15">
//         <Container className="flex flex-col gap-2 py-6 text-sm text-stone/60 sm:flex-row sm:justify-between">
//           <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
//           <p>Licensed and insured safari operator.</p>
//         </Container>
//       </div>
//     </footer>
//   );
// }






import Link from "next/link";
import { site } from "@/config/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SocialIcon from "@/components/ui/SocialIcon";
import { getCountries } from "@/lib/repositories/countries";
import { countryHref } from "@/lib/routes";

const planLinks = [
  { href: "/itineraries", label: "Itineraries" },
  { href: "/activities", label: "Activities" },
  { href: "/vehicles", label: "Our vehicles" },
  { href: "/travel-guide", label: "Travel guide" },
  { href: "/tailor-made", label: "Tailor-made safaris" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
];

const linkClass = "text-stone/75 transition-colors hover:text-gold";

function Column({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold text-stone/55">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

// Server component. Destination links come from the repository, so anything the
// admin publishes later shows up here without a code change.
export default async function Footer() {
  const countries = await getCountries();
  const { contact, socials } = site;
  const tel = contact.phone.replace(/\s/g, "");

  return (
    <footer className="relative overflow-hidden bg-night text-stone">
      {/* Call to action */}
      <Container className="grid gap-10 border-b border-stone/15 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <p className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
          Your safari starts with a conversation.
        </p>
        <div>
          <p className="max-w-sm text-lg text-stone/75">
            Tell a planner when you want to travel and what you hope to see. You will get a route and a price within one working day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/tailor-made">Plan my safari</Button>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center rounded-full border border-stone/40 px-6 py-3 text-sm font-semibold transition-colors hover:bg-stone/10"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </Container>

      {/* Brand + links */}
      <Container className="grid gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="font-display text-3xl font-extrabold tracking-tight">
            {site.name}
          </Link>
          <p className="mt-4 max-w-sm text-stone/70">{site.description}</p>
          <ul className="mt-7 flex flex-wrap gap-3" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-stone/25 transition-colors hover:border-gold hover:bg-gold hover:text-night"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-8 lg:pl-8 ">
          <Column title="Destinations">
            <ul className="space-y-3">
              {countries.map((c) => (                                   // was destinations.map((d) => (
                <li key={c.id}>
                  <Link href={countryHref(c)} className={linkClass}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Plan your trip">
            <ul className="space-y-3">
              {planLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>

          <div className="col-span-2 sm:col-span-1">
            <Column title="Get in touch">
              <address className="space-y-4 not-italic">
                <p>
                  <a href={`tel:${tel}`} className="font-display text-xl font-semibold transition-colors hover:text-gold">
                    {contact.phone}
                  </a>
                </p>
                <p className="text-stone/75">{contact.address}</p>
                <p className="text-stone/75">{contact.hours}</p>
              </address>
            </Column>
          </div>
        </nav>
      </Container>

      {/* Oversized wordmark */}
      {/* <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[30vw] font-extrabold leading-[0.8] text-stone/[0.05]"
      >
        Kopje
      </p> */}

      {/* Bottom bar */}
      <div className="relative border-t border-stone/15">
        <Container className="flex flex-col items-start gap-3 py-6 text-sm text-stone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {/* &copy; {new Date().getFullYear()} {site.name}. Licensed and insured safari operator. */}
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Designed and developed by <a href={site.author.url} target="_blank" rel="noopener noreferrer" className="font-medium text-stone/80 transition-colors hover:text-gold">
              {site.author.name}
            </a>
          </p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#" className="font-medium text-stone/80 transition-colors hover:text-gold">
                Back to top
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
