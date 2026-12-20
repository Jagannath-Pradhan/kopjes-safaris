// The ONLY file that knows where data lives.
//
// Today: static seed files in /lib/data.
// Tomorrow: replace the body of readCollection() with a Mongoose query, a Prisma call,
// or fetch() to your admin API, e.g.
//
//   await connectDB();
//   return Destination.find({ published: true }).sort({ order: 1 }).lean();
//
// Nothing outside this file (pages, components, repositories) needs to change.
import countries from "@/lib/data/countries"; 
import destinations from "@/lib/data/destinations";
import itineraries from "@/lib/data/itineraries";
import activities from "@/lib/data/activities";
import vehicles from "@/lib/data/vehicles";
import testimonials from "@/lib/data/testimonials";

const seed = { countries, destinations, itineraries, activities, vehicles, testimonials };

export async function readCollection(name) {
  return structuredClone(seed[name] ?? []);
}
