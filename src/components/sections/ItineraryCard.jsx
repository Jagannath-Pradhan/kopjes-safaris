import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import { formatPrice } from "@/lib/utils";

export default function ItineraryCard({ itinerary }) {
  return (
    <article className="group flex flex-col">
      <Link href={`/itineraries/${itinerary.slug}`} className="relative block aspect-4/3 overflow-hidden rounded-2xl bg-night">
        <SafeImage
          src={itinerary.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="mt-4 flex items-baseline justify-between gap-4 text-sm text-muted">
        <p>{itinerary.nights} nights</p>
        <p>From {formatPrice(itinerary.priceFrom)} per person</p>
      </div>
      {itinerary.countryNames?.length > 0 && (
        <p className="mt-3 text-sm font-medium text-acacia">
          {itinerary.countryNames.join(" and ")}
          {itinerary.isCombo && " (multi-country)"}
        </p>
      )}
      <h3 className="mt-1 text-2xl font-bold">
        <Link href={`/itineraries/${itinerary.slug}`} className="hover:text-acacia">
          {itinerary.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{itinerary.summary}</p>
    </article>
  );
}
