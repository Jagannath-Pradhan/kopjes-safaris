import Link from "next/link";
import { site } from "@/config/site";
import Button from "@/components/ui/Button";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-night/85 text-stone backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 xl:h-20">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
        {/* <img src="/kopjes-safaris-sunset-wilderness-logo.png" alt={site.name} className="h-8 w-auto sm:h-10" /> */}
          {site.name}
        </Link>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Button href="/tailor-made" className="hidden sm:inline-flex">
            Plan my safari
          </Button>
          <MobileNav links={site.nav} />
        </div>
      </div>
    </header>
  );
}
