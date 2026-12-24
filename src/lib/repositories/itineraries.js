import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

export const getItineraries = cache(async ({ destination } = {}) => {
  const all = visible(await readCollection("itineraries"));
  return destination ? all.filter((i) => i.destinations.includes(destination)) : all;
});

// An itinerary belongs to a country when any of its destinations does.
export const getItinerariesByCountry = cache(async (countrySlug) => {
  const [all, places] = await Promise.all([getItineraries(), readCollection("destinations")]);
  const inCountry = new Set(places.filter((p) => p.countrySlug === countrySlug).map((p) => p.slug));
  return all.filter((i) => i.destinations.some((slug) => inCountry.has(slug)));
});

export const getFeaturedItineraries = cache(async () => (await getItineraries()).filter((i) => i.featured));

export const getItinerary = cache(async (slug) => (await getItineraries()).find((i) => i.slug === slug) ?? null);
