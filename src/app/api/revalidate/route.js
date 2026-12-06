import { revalidatePath } from "next/cache";

// POST /api/revalidate  { "secret": "...", "paths": ["/destinations", "/destinations/serengeti"] }
// For detail pages added/removed in bulk: { "paths": ["/destinations/[slug]"], "type": "page" }
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || body.secret !== secret) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const paths = Array.isArray(body.paths) && body.paths.length ? body.paths : ["/"];
  for (const p of paths) revalidatePath(p, body.type);
  return Response.json({ ok: true, revalidated: paths });
}
