import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

export const getActivities = cache(async ({ destination } = {}) => {
  const all = visible(await readCollection("activities"));
  return destination ? all.filter((a) => a.destinations.includes(destination)) : all;
});

export const getVehicles = cache(async () => visible(await readCollection("vehicles")));

export const getTestimonials = cache(async () => visible(await readCollection("testimonials")));
