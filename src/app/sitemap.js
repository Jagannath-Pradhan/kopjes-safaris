import { site } from "@/config/site";
import { getDestinations } from "@/lib/repositories/destinations";
import { getItineraries } from "@/lib/repositories/itineraries";
import { getCountries } from "@/lib/repositories/countries";
import { countryHref, destinationHref } from "@/lib/routes";


const staticRoutes = ["", "/destinations", "/itineraries", "/activities", "/vehicles", "/travel-guide", "/tailor-made", "/about", "/contact"];

export default async function sitemap() {
  const [countries, destinations, itineraries] = await Promise.all([getCountries(), getDestinations(), getItineraries()]);
  return [
    ...staticRoutes.map((p) => ({ url: `${site.url}${p}` })),
    ...site.legal.map((l) => ({ url: `${site.url}${l.href}` })),
    ...countries.map((c) => ({ url: `${site.url}${countryHref(c)}` })),
    ...destinations.map((d) => ({ url: `${site.url}${destinationHref(d)}` })),
    ...itineraries.map((i) => ({ url: `${site.url}/itineraries/${i.slug}` })),
  ];
}
