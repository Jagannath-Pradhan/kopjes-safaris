import { IMG } from "./images";

// One record per country card on /destinations. `slug` is what destinations point to
// through their `countrySlug` field.
const countries = [
  { id: "cty_tanzania", slug: "tanzania", name: "Tanzania", tagline: "The Great Migration and the highest peak in Africa", summary: "Vast plains, crater wildlife and Kilimanjaro on the horizon.", image: IMG.savanna, published: true, order: 1 },
  { id: "cty_kenya", slug: "kenya", name: "Kenya", tagline: "Where the classic safari began", summary: "Big cats, Maasai culture and river crossings in the Mara.", image: IMG.lion, published: true, order: 2 },
  { id: "cty_botswana", slug: "botswana", name: "Botswana", tagline: "Wild water and big elephant herds", summary: "The Okavango Delta, Chobe and the Kalahari, in small camps.", image: IMG.elephant, published: true, order: 3 },
  { id: "cty_uganda", slug: "uganda", name: "Uganda", tagline: "Mountain gorillas and the Pearl of Africa", summary: "Forest treks, chimpanzees and tree-climbing lions.", image: IMG.camp, published: true, order: 4 },
  { id: "cty_rwanda", slug: "rwanda", name: "Rwanda", tagline: "Gorillas in the land of a thousand hills", summary: "Volcano treks and a small, well-run country that is easy to travel.", image: IMG.leopard, published: true, order: 5 },
  { id: "cty_namibia", slug: "namibia", name: "Namibia", tagline: "Desert dunes, empty roads and huge skies", summary: "Waterhole wildlife at Etosha and the red dunes of Sossusvlei.", image: IMG.giraffe, published: true, order: 6 },
  { id: "cty_zimbabwe", slug: "zimbabwe", name: "Zimbabwe", tagline: "Victoria Falls and the elephants of Hwange", summary: "Walking safaris, canoeing on the Zambezi and the world's largest curtain of water.", image: IMG.zebra, published: true, order: 7 },
  { id: "cty_zambia", slug: "zambia", name: "Zambia", tagline: "The home of the walking safari", summary: "South Luangwa's leopards and canoe trips on the Lower Zambezi.", image: IMG.vehicle, published: true, order: 8 },
];

export default countries;