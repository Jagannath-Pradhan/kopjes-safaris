import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

export const getDestinationsByCountry = cache(async (countrySlug) =>
  (await getDestinations()).filter((d) => d.countrySlug === countrySlug)
);

export const getDestinations = cache(async () => visible(await readCollection("destinations")));

export const getFeaturedDestinations = cache(async () => (await getDestinations()).filter((d) => d.featured));

export const getDestination = cache(async (slug) => (await getDestinations()).find((d) => d.slug === slug) ?? null);
