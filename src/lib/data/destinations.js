import { IMG } from "./images";

// RULES FOR THIS FILE
// 1. `slug` must be unique across ALL destinations (itineraries and activities refer to places by slug).
//    Victoria Falls and Lake Kariba exist in two countries, so the Zambian ones end in "-zambia".
// 2. `countrySlug` must match a slug in countries.js.
// 3. Set `featured: true` on exactly 3 places: they fill the "Where we go" block on the home page.
// 4. Photos rotate through IMG as placeholders. Add `img: "lion"` to a record, or replace
//    `image` and `gallery` with real URLs, when you have proper photography.

const keys = Object.keys(IMG);
let n = 0;

const forCountry = (country, countrySlug) => (record) => {
  const { img, ...rest } = record;
  const i = n++;
  const pic = (k) => IMG[keys[(i + k) % keys.length]];
  return {
    id: `dst_${record.slug}`,
    country,
    countrySlug,
    image: IMG[img] ?? pic(0),
    gallery: [pic(1), pic(2), pic(3)],
    featured: false,
    published: true,
    order: i + 1,
    ...rest,
  };
};

const JUN_OCT = [6, 7, 8, 9, 10];
const MAY_OCT = [5, 6, 7, 8, 9, 10];
const GORILLA = [12, 1, 2, 6, 7, 8, 9];

const tanzania = forCountry("Tanzania", "tanzania");
const kenya = forCountry("Kenya", "kenya");
const botswana = forCountry("Botswana", "botswana");
const uganda = forCountry("Uganda", "uganda");
const rwanda = forCountry("Rwanda", "rwanda");
const namibia = forCountry("Namibia", "namibia");
const zimbabwe = forCountry("Zimbabwe", "zimbabwe");
const zambia = forCountry("Zambia", "zambia");

