import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { countryHref } from "@/lib/routes";

export default function CountryCard({ country, count = 0, priority = false }) {
  const label = count ? `${count} ${count === 1 ? "destination" : "destinations"}` : "Guides coming soon";
  return (
    <Link href={countryHref(country)} className="group relative flex min-h-96 flex-col justify-end overflow-hidden rounded-2xl bg-night text-stone">
      <SafeImage src={country.image} alt="" fill priority={priority}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/35 to-transparent" />
      <div className="relative p-6">
        <p className="text-sm text-stone/75">{label}</p>
        <h2 className="mt-1 text-3xl font-bold">{country.name}</h2>
        <p className="mt-2 text-stone/85">{country.tagline}</p>
      </div>
    </Link>
  );
}