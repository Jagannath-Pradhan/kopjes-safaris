import { IMG } from "./images";

const vehicles = [
  { id: "veh_cruiser", name: "Pop-top Land Cruiser", seats: "Up to 6 guests", image: IMG.vehicle, description: "Our everyday safari vehicle. The roof lifts for standing photography and each guest has a window seat.", features: ["Window seat for every guest", "Pop-up roof", "Charging points and a camera table", "Fridge with cold drinks"], bestFor: "Most itineraries", published: true, order: 1 },
  { id: "veh_open", name: "Open-sided game viewer", seats: "Up to 9 guests", image: IMG.savanna, description: "Raised bench seating with no roof or windows, used in private conservancies and reserves.", features: ["Unobstructed views", "Tiered seats", "Sun canopy", "Spotlight for night drives"], bestFor: "Private reserves and night drives", published: true, order: 2 },
  { id: "veh_family", name: "Family safari van", seats: "Up to 8 guests", image: IMG.zebra, description: "A roomier vehicle with easy step-in access, extra storage and seat belts for younger children.", features: ["Child seat options", "Easy-access steps", "Extra luggage space", "Snack and drinks cooler"], bestFor: "Families and mixed-age groups", published: true, order: 3 },
  { id: "veh_air", name: "Bush flights", seats: "Up to 12 guests", image: IMG.camp, description: "Light aircraft between remote camps that replace a full day of driving with a short scenic flight.", features: ["Short airstrip hops", "Luggage limit of 15kg in soft bags", "Window seat for every guest", "Experienced local pilots"], bestFor: "Delta and remote camps", published: true, order: 4 },
];

export default vehicles;
