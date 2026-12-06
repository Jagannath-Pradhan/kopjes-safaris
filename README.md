# Kopje Safaris

Safari website for East and southern Africa. Next.js 16 (App Router), React 19, Tailwind CSS 4, JavaScript (JSX).

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Structure

```
src/
  app/
    layout.jsx              root layout: fonts, metadata (shared by site and future admin)
    (site)/                 public website. Own layout with header and footer
      page.jsx              home (SSG, revalidate 1h)
      destinations/         list (SSG) + [slug] (SSG via generateStaticParams)
      itineraries/          list (SSR, ?destination= filter) + [slug] (SSG)
      activities/ vehicles/ travel-guide/ about/   (SSG)
      tailor-made/ contact/ (SSR for ?destination= and ?trip= prefill)
    api/revalidate/         POST endpoint the admin calls after any change
    sitemap.js robots.js
  components/
    ui/        Container, Button, PageHero, Parallax*, SafeImage*, MonthStrip
    layout/    Header, Footer, MobileNav*
    sections/  DestinationCard, ItineraryCard, ActivityCard, Testimonials, CtaBand
    forms/     EnquiryForm*
  config/site.js            name, contact details, navigation
  lib/
    db/store.js             the ONLY file that knows where data lives
    repositories/           getDestinations(), getItinerary(slug), ... (what pages call)
    data/                   seed content (replaced by the database later)
    actions/enquiries.js    server action for both forms
```
`*` = client component. Everything else renders on the server.

## Adding the admin panel later

Pages never import seed data. They call repositories, and repositories call `db/store.js`.

1. **Data source.** Replace `readCollection()` in `src/lib/db/store.js` with a database query (for example Mongoose with `connectDB()` and `Model.find().lean()`), or `fetch()` to your admin API. No page or component changes.
2. **Admin routes.** Create `src/app/(admin)/admin/...` with its own `layout.jsx` (sidebar and auth). The root layout is already shared, and `robots.js` already disallows `/admin`.
3. **Writes.** Add `create / update / remove` in the repositories (or admin Server Actions), then refresh the site:
   - from Server Actions in the same app: `revalidatePath("/destinations")` and `revalidatePath("/destinations/[slug]", "page")`
   - from a separate admin app: `POST /api/revalidate` with `{ "secret": "...", "paths": ["/destinations", "/destinations/serengeti"] }`
4. **Records are admin-ready.** Every item has `id`, `slug`, `published`, `featured`, `order`. Repositories already hide unpublished items and sort by `order`.
5. **New slugs work without a rebuild.** `generateStaticParams` pre-renders existing records. A destination added by the admin is rendered on first visit, then cached.
6. **Images.** Records store an image URL. `next.config.mjs` already allows `res.cloudinary.com` and Unsplash.
7. **Enquiries.** `lib/repositories/enquiries.js` currently logs. Save to your DB and/or send email there.

## Notes

- Photos in `lib/data/images.js` are Unsplash placeholders; replace them with your own. If a URL fails, the image hides and a dark backdrop shows instead.
- Contact details in `config/site.js` are placeholders.
- Requires Node 20.9 or newer.
