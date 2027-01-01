// import { cache } from "react";
// import { readCollection } from "@/lib/db/store";
// import { visible } from "./helpers";

// export const getItineraries = cache(async ({ destination } = {}) => {
//   const all = visible(await readCollection("itineraries"));
//   return destination ? all.filter((i) => i.destinations.includes(destination)) : all;
// });

// // An itinerary belongs to a country when any of its destinations does.
// export const getItinerariesByCountry = cache(async (countrySlug) => {
//   const [all, places] = await Promise.all([getItineraries(), readCollection("destinations")]);
//   const inCountry = new Set(places.filter((p) => p.countrySlug === countrySlug).map((p) => p.slug));
//   return all.filter((i) => i.destinations.some((slug) => inCountry.has(slug)));
// });

// export const getFeaturedItineraries = cache(async () => (await getItineraries()).filter((i) => i.featured));

// export const getItinerary = cache(async (slug) => (await getItineraries()).find((i) => i.slug === slug) ?? null);





import { cache } from "react";
import { readCollection } from "@/lib/db/store";
import { visible } from "./helpers";

// ---- options used by both the query below and the filter form ----
export const PAGE_SIZE = 9;

export const DURATIONS = {
  short: { label: "Up to 6 nights", match: (n) => n <= 6 },
  medium: { label: "7 to 9 nights", match: (n) => n >= 7 && n <= 9 },
  long: { label: "10 nights or more", match: (n) => n >= 10 },
};

export const SORTS = {
  recommended: { label: "Recommended", compare: (a, b) => (a.order ?? 0) - (b.order ?? 0) },
  "price-low": { label: "Price: low to high", compare: (a, b) => a.priceFrom - b.priceFrom },
  "price-high": { label: "Price: high to low", compare: (a, b) => b.priceFrom - a.priceFrom },
  shortest: { label: "Shortest first", compare: (a, b) => a.nights - b.nights },
  longest: { label: "Longest first", compare: (a, b) => b.nights - a.nights },
};

// ---- loading ----
// Every itinerary is enriched with the countries its destinations belong to, so
// "multi-country" is worked out from the data instead of being typed in by hand.
const loadAll = cache(async () => {
  const [items, places, countries] = await Promise.all([
    readCollection("itineraries"),
    readCollection("destinations"),
    readCollection("countries"),
  ]);
  const countryOf = new Map(places.map((p) => [p.slug, p.countrySlug]));
  const nameOf = new Map(countries.map((c) => [c.slug, c.name]));

  return visible(items).map((i) => {
    const slugs = [...new Set(i.destinations.map((s) => countryOf.get(s)).filter(Boolean))];
    return {
      ...i,
      countries: slugs,
      countryNames: slugs.map((s) => nameOf.get(s)).filter(Boolean),
      isCombo: slugs.length > 1,
    };
  });
});

export const getItineraries = cache(async ({ destination } = {}) => {
  const all = await loadAll();
  return destination ? all.filter((i) => i.destinations.includes(destination)) : all;
});

export const getItinerariesByCountry = cache(async (countrySlug) =>
  (await loadAll()).filter((i) => i.countries.includes(countrySlug))
);

export const getFeaturedItineraries = cache(async () => (await loadAll()).filter((i) => i.featured));

export const getItinerary = cache(async (slug) => (await loadAll()).find((i) => i.slug === slug) ?? null);

// ---- filter + sort + paginate ----
// With a database you would push this work into the query (WHERE, ORDER BY, LIMIT/OFFSET).
// The function signature and the returned shape stay the same, so the page does not change.
export async function queryItineraries({ country, type, duration, theme, sort, page = 1, pageSize = PAGE_SIZE } = {}) {
  let list = await loadAll();

  if (country) list = list.filter((i) => i.countries.includes(country));
  if (type === "combo") list = list.filter((i) => i.isCombo);
  if (type === "single") list = list.filter((i) => !i.isCombo);
  if (duration && Object.hasOwn(DURATIONS, duration)) list = list.filter((i) => DURATIONS[duration].match(i.nights));
  if (theme) list = list.filter((i) => i.themes?.includes(theme));

  const { compare } = Object.hasOwn(SORTS, sort) ? SORTS[sort] : SORTS.recommended;
  list = [...list].sort(compare);

  const total = list.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Number(page) || 1), pageCount); // clamp bad ?page= values

  return {
    items: list.slice((current - 1) * pageSize, current * pageSize),
    total,
    page: current,
    pageCount,
    pageSize,
  };
}