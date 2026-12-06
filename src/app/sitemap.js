import { site } from "@/config/site";
import { getDestinations } from "@/lib/repositories/destinations";
import { getItineraries } from "@/lib/repositories/itineraries";

const staticRoutes = ["", "/destinations", "/itineraries", "/activities", "/vehicles", "/travel-guide", "/tailor-made", "/about", "/contact"];

export default async function sitemap() {
  const [destinations, itineraries] = await Promise.all([getDestinations(), getItineraries()]);
  return [
    ...staticRoutes.map((p) => ({ url: `${site.url}${p}` })),
    ...destinations.map((d) => ({ url: `${site.url}/destinations/${d.slug}` })),
    ...itineraries.map((i) => ({ url: `${site.url}/itineraries/${i.slug}` })),
  ];
}
