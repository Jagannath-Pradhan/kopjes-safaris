// import Container from "@/components/ui/Container";
// import PageHero from "@/components/ui/PageHero";
// import DestinationCard from "@/components/sections/DestinationCard";
// import CtaBand from "@/components/sections/CtaBand";
// import { getDestinations } from "@/lib/repositories/destinations";
// import { IMG } from "@/lib/data/images";

// export const revalidate = 3600;
// export const metadata = {
//   title: "Safari destinations in Africa",
//   description: "Serengeti, Maasai Mara, Okavango Delta, Etosha, Kruger and Bwindi: where to go and when.",
// };

// export default async function DestinationsPage() {
//   const destinations = await getDestinations();
//   const countries = [...new Set(destinations.map((d) => d.country))];

//   return (
//     <>
//       <PageHero
//         title="Six places. Each one at its best at a different time."
//         intro={`Across ${countries.length} countries: ${countries.join(", ")}.`}
//         image={IMG.elephant}
//       />
//       <Container className="py-16 sm:py-24">
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           {destinations.map((d, i) => (
//             <DestinationCard key={d.id} destination={d} className="min-h-96" priority={i < 3} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
//           ))}
//         </div>
//       </Container>
//       <CtaBand />
//     </>
//   );
// }


import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import CountryCard from "@/components/sections/CountryCard";
import CtaBand from "@/components/sections/CtaBand";
import { getCountries } from "@/lib/repositories/countries";
import { getDestinations } from "@/lib/repositories/destinations";
import { IMG } from "@/lib/data/images";

export const revalidate = 3600;
export const metadata = {
  title: "Safari destinations in Africa",
  description: "Safaris in Tanzania, Kenya, Botswana, Uganda, Rwanda, Namibia, Zimbabwe and Zambia.",
};

export default async function DestinationsPage() {
  const [countries, destinations] = await Promise.all([getCountries(), getDestinations()]);
  const countFor = (slug) => destinations.filter((d) => d.countrySlug === slug).length;

  return (
    <>
      <PageHero title="Choose a country, then choose your place in it."
        intro="Eight countries, each with its own wildlife, seasons and style of safari." image={IMG.elephant} />
      <Container className="py-16 sm:py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((c, i) => (
            <CountryCard key={c.id} country={c} count={countFor(c.slug)} priority={i < 4} />
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}