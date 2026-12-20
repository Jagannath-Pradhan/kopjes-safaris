import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

export const getCountries = cache(async () => visible(await readCollection("countries")));
export const getCountry = cache(async (slug) => (await getCountries()).find((c) => c.slug === slug) ?? null);