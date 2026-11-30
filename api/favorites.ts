// Vercel API route: /api/favorites
//   GET  — bookmarked (approved) posts + their ids
//   POST — toggle a bookmark { postId }
import { getDb, ensureSchema } from "../lib/db.js";
import { applicationCounts, badRequest, json, readBody, toPost } from "../lib/posts.js";

// Public posts never carry a full phone number: the masked form
// (017XX-XXX123) is returned instead, server-side — same as api/posts.ts.
/** Masks a phone number: 01700123456 -> 017XX-XXX123. */
function maskPhone(phone: string): string {
  // Normalize first (leading 880 -> 0) so the same number masks
  // identically however it was typed — masked forms are compared
  // against each other (e.g. the tutor dashboard's "My offers").
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("880")) digits = `0${digits.slice(3)}`;
  if (digits.length < 7) return "***";
  return `${digits.slice(0, 3)}XX-XXX${digits.slice(-3)}`;
}

function toPublicPost(row: Record<string, unknown>, applicationCount: number) {
  const post = toPost(row, applicationCount);
  return { ...post, phone: maskPhone(post.phone) };
}

export async function GET(): Promise<Response> {
  try {
    await ensureSchema();
    const db = getDb();
    const favs = await db.execute("SELECT post_id FROM favorites ORDER BY id DESC");
    const ids = favs.rows.map((r) => Number(r.post_id));
    if (ids.length === 0) return json({ posts: [], favoriteIds: [] });
    const counts = await applicationCounts();
    const rows = await db.execute("SELECT * FROM posts WHERE status = 'approved'");
    const byId = new Map(rows.rows.map((r) => [Number(r.id), toPublicPost(r, counts.get(Number(r.id)) ?? 0)]));
    const posts = ids.map((id) => byId.get(id)).filter(Boolean);
    return json({ posts, favoriteIds: ids });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Server error" }, 500);
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    await ensureSchema();
    const b = await readBody(req);
    const postId = typeof b.postId === "number" ? b.postId : Number(b.postId);
    if (!postId) return badRequest("পোস্ট পাওয়া যায়নি");
    const db = getDb();
    const existing = await db.execute({
      sql: "SELECT id FROM favorites WHERE post_id = ? LIMIT 1",
      args: [postId],
    });
    if (existing.rows[0]) {
      await db.execute({ sql: "DELETE FROM favorites WHERE post_id = ?", args: [postId] });
      return json({ favorite: false });
    }
    await db.execute({
      sql: "INSERT INTO favorites (post_id, created_at) VALUES (?, ?)",
      args: [postId, Date.now()],
    });
    return json({ favorite: true });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Server error" }, 500);
  }
}
