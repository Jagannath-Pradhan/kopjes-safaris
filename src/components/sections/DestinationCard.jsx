import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { destinationHref } from "@/lib/routes";

export default function DestinationCard({ destination, className = "", sizes = "(min-width: 1024px) 33vw, 100vw", priority = false }) {
  return (
    <Link
      href={destinationHref(destination)} 
      className={`group relative block min-h-80 overflow-hidden rounded-2xl bg-night text-stone ${className}`}
    >
      <SafeImage
        src={destination.image}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-sm text-stone/80">{destination.country}</p>
        <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{destination.country}</h3>
        <p className="mt-2 max-w-md text-stone/85">{destination.tagline}</p>
      </div>
    </Link>
  );
}
