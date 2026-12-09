// export const site = {
//   name: "Kopjes Safaris",
//   tagline: "Guided safaris across eastern and southern Africa",
//   description:
//     "Small-group and private safaris in Kenya, Tanzania, Botswana, Uganda, Rwanda, Namibia, Zimbabwe and Zambia, led by guides who grew up in the bush.",
//   url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
//   contact: {
//     email: "hello@kopjessafaris.com",
//     phone: "+254 700 000 000",
//     address: "Karen Road, Nairobi, Kenya",
//     hours: "Monday to Saturday, 8am to 6pm EAT",
//   },
//   nav: [
//     { href: "/destinations", label: "Destinations" },
//     { href: "/itineraries", label: "Itineraries" },
//     { href: "/activities", label: "Activities" },
//     { href: "/vehicles", label: "Our vehicles" },
//     { href: "/travel-guide", label: "Travel guide" },
//     { href: "/about", label: "About us" },
//     { href: "/contact", label: "Contact us" },
//   ],
// };





export const site = {
  name: "Kopje Safaris",
  tagline: "Guided safaris across eastern and southern Africa",
  description:
    "Small-group and private safaris in Kenya, Tanzania, Uganda, Botswana, Namibia and South Africa, led by guides who grew up in the bush.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: "hello@kopjesafaris.com",
    phone: "+254 700 000 000",
    address: "Karen Road, Nairobi, Kenya",
    hours: "Monday to Saturday, 8am to 6pm EAT",
  },
  // Remove an entry to hide its icon. URLs are placeholders.
  socials: [
    { name: "Instagram", href: "https://instagram.com/kopjesafaris", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/kopjesafaris", icon: "facebook" },
    { name: "YouTube", href: "https://youtube.com/@kopjesafaris", icon: "youtube" },
    { name: "WhatsApp", href: "https://wa.me/254700000000", icon: "whatsapp" },
  ],
  nav: [
    { href: "/destinations", label: "Destinations" },
    { href: "/itineraries", label: "Itineraries" },
    { href: "/activities", label: "Activities" },
    { href: "/vehicles", label: "Our vehicles" },
    { href: "/travel-guide", label: "Travel guide" },
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact us" },
  ],
};
