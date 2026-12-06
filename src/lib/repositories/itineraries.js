import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

export const getItineraries = cache(async ({ destination } = {}) => {
  const all = visible(await readCollection("itineraries"));
  return destination ? all.filter((i) => i.destinations.includes(destination)) : all;
});

export const getFeaturedItineraries = cache(async () => (await getItineraries()).filter((i) => i.featured));

export const getItinerary = cache(async (slug) => (await getItineraries()).find((i) => i.slug === slug) ?? null);