const destinations = [
  // ---------------- TANZANIA ----------------
  tanzania({
    slug: "serengeti", name: "Serengeti National Park", featured: true, img: "savanna",
    tagline: "Endless plains and the Great Migration",
    summary: "Over a million wildebeest, a dense lion population and horizons that disappear into grass.",
    description: [
      "The Serengeti is the safari most people picture: open plains, lone acacias and herds moving in every direction. The migration circles the ecosystem all year, so some part of the park always has the action.",
      "We time every stay to where the herds are, and use smaller camps that move with the season so you spend less time driving and more time watching.",
    ],
    highlights: ["Migration river crossings", "Calving season on the southern plains", "Sunrise balloon flights", "Big cat sightings"],
    wildlife: ["Lion", "Cheetah", "Leopard", "Wildebeest", "Elephant", "Hippo"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10],
    bestTime: "June to October for river crossings, January to February for calving",
    idealFor: ["First safari", "Photographers", "Families with teens"],
  }),
  tanzania({
    slug: "ngorongoro-crater", name: "Ngorongoro Crater",
    tagline: "A volcanic caldera packed with wildlife",
    summary: "A collapsed volcano whose floor holds one of Africa's densest concentrations of animals.",
    description: [
      "The crater walls rise about 600 metres around a flat floor of grassland, lake and forest. Animals live here year-round, so sightings are reliable even when the migration is elsewhere.",
      "We start drives at first light, before the minibuses arrive, and picnic by the hippo pool.",
    ],
    highlights: ["Descent onto the crater floor", "Black rhino", "Hippo pool picnic", "Maasai villages on the rim"],
    wildlife: ["Black rhino", "Lion", "Elephant", "Hippo", "Flamingo", "Hyena"],
    bestMonths: JUN_OCT, bestTime: "June to October, in the dry season",
    idealFor: ["Short stays", "Rhino sightings", "Photographers"],
  }),
  tanzania({
    slug: "tarangire", name: "Tarangire National Park",
    tagline: "Elephant herds among ancient baobabs",
    summary: "A quieter park where hundreds of elephants gather on the Tarangire River in the dry season.",
    description: [
      "Baobab trees stand over the whole landscape here, and in the dry months the river draws elephants, zebra, buffalo and wildebeest from the surrounding plains.",
      "It is an easy first stop on the northern circuit, about two hours from Arusha.",
    ],
    highlights: ["Large elephant herds", "Baobab landscapes", "Birdwatching", "Walking and night drives outside the park"],
    wildlife: ["Elephant", "Giraffe", "Lion", "Leopard", "Buffalo", "Lesser kudu"],
    bestMonths: JUN_OCT, bestTime: "June to October, when animals concentrate along the river",
    idealFor: ["Elephant lovers", "Combining parks", "Birdwatchers"],
  }),
  tanzania({
    slug: "lake-manyara", name: "Lake Manyara National Park",
    tagline: "Tree-climbing lions and a soda lake",
    summary: "A compact park of groundwater forest, hippo pools and a shallow alkaline lake.",
    description: [
      "Lake Manyara packs forest, woodland, floodplain and lakeshore into a small area. Its lions are known for resting on tree branches, though they are not seen every day.",
      "It works well as a half-day stop between Arusha and the Ngorongoro highlands.",
    ],
    highlights: ["Tree-climbing lions", "Groundwater forest", "Hippo pools", "Flamingos on the lake when conditions allow"],
    wildlife: ["Lion", "Elephant", "Hippo", "Baboon", "Giraffe", "Flamingo"],
    bestMonths: JUN_OCT, bestTime: "June to October for easier viewing",
    idealFor: ["Short stops", "Families", "Birdwatchers"],
  }),
  tanzania({
    slug: "kilimanjaro", name: "Kilimanjaro National Park",
    tagline: "Africa's highest mountain",
    summary: "A 5,895 metre volcano climbed through rainforest, moorland, alpine desert and ice.",
    description: [
      "Kilimanjaro is a walk rather than a technical climb, but altitude makes it a serious challenge. Routes take between five and nine days, and longer routes give you a better chance of reaching the summit.",
      "We provide experienced guides, a fair porter policy and a safety check each morning.",
    ],
    highlights: ["Summit at Uhuru Peak", "Five climate zones", "Choice of Machame, Lemosho and Marangu routes", "Sunrise above the clouds"],
    wildlife: ["Colobus monkey", "Blue monkey", "Bushbuck", "Alpine birdlife"],
    bestMonths: [1, 2, 3, 6, 7, 8, 9, 10], bestTime: "January to March and June to October, the driest periods",
    idealFor: ["Active travellers", "Challenge seekers", "Groups of friends"],
  }),
  tanzania({
    slug: "zanzibar", name: "Zanzibar",
    tagline: "Spice island beaches and Stone Town",
    summary: "White sand, warm water and a UNESCO-listed old town: a natural finish to a safari.",
    description: [
      "Stone Town's alleys, carved doors and night markets reflect centuries of trade across the Indian Ocean. The beaches on the east and north coast are among the best in East Africa.",
      "We usually add three to five nights at the end of a safari, with a short flight from the Serengeti or Arusha.",
    ],
    highlights: ["Stone Town walking tour", "Spice farm visit", "Dhow cruises", "Snorkelling and diving"],
    wildlife: ["Red colobus monkey", "Dolphins", "Sea turtles", "Reef fish"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10, 12], bestTime: "June to October and December to February",
    idealFor: ["Honeymoons", "Beach finish", "Families"],
  }),
  tanzania({
    slug: "nyerere", name: "Nyerere National Park",
    tagline: "Boat safaris on the Rufiji River",
    summary: "A wild, lightly visited park of channels and lakes where you safari by boat and on foot.",
    description: [
      "Formerly the northern part of the Selous Game Reserve, Nyerere is Tanzania's largest park. The Rufiji River and its lakes hold huge numbers of hippos and crocodiles.",
      "Walking and boat safaris are allowed here, which are not possible in the Serengeti.",
    ],
    highlights: ["Boat safaris", "Guided walks", "Wild dogs", "Fly-camping options"],
    wildlife: ["African wild dog", "Hippo", "Crocodile", "Elephant", "Lion", "Giraffe"],
    bestMonths: JUN_OCT, bestTime: "June to October, when game gathers at the river",
    idealFor: ["Repeat visitors", "Wild dogs", "Active travellers"],
  }),
  tanzania({
    slug: "ruaha", name: "Ruaha National Park",
    tagline: "Remote, rugged and rich in predators",
    summary: "Tanzania's second-largest park, with big lion prides, baobab hills and very few vehicles.",
    description: [
      "Ruaha is where the northern and southern African ecosystems meet, so you may see both greater and lesser kudu in the same morning. The Great Ruaha River draws wildlife in the dry season.",
      "Getting here takes a bush flight, which keeps visitor numbers low.",
    ],
    highlights: ["Large lion prides", "Greater kudu", "Baobab hills", "Quiet roads"],
    wildlife: ["Lion", "Leopard", "Cheetah", "Elephant", "Greater kudu", "Sable antelope"],
    bestMonths: [6, 7, 8, 9, 10, 11], bestTime: "June to November, in the dry months",
    idealFor: ["Solitude", "Big cats", "Experienced safari-goers"],
  }),
    tanzania({
    slug: "arusha", name: "Arusha National Park",
    tagline: "Lakes, forest and a mountain, close to town",
    summary: "A small park with three landscapes: the Ngurdoto Crater, the Momella Lakes and Mount Meru.",
    description: [
      "Arusha National Park is only about an hour from Arusha town, so it fits a first or last day easily. Its lakes hold flamingos and hippos, and its forests are home to black-and-white colobus monkeys.",
      "Walking safaris and canoe trips are allowed here, and Mount Meru (4,566 metres) offers a three to four day climb that makes good acclimatisation for Kilimanjaro.",
    ],
    highlights: ["Walking safaris", "Canoeing on the Momella Lakes", "Ngurdoto Crater viewpoint", "Mount Meru climb"],
    wildlife: ["Colobus monkey", "Giraffe", "Buffalo", "Hippo", "Flamingo", "Warthog"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10, 12], bestTime: "June to October and December to February, the drier months",
    idealFor: ["First or last day", "Walkers", "Kilimanjaro preparation"],
  }),
  tanzania({
    slug: "mikumi", name: "Mikumi National Park",
    tagline: "An easy safari from Dar es Salaam",
    summary: "A floodplain park on the southern circuit, reachable from the coast by road or a short flight.",
    description: [
      "Mikumi centres on the open Mkata floodplain, where giraffe, zebra, buffalo and elephants graze in view of the road. Lions are often seen resting in the grass, and hippo pools make good stops.",
      "It is a practical choice if you are starting in Dar es Salaam and want a safari without a long flight, and it combines well with Nyerere or Ruaha.",
    ],
    highlights: ["Mkata floodplain drives", "Hippo pools", "Lion sightings", "Easy access from Dar es Salaam"],
    wildlife: ["Lion", "Elephant", "Giraffe", "Zebra", "Buffalo", "Hippo"],
    bestMonths: JUN_OCT, bestTime: "June to October, in the dry season",
    idealFor: ["Short safaris", "Starting from Dar es Salaam", "Southern circuit routes"],
  }),
  tanzania({
    slug: "mkomazi", name: "Mkomazi National Park",
    tagline: "Rhinos and wild dogs in the north-east",
    summary: "A quiet dry-bush park on the Kenyan border, known for its rhino sanctuary and wild dog programme.",
    description: [
      "Mkomazi lies between the Pare and Usambara mountains and joins Kenya's Tsavo West, so it forms part of one large ecosystem. It sees very few visitors.",
      "The park runs a black rhino sanctuary and an African wild dog conservation programme, and its dry bush holds species such as gerenuk and lesser kudu.",
    ],
    highlights: ["Black rhino sanctuary", "African wild dog programme", "Dry-bush birdlife", "Pare and Usambara mountain views"],
    wildlife: ["Black rhino", "African wild dog", "Elephant", "Giraffe", "Lesser kudu", "Gerenuk"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10], bestTime: "June to October and January to February, the drier months",
    idealFor: ["Solitude", "Conservation-minded guests", "Combining with Tsavo or the Usambaras"],
  }),

  // ---------------- KENYA ----------------
  kenya({
    slug: "maasai-mara", name: "Maasai Mara National Reserve", featured: true, img: "lion",
    tagline: "Big cats, dramatic skies and the Mara River",
    summary: "Compact, rich in predators and surrounded by Maasai-owned conservancies.",
    description: [
      "The Mara packs more wildlife into fewer kilometres than almost anywhere in Africa. Prides are easy to find, and the river crossings from July to October are one of the great wildlife spectacles.",
      "Our camps sit inside private conservancies, which means fewer vehicles at each sighting, night drives and walking safaris with Maasai guides.",
    ],
    highlights: ["Mara River crossings", "Conservancy night drives", "Walks with Maasai rangers", "Village visits"],
    wildlife: ["Lion", "Cheetah", "Leopard", "Zebra", "Buffalo", "Crocodile"],
    bestMonths: [1, 2, 7, 8, 9, 10, 11], bestTime: "July to October for the migration; quieter and greener in November",
    idealFor: ["Short trips", "Big cats", "Families"],
  }),
  kenya({
    slug: "amboseli", name: "Amboseli National Park",
    tagline: "Elephants beneath Kilimanjaro",
    summary: "Open plains and swamps where large elephant herds walk with Africa's highest mountain behind them.",
    description: [
      "Amboseli is among the best places in Africa to watch elephants up close. Springs from Kilimanjaro's snow feed the swamps, which pull in hippos, buffalo and thousands of birds.",
      "Mornings are usually the clearest for views of the mountain.",
    ],
    highlights: ["Elephants with Kilimanjaro views", "Observation Hill", "Birdlife in the swamps", "Maasai community visits"],
    wildlife: ["Elephant", "Lion", "Cheetah", "Hippo", "Wildebeest", "Zebra"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10], bestTime: "June to October and January to February, the drier months",
    idealFor: ["Photographers", "Elephant lovers", "Short trips"],
  }),
  kenya({
    slug: "lake-nakuru", name: "Lake Nakuru National Park",
    tagline: "Rhinos, giraffes and a soda lake",
    summary: "A fenced, easy-to-visit park with both black and white rhino and a woodland full of birds.",
    description: [
      "The lake sits in the Rift Valley and the park is small enough to cover in a day. It is a rhino sanctuary, and one of the better places to see Rothschild's giraffe.",
      "Flamingo numbers rise and fall with the lake's water level, so we confirm conditions before you travel.",
    ],
    highlights: ["Black and white rhino", "Rothschild's giraffe", "Birdlife", "Baboon Cliff viewpoint"],
    wildlife: ["White rhino", "Black rhino", "Rothschild's giraffe", "Leopard", "Waterbuck", "Flamingo"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10], bestTime: "Year-round; driest and easiest in June to October and January to February",
    idealFor: ["Rhino sightings", "Day trips from Nairobi", "Birdwatchers"],
  }),
  kenya({
    slug: "tsavo-east", name: "Tsavo East National Park",
    tagline: "Red elephants and long horizons",
    summary: "One of Kenya's largest parks: flat, open and coloured red by the earth.",
    description: [
      "Elephants here dust themselves in the red soil, so they look rust-coloured. The Galana River cuts through dry bush and brings in big herds of buffalo, zebra and gerenuk.",
      "Roads are long and traffic is light, so it suits travellers who prefer space.",
    ],
    highlights: ["Red elephants", "Galana River", "Mudanda Rock", "Lions of Tsavo"],
    wildlife: ["Elephant", "Lion", "Gerenuk", "Buffalo", "Hippo", "Crocodile"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10], bestTime: "June to October and January to February",
    idealFor: ["Combining with the coast", "Space and quiet", "Elephant lovers"],
  }),
  kenya({
    slug: "tsavo-west", name: "Tsavo West National Park",
    tagline: "Springs, lava and rhino sanctuary",
    summary: "A more varied landscape than Tsavo East, with volcanic hills, crystal springs and thick bush.",
    description: [
      "Mzima Springs delivers clear water from the Chyulu Hills, with hippos and crocodiles visible from an underwater viewing chamber. Black lava flows, craters and open savannah fill the rest of the park.",
      "The Ngulia Rhino Sanctuary is a good place to look for black rhino.",
    ],
    highlights: ["Mzima Springs", "Shetani lava flows", "Ngulia Rhino Sanctuary", "Chyulu Hills views"],
    wildlife: ["Black rhino", "Elephant", "Lion", "Hippo", "Crocodile", "Giraffe"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10], bestTime: "June to October and January to February",
    idealFor: ["Landscape lovers", "Combining with Amboseli", "Rhino sightings"],
  }),
  kenya({
    slug: "lake-naivasha", name: "Lake Naivasha",
    tagline: "A freshwater lake in the Rift Valley",
    summary: "Boat trips among hippos and pelicans, with cycling and walking nearby.",
    description: [
      "Naivasha is a short drive from Nairobi and a relaxed place to begin or end a trip. Lakeshore lodges sit among fever trees and the water is busy with birds.",
      "Nearby Hell's Gate National Park can be explored on foot or by bicycle, which you cannot do in most parks.",
    ],
    highlights: ["Boat trips on the lake", "Crescent Island walk", "Cycling in Hell's Gate", "Birdwatching"],
    wildlife: ["Hippo", "Giraffe", "Zebra", "Pelican", "Fish eagle", "Colobus monkey"],
    bestMonths: [1, 2, 6, 7, 8, 9, 10, 12], bestTime: "Year-round; driest from June to October",
    idealFor: ["First or last night", "Active travellers", "Birdwatchers"],
  }),
  kenya({
    slug: "diani-beach", name: "Diani Beach",
    tagline: "Indian Ocean sand and coral reef",
    summary: "A long white beach on Kenya's south coast, usually combined with a Tsavo or Amboseli safari.",
    description: [
      "Diani has warm, shallow water, a coral reef close to shore and a coastal forest behind the resorts. It is a classic bush-and-beach finish.",
      "Day trips run to Kisite-Mpunguti Marine Park, where dolphins and snorkelling are the main draw.",
    ],
    highlights: ["Beach time", "Dolphin and snorkel trips", "Colobus forest walk", "Kitesurfing and diving"],
    wildlife: ["Angolan colobus monkey", "Dolphins", "Sea turtles", "Reef fish"],
    bestMonths: [1, 2, 3, 7, 8, 9, 10, 12], bestTime: "December to March and July to October",
    idealFor: ["Honeymoons", "Beach finish", "Families"],
  }),
  kenya({
    slug: "mount-kenya", name: "Mount Kenya",
    tagline: "A glaciated peak on the equator",
    summary: "Africa's second-highest mountain, with a trek to Point Lenana at 4,985 metres.",
    description: [
      "The summit peaks of Mount Kenya need technical climbing, but trekkers can reach Point Lenana on a three to five day walk. The route passes forest, bamboo and moorland with giant lobelias.",
      "The lower slopes are protected as a national park and UNESCO World Heritage Site.",
    ],
    highlights: ["Point Lenana trek", "Alpine moorland", "Mountain lodges at the foot", "Sunrise views of the glaciers"],
    wildlife: ["Elephant", "Colobus monkey", "Rock hyrax", "Sunbirds"],
    bestMonths: [1, 2, 8, 9], bestTime: "January to February and August to September, the drier spells",
    idealFor: ["Trekkers", "Combining with a safari", "Mountain lovers"],
  }),

  // ---------------- BOTSWANA ----------------
  botswana({
    slug: "okavango-delta", name: "Okavango Delta", featured: true, img: "elephant",
    tagline: "Water, islands and silence",
    summary: "A flood-fed wilderness explored by mokoro canoe, on foot and from the air.",
    description: [
      "Each year, rain from Angola spreads across the Kalahari and turns the delta into a maze of channels and islands. Elephants wade between them while you glide past in a mokoro.",
      "Camps are small and remote, with no more than a dozen guests. It is the quietest safari we offer.",
    ],
    highlights: ["Mokoro canoe trips", "Island walking safaris", "Scenic flights over the flood", "Large elephant herds"],
    wildlife: ["Elephant", "Leopard", "Wild dog", "Hippo", "Red lechwe", "Sitatunga"],
    bestMonths: MAY_OCT, bestTime: "May to October, when the flood is at its peak and the land is dry",
    idealFor: ["Couples", "Quiet seekers", "Repeat safari-goers"],
  }),
  botswana({
    slug: "chobe", name: "Chobe National Park",
    tagline: "The largest elephant herds in Africa",
    summary: "River cruises and game drives along the Chobe, where elephants cross and bathe in large numbers.",
    description: [
      "Chobe is famous for elephants, and the Chobe riverfront is where you see them best. In the dry season they come to drink in herds of dozens.",
      "A boat on the river gives a low angle for photography and often gets you closer than a vehicle.",
    ],
    highlights: ["Boat safaris on the Chobe River", "Elephant herds at the riverfront", "Sunset cruises", "Day trip to Victoria Falls"],
    wildlife: ["Elephant", "Lion", "Hippo", "Crocodile", "Buffalo", "Puku"],
    bestMonths: MAY_OCT, bestTime: "May to October, when the river is the main water source",
    idealFor: ["Photographers", "Combining with Victoria Falls", "Elephant lovers"],
  }),
  botswana({
    slug: "moremi", name: "Moremi Game Reserve",
    tagline: "Where the Delta meets dry land",
    summary: "The eastern edge of the Okavango, with lagoons, woodland and some of Botswana's best predator viewing.",
    description: [
      "Moremi mixes floodplain, mopane forest and open grassland, so wildlife is varied. It is one of the better places to look for African wild dogs and leopards.",
      "Game drives here can be combined with mokoro trips nearby.",
    ],
    highlights: ["Wild dog sightings", "Leopards", "Lagoon landscapes", "Combines land and water safaris"],
    wildlife: ["African wild dog", "Leopard", "Lion", "Elephant", "Red lechwe", "Giraffe"],
    bestMonths: MAY_OCT, bestTime: "May to October",
    idealFor: ["Predator viewing", "Photographers", "Repeat safari-goers"],
  }),
  botswana({
    slug: "makgadikgadi-pans", name: "Makgadikgadi Pans",
    tagline: "Salt flats, meerkats and a zebra migration",
    summary: "A vast, flat expanse of ancient salt pans with a dramatic zebra migration in the rainy season.",
    description: [
      "In the dry months the pans are white and empty, and trips here mean quad biking, sleeping out under the stars and visiting habituated meerkat colonies.",
      "After the rains, thousands of zebra and wildebeest arrive for fresh grass, one of Africa's lesser-known migrations.",
    ],
    highlights: ["Meerkat colonies", "Quad biking on the pans", "Sleep-out under the stars", "Zebra migration after the rains"],
    wildlife: ["Meerkat", "Zebra", "Wildebeest", "Brown hyena", "Flamingo", "Springbok"],
    bestMonths: [12, 1, 2, 3, 6, 7, 8, 9, 10], bestTime: "December to March for the migration; June to October for meerkats and dry-season trips",
    idealFor: ["Adventure seekers", "Couples", "Photographers"],
  }),
  botswana({
    slug: "central-kalahari", name: "Central Kalahari Game Reserve",
    tagline: "One of the world's largest and emptiest reserves",
    summary: "A remote desert reserve of grassland, fossil riverbeds and black-maned lions.",
    description: [
      "This is a place of space and silence. Game is thin for most of the year, but after the rains the valleys fill with springbok, gemsbok and wildebeest, with predators close behind.",
      "Trips are usually self-contained camping or small tented camps, with a guide who knows the tracks.",
    ],
    highlights: ["Black-maned Kalahari lions", "Fossil river valleys", "San culture", "Star-filled night skies"],
    wildlife: ["Kalahari lion", "Gemsbok", "Springbok", "Cheetah", "Brown hyena", "Meerkat"],
    bestMonths: [1, 2, 3, 4, 5], bestTime: "January to May, when rains bring the herds",
    idealFor: ["Remote adventures", "Experienced travellers", "Stargazers"],
  }),

  // ---------------- UGANDA ----------------
  uganda({
    slug: "bwindi", name: "Bwindi Impenetrable National Park", img: "camp",
    tagline: "An hour with mountain gorillas",
    summary: "Trek through cloud forest to sit near a gorilla family. Permits sell out early.",
    description: [
      "Bwindi protects roughly half of the world's mountain gorillas. Treks last from one to six hours, and once you find the family you stay for a full, quiet hour.",
      "We secure permits and porters, and pair gorillas with a short savannah safari in Queen Elizabeth National Park.",
    ],
    highlights: ["Mountain gorilla trekking", "Community porters and guides", "Batwa cultural experience", "Forest bird walks"],
    wildlife: ["Mountain gorilla", "Chimpanzee", "Forest elephant", "Colobus monkey", "L'Hoest's monkey"],
    bestMonths: GORILLA, bestTime: "June to September and December to February, the drier months",
    idealFor: ["Bucket-list trips", "Active travellers", "Conservation-minded guests"],
  }),
  uganda({
    slug: "murchison-falls", name: "Murchison Falls National Park",
    tagline: "The Nile forced through a 7-metre gap",
    summary: "Uganda's largest park, where the Nile thunders over a waterfall and flows through open savannah.",
    description: [
      "A boat trip upriver takes you past hippos, crocodiles and elephants to the base of the falls. On land, game drives north of the river show giraffes, lions and buffalo.",
      "It pairs well with chimpanzee tracking in Budongo Forest nearby.",
    ],
    highlights: ["Boat trip to the falls", "Hike to the top of the falls", "Rothschild's giraffe", "Budongo chimpanzees"],
    wildlife: ["Rothschild's giraffe", "Elephant", "Lion", "Hippo", "Crocodile", "Shoebill"],
    bestMonths: [12, 1, 2, 6, 7, 8, 9], bestTime: "December to February and June to September",
    idealFor: ["Boat safaris", "Birdwatchers", "Combining with gorillas"],
  }),
  uganda({
    slug: "queen-elizabeth", name: "Queen Elizabeth National Park",
    tagline: "Tree-climbing lions and the Kazinga Channel",
    summary: "Savannah, crater lakes and a wildlife-packed channel in the shadow of the Rwenzori Mountains.",
    description: [
      "The Kazinga Channel links two lakes and draws hippos, elephants and buffalo to its banks. In the Ishasha sector, lions rest in fig trees in the afternoon heat.",
      "The Kyambura Gorge nearby offers chimpanzee tracking.",
    ],
    highlights: ["Kazinga Channel boat cruise", "Tree-climbing lions in Ishasha", "Chimps at Kyambura Gorge", "Crater lake drives"],
    wildlife: ["Tree-climbing lion", "Elephant", "Hippo", "Buffalo", "Uganda kob", "Chimpanzee"],
    bestMonths: [1, 2, 6, 7, 8, 9, 12], bestTime: "June to September and December to February",
    idealFor: ["First visit to Uganda", "Boat safaris", "Families with teens"],
  }),
  uganda({
    slug: "kibale-forest", name: "Kibale Forest National Park",
    tagline: "The primate capital of Africa",
    summary: "Home to about a dozen primate species and one of the most reliable places to track wild chimpanzees.",
    description: [
      "Kibale is a dense tropical forest that holds one of the largest chimpanzee populations in East Africa. Morning tracking walks usually find them, with an hour spent watching.",
      "Other trips here include forest bird walks and the nearby Bigodi Wetland Sanctuary.",
    ],
    highlights: ["Chimpanzee tracking", "Habituation experience", "Bigodi Wetland walk", "Crater lake views"],
    wildlife: ["Chimpanzee", "Red colobus monkey", "L'Hoest's monkey", "Black-and-white colobus", "Forest elephant"],
    bestMonths: [1, 2, 6, 7, 8, 9, 12], bestTime: "June to September and December to February",
    idealFor: ["Primate lovers", "Birdwatchers", "Combining with Queen Elizabeth"],
  }),
  uganda({
    slug: "kidepo-valley", name: "Kidepo Valley National Park",
    tagline: "Uganda's remote wild north",
    summary: "A rugged park of mountains and open plains, with wildlife not found elsewhere in Uganda.",
    description: [
      "Kidepo sits in the far northeast corner, near the borders with South Sudan and Kenya. It is a long way from the usual routes, so you often have the park to yourself.",
      "The nearby Karamojong people welcome visitors to their villages.",
    ],
    highlights: ["Sightings of cheetah and lion", "Narus Valley drives", "Karamojong cultural visits", "Mountain views"],
    wildlife: ["Cheetah", "Lion", "Buffalo", "Jackson's hartebeest", "Ostrich", "Elephant"],
    bestMonths: [11, 12, 1, 2, 3], bestTime: "November to March, the dry season",
    idealFor: ["Remote adventures", "Repeat safari-goers", "Photographers"],
  }),

  // ---------------- RWANDA ----------------
  rwanda({
    slug: "volcanoes", name: "Volcanoes National Park",
    tagline: "Mountain gorillas in the Virunga volcanoes",
    summary: "Gorilla and golden monkey trekking on the slopes of volcanoes, a few hours from Kigali.",
    description: [
      "Volcanoes protects part of the Virunga range, where mountain gorillas live in bamboo and montane forest. Permits are limited each day and should be booked well in advance.",
      "Other treks include golden monkeys and the walk to Dian Fossey's old research camp.",
    ],
    highlights: ["Mountain gorilla trekking", "Golden monkey tracking", "Dian Fossey hike", "Twin lakes of Burera and Ruhondo"],
    wildlife: ["Mountain gorilla", "Golden monkey", "Forest elephant", "Buffalo", "Bushbuck"],
    bestMonths: GORILLA, bestTime: "June to September and December to February, the drier months",
    idealFor: ["Bucket-list trips", "Short itineraries", "Active travellers"],
  }),
  rwanda({
    slug: "akagera", name: "Akagera National Park",
    tagline: "Rwanda's savannah and the Big Five",
    summary: "Rwanda's only savannah park, restored with the return of lions and rhinos.",
    description: [
      "Akagera combines open plains, papyrus swamps and a chain of lakes. Lions were reintroduced in 2015 and rhinos followed, so the park now offers a Big Five safari.",
      "It is a three-hour drive from Kigali, so it easily extends a gorilla trip.",
    ],
    highlights: ["Big Five game drives", "Boat trips on Lake Ihema", "Night drives", "Birdlife including the shoebill"],
    wildlife: ["Lion", "Rhino", "Elephant", "Giraffe", "Hippo", "Zebra"],
    bestMonths: JUN_OCT, bestTime: "June to October, in the dry season",
    idealFor: ["Adding a safari to gorillas", "Families", "Birdwatchers"],
  }),
  rwanda({
    slug: "nyungwe", name: "Nyungwe Forest National Park",
    tagline: "Ancient rainforest and a canopy walkway",
    summary: "One of Africa's oldest rainforests, with chimpanzees, colobus monkeys and a suspended canopy walk.",
    description: [
      "Nyungwe holds over a dozen primate species, including chimpanzees and a large troop of Angolan colobus. A canopy walkway lets you cross the treetops about 50 metres above the ground.",
      "Trails range from short walks to full-day treks, with tea plantations on the park's edge.",
    ],
    highlights: ["Canopy walkway", "Chimpanzee tracking", "Colobus monkey troops", "Tea plantation visits"],
    wildlife: ["Chimpanzee", "Angolan colobus", "L'Hoest's monkey", "Blue monkey", "Forest birds"],
    bestMonths: GORILLA, bestTime: "June to September and December to February",
    idealFor: ["Primate lovers", "Walkers", "Birdwatchers"],
  }),
  rwanda({
    slug: "lake-kivu", name: "Lake Kivu",
    tagline: "Lakeside hills and quiet beaches",
    summary: "A calm freshwater lake on Rwanda's western border, ideal for resting after a trek.",
    description: [
      "Towns such as Rubavu, Karongi and Rusizi sit on the lake, with small beaches, boat trips and good coffee. Hills rise from the shore on all sides.",
      "The Congo Nile Trail runs along the lakeshore for cyclists and walkers.",
    ],
    highlights: ["Kayaking and boat trips", "Congo Nile Trail", "Coffee plantation visits", "Island picnics"],
    wildlife: ["Fish eagle", "Kingfishers", "Colobus monkey", "Water birds"],
    bestMonths: GORILLA, bestTime: "June to September and December to February",
    idealFor: ["Rest days", "Cyclists", "Couples"],
  }),
  rwanda({
    slug: "kigali", name: "Kigali",
    tagline: "A clean, calm and creative capital",
    summary: "Rwanda's hilltop capital, known for its cafes, craft markets and the Kigali Genocide Memorial.",
    description: [
      "Most visitors pass through Kigali, and a day or two here is worthwhile. The Kigali Genocide Memorial documents the 1994 genocide against the Tutsi and is a respectful, moving place to start understanding the country.",
      "The city also has art galleries, a lively food scene and an easy, safe feel.",
    ],
    highlights: ["Kigali Genocide Memorial", "Art and craft markets", "Coffee tasting", "Nyandungu urban wetland walk"],
    wildlife: ["Marabou stork", "Grey crowned crane", "Sunbirds"],
    bestMonths: GORILLA, bestTime: "June to September and December to February",
    idealFor: ["Arrival and departure", "Culture", "Short city stays"],
  }),

  // ---------------- NAMIBIA ----------------
  namibia({
    slug: "sossusvlei", name: "Sossusvlei",
    tagline: "The tallest dunes in the Namib",
    summary: "Red dunes, a white clay pan and dead camel-thorn trees, best seen at sunrise.",
    description: [
      "Sossusvlei sits in the Namib-Naukluft National Park. Climbing Big Daddy or Dune 45 before sunrise gives a view across a sea of red sand.",
      "Nearby Deadvlei is a white pan studded with 600-year-old dead trees, a favourite for photographers.",
    ],
    highlights: ["Dune climbs at sunrise", "Deadvlei", "Sesriem Canyon", "Hot air balloon flights"],
    wildlife: ["Gemsbok", "Springbok", "Ostrich", "Desert-adapted beetles and geckos"],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], bestTime: "April to October, when days are cooler",
    idealFor: ["Photographers", "Landscape lovers", "Active travellers"],
  }),
  namibia({
    slug: "etosha", name: "Etosha National Park", img: "giraffe",
    tagline: "A vast white pan and floodlit waterholes",
    summary: "Self-drive friendly, with waterholes that bring the animals to you.",
    description: [
      "Etosha is built around its waterholes. In the dry season, elephants, lions, rhinos and giraffes arrive in turns, and you can watch from camp after dark.",
      "It pairs well with Namibia's dunes and desert-adapted wildlife further west.",
    ],
    highlights: ["Floodlit waterholes", "Black rhino", "Etosha Pan", "Desert-adapted elephants nearby"],
    wildlife: ["Black rhino", "Lion", "Giraffe", "Springbok", "Oryx", "Elephant"],
    bestMonths: MAY_OCT, bestTime: "May to October, when animals gather at waterholes",
    idealFor: ["Rhino lovers", "Self-drive", "Photographers"],
  }),
  namibia({
    slug: "skeleton-coast", name: "Skeleton Coast",
    tagline: "Shipwrecks, fog and empty beaches",
    summary: "A desolate Atlantic shoreline where desert meets ocean, with seal colonies and rusted wrecks.",
    description: [
      "The Skeleton Coast is named for the bones of whales and ships left on its beaches. Cold currents and thick fog make it eerie and beautiful.",
      "Cape Cross has a large colony of Cape fur seals, and the northern section is reached only by light aircraft or guided 4x4 trips.",
    ],
    highlights: ["Cape Cross seal colony", "Shipwreck sites", "Scenic flights", "Remote 4x4 expeditions"],
    wildlife: ["Cape fur seal", "Desert-adapted lion", "Brown hyena", "Seabirds"],
    bestMonths: MAY_OCT, bestTime: "May to October, with cooler and clearer days",
    idealFor: ["Remote adventures", "Photographers", "Repeat visitors to Namibia"],
  }),
  namibia({
    slug: "fish-river-canyon", name: "Fish River Canyon",
    tagline: "One of the largest canyons on Earth",
    summary: "A 160 km gorge in southern Namibia, with viewpoints, hot springs and a famous multi-day hike.",
    description: [
      "The canyon is about 27 km wide at its widest and up to 550 metres deep. Most visitors come for the viewpoints at sunrise or sunset, and the hot springs at Ai-Ais.",
      "The five-day hike through the canyon is open only in the cooler months.",
    ],
    highlights: ["Sunset viewpoints", "Ai-Ais hot springs", "Multi-day canyon hike", "Stargazing"],
    wildlife: ["Hartmann's mountain zebra", "Baboon", "Klipspringer", "Rock hyrax"],
    bestMonths: [5, 6, 7, 8, 9], bestTime: "May to September; the hiking trail closes in the heat",
    idealFor: ["Hikers", "Road trips", "Landscape lovers"],
  }),
  namibia({
    slug: "swakopmund", name: "Swakopmund",
    tagline: "Adventure on the Atlantic coast",
    summary: "A German-flavoured seaside town, surrounded by dunes and the base for desert adventures.",
    description: [
      "Swakopmund sits between the ocean and the Namib Desert. Sandboarding, quad biking and skydiving are all on offer, with good seafood and cafes in the evening.",
      "Day trips run to Walvis Bay for flamingos, dolphin cruises and kayaking with seals.",
    ],
    highlights: ["Sandboarding and quad biking", "Walvis Bay dolphin cruise", "Living Desert tour", "Colonial architecture"],
    wildlife: ["Flamingo", "Heaviside's dolphin", "Cape fur seal", "Desert chameleon"],
    bestMonths: [11, 12, 1, 2, 3, 4], bestTime: "Year-round; warmest and clearest from November to April",
    idealFor: ["Adventure seekers", "Rest days", "Families with teens"],
  }),
  namibia({
    slug: "damaraland", name: "Damaraland",
    tagline: "Desert-adapted elephants and rock art",
    summary: "A wild, rugged region where elephants and black rhino survive in dry riverbeds.",
    description: [
      "Damaraland has some of the last free-roaming black rhinos and desert-adapted elephants, tracked on foot or by vehicle with local guides.",
      "Twyfelfontein, a UNESCO World Heritage Site, holds thousands of ancient rock engravings.",
    ],
    highlights: ["Rhino tracking on foot", "Desert-adapted elephants", "Twyfelfontein rock art", "Petrified Forest"],
    wildlife: ["Desert-adapted elephant", "Black rhino", "Giraffe", "Oryx", "Springbok"],
    bestMonths: MAY_OCT, bestTime: "May to October",
    idealFor: ["Tracking", "Culture", "Experienced safari-goers"],
  }),

  // ---------------- ZIMBABWE ----------------
  zimbabwe({
    slug: "victoria-falls", name: "Victoria Falls",
    tagline: "The Smoke That Thunders, from the Zimbabwe side",
    summary: "One of the world's largest waterfalls, with walkways facing it from the Zimbabwean side.",
    description: [
      "The Zimbabwe side has the broadest views of the falls, along a rainforest path of viewpoints. At high water the spray soaks you, and the roar can be heard far away.",
      "The town of Victoria Falls offers helicopter flights, a bridge bungee jump and sunset cruises on the Zambezi.",
    ],
    highlights: ["Rainforest walkway", "Helicopter flight", "Sunset Zambezi cruise", "Victoria Falls Bridge"],
    wildlife: ["Elephant", "Hippo", "Bushbuck", "Baboon", "Crocodile"],
    bestMonths: [3, 4, 5, 8, 9, 10], bestTime: "March to May for the biggest flow; August to October for clearer views",
    idealFor: ["Combining with Chobe", "Adrenaline seekers", "Families"],
  }),
  zimbabwe({
    slug: "hwange", name: "Hwange National Park",
    tagline: "Zimbabwe's largest park and its elephants",
    summary: "A big park of teak woodland and pans where large elephant herds gather at pumped waterholes.",
    description: [
      "Hwange is known for its elephants, which gather at waterholes in the dry season. Its lions, wild dogs and sable antelope are a further draw.",
      "Walking safaris and night drives are possible in the private concessions on the park's edge.",
    ],
    highlights: ["Dry-season elephant herds", "Waterhole hides", "Walking safaris", "Night drives"],
    wildlife: ["Elephant", "Lion", "African wild dog", "Sable antelope", "Giraffe", "Buffalo"],
    bestMonths: JUN_OCT, bestTime: "June to October, when game concentrates at waterholes",
    idealFor: ["Elephant lovers", "Combining with the Falls", "Photographers"],
  }),
  zimbabwe({
    slug: "mana-pools", name: "Mana Pools National Park",
    tagline: "Walk among elephants on the Zambezi floodplain",
    summary: "A UNESCO World Heritage Site where you can walk unaccompanied by vehicle among wildlife with a guide.",
    description: [
      "Mana Pools is a long stretch of floodplain, riverine forest and Zambezi channels. Guided walking safaris here are among the best in Africa.",
      "Canoe trips along the Zambezi bring you very close to hippos, crocodiles and elephants coming to drink.",
    ],
    highlights: ["Guided walking safaris", "Canoe safaris", "Elephants feeding on acacia pods", "Wild dog sightings"],
    wildlife: ["Elephant", "Lion", "African wild dog", "Hippo", "Crocodile", "Eland"],
    bestMonths: MAY_OCT, bestTime: "May to October; the park is closed in the wet season",
    idealFor: ["Walking safaris", "Canoeists", "Experienced safari-goers"],
  }),
  zimbabwe({
    slug: "lake-kariba", name: "Lake Kariba",
    tagline: "Houseboats and sunsets on a vast lake",
    summary: "One of the largest man-made lakes in the world, with houseboats, fishing and wildlife on the shore.",
    description: [
      "Kariba is made for slow travel. Houseboat trips drift between islands, with elephants and buffalo coming down to the water in the evening.",
      "Tigerfish are the prize for anglers, and the sunsets draw photographers.",
    ],
    highlights: ["Houseboat cruises", "Tigerfish angling", "Sunset boat trips", "Shoreline game viewing"],
    wildlife: ["Elephant", "Hippo", "Crocodile", "Buffalo", "Fish eagle"],
    bestMonths: [4, 5, 6, 7, 8, 9, 10], bestTime: "April to October",
    idealFor: ["Relaxed trips", "Anglers", "Honeymoons"],
  }),
  zimbabwe({
    slug: "matobo", name: "Matobo National Park",
    tagline: "Balancing granite hills and rock paintings",
    summary: "A UNESCO World Heritage Site of dramatic granite domes, ancient rock art and walking rhino safaris.",
    description: [
      "Matobo's rounded granite hills were sacred to local communities, and caves hold thousands of paintings made over thousands of years.",
      "The park has one of the densest leopard populations in Africa and offers tracking of white rhino on foot.",
    ],
    highlights: ["Rhino tracking on foot", "San rock art", "World's View at Malindidzimu", "Leopard and eagle viewing"],
    wildlife: ["White rhino", "Black rhino", "Leopard", "Black eagle", "Klipspringer", "Giraffe"],
    bestMonths: MAY_OCT, bestTime: "May to October",
    idealFor: ["Culture", "Walkers", "Rhino sightings"],
  }),
  zimbabwe({
    slug: "great-zimbabwe", name: "Great Zimbabwe Ruins",
    tagline: "A medieval stone city in the south",
    summary: "The remains of a large city built between the 11th and 15th centuries, which gave the country its name.",
    description: [
      "Great Zimbabwe is the largest ancient stone structure in sub-Saharan Africa. Its great enclosure walls are built without mortar and still stand several metres high.",
      "It lies near Masvingo, a long drive south of Harare, and is best added to a longer overland trip.",
    ],
    highlights: ["Great Enclosure", "Hill Complex", "Site museum", "Nearby Lake Mutirikwi"],
    wildlife: ["Vervet monkey", "Rock hyrax", "Lizards", "Birdlife"],
    bestMonths: MAY_OCT, bestTime: "May to October, when days are cooler and dry",
    idealFor: ["Culture and history", "Overland routes", "Return visitors"],
  }),

  // ---------------- ZAMBIA ----------------
  zambia({
    slug: "victoria-falls-zambia", name: "Victoria Falls",
    tagline: "The Falls from Livingstone, Zambia",
    summary: "Walk the Knife-Edge Bridge, and swim in the Devil's Pool at the lip of the falls when water is low.",
    description: [
      "The Zambian side lets you stand much closer to the water. Livingstone Island, reached by boat, is the starting point for the Devil's Pool swim at low water.",
      "Livingstone town also offers walking with rhino in Mosi-oa-Tunya National Park and Zambezi river trips.",
    ],
    highlights: ["Devil's Pool swim", "Knife-Edge Bridge", "Livingstone Island breakfast", "Rhino walk"],
    wildlife: ["White rhino", "Zebra", "Giraffe", "Hippo", "Crocodile"],
    bestMonths: [3, 4, 5, 9, 10, 11, 12], bestTime: "March to May for the biggest flow; September to December for the Devil's Pool",
    idealFor: ["Adventure seekers", "Combining with Chobe", "Couples"],
  }),
  zambia({
    slug: "south-luangwa", name: "South Luangwa National Park",
    tagline: "The home of the walking safari",
    summary: "A river-fed valley with some of Africa's best leopard sightings and exceptional guiding.",
    description: [
      "The walking safari was developed here, and guides still lead small groups on foot between camps. Night drives are also allowed and often find leopards hunting.",
      "In the dry season the Luangwa River shrinks and wildlife concentrates along its banks.",
    ],
    highlights: ["Walking safaris", "Night drives", "Leopard sightings", "Hippo-filled river"],
    wildlife: ["Leopard", "Lion", "Hippo", "Thornicroft's giraffe", "Cookson's wildebeest", "African wild dog"],
    bestMonths: JUN_OCT, bestTime: "June to October, the dry season",
    idealFor: ["Walking safaris", "Leopard sightings", "Photographers"],
  }),
  zambia({
    slug: "lower-zambezi", name: "Lower Zambezi National Park",
    tagline: "Canoe past elephants on the Zambezi",
    summary: "A scenic park facing Mana Pools, with canoe, boat and walking safaris on the river.",
    description: [
      "The Lower Zambezi has a mix of river channels, floodplain and escarpment. Game drives and walks happen on land while canoe trips glide along the river.",
      "Fishing for tigerfish is another popular trip.",
    ],
    highlights: ["Canoe safaris", "Tigerfish angling", "Walking safaris", "Elephants crossing the river"],
    wildlife: ["Elephant", "Lion", "Leopard", "Hippo", "Crocodile", "Buffalo"],
    bestMonths: MAY_OCT, bestTime: "May to October",
    idealFor: ["Canoeists", "Anglers", "Couples"],
  }),
  zambia({
    slug: "kafue", name: "Kafue National Park",
    tagline: "A huge, wild and varied park",
    summary: "Zambia's largest park, with open plains, rivers and woodland and few other visitors.",
    description: [
      "Kafue is about the size of Wales and has a wide range of habitats. Its plains hold lechwe, roan antelope and big lion prides, while the Kafue River holds hippos and birdlife.",
      "Lodges are scattered across the park and many are reached by light aircraft.",
    ],
    highlights: ["Lion and leopard viewing", "Busanga Plains", "Boat trips", "Few other vehicles"],
    wildlife: ["Lion", "Leopard", "Cheetah", "Roan antelope", "Red lechwe", "Elephant"],
    bestMonths: JUN_OCT, bestTime: "June to October",
    idealFor: ["Solitude", "Repeat safari-goers", "Birdwatchers"],
  }),
  zambia({
    slug: "lake-kariba-zambia", name: "Lake Kariba",
    tagline: "Zambia's side of the great lake",
    summary: "Quiet lakeside lodges, fishing and island trips around Siavonga and the Lusitu valley.",
    description: [
      "The Zambian shore of Lake Kariba is less visited than the Zimbabwean side. Small lodges offer fishing, boat trips and a place to rest.",
      "Islands and bays make for good birding, and elephants regularly come to drink.",
    ],
    highlights: ["Fishing for tigerfish", "Sunset boat trips", "Island picnics", "Birdwatching"],
    wildlife: ["Elephant", "Hippo", "Crocodile", "Fish eagle", "Buffalo"],
    bestMonths: MAY_OCT, bestTime: "May to October",
    idealFor: ["Relaxed trips", "Anglers", "Couples"],
  }),
];

export default destinations;