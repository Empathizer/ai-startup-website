import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { BLOG_BUCKET, db, supabaseConfigured } from "@/lib/supabase";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown
  cover_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PostSummary = Pick<Post, "id" | "slug" | "title" | "excerpt" | "cover_url" | "published_at">;

const SUMMARY = "id, slug, title, excerpt, cover_url, published_at";

/** Cache tag shared by every public blog read; admin changes refresh it. */
export const POSTS_TAG = "posts";

// ── Public reads (cached until a post changes) ─────────────────────────────

export async function getPublishedPosts(limit?: number): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");
  if (!supabaseConfigured()) return [];
  let q = db().from("posts").select(SUMMARY).eq("published", true).order("published_at", { ascending: false });
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error) {
    console.error("Blog: could not load posts:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");
  if (!supabaseConfigured()) return null;
  const { data, error } = await db().from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) console.error("Blog: could not load post:", error.message);
  return data ?? null;
}

// ── Admin (never cached; callers must check the admin session first) ─────

export async function listAllPosts(): Promise<Post[]> {
  const { data, error } = await db().from("posts").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getPostById(id: string): Promise<Post | null> {
  const { data, error } = await db().from("posts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ?? null;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Upload a cover image to Supabase Storage and return its public URL. */
export async function uploadCover(file: File): Promise<string> {
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error("Cover must be a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("Cover image must be 5 MB or smaller.");
  const path = `covers/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error } = await db().storage.from(BLOG_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  return db().storage.from(BLOG_BUCKET).getPublicUrl(path).data.publicUrl;
}
