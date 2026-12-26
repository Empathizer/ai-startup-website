"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, endSession, requireAdmin, startSession } from "@/lib/auth";
import { getPostById, POSTS_TAG, slugify, uploadCover } from "@/lib/blog";
import { BLOG_BUCKET, db } from "@/lib/supabase";

export type FormState = { error?: string };

// ── Login ─────────────────────────────────────────────────────────────────

// Best-effort brake on password guessing: 5 failed tries per IP per 15 minutes.
// (Kept in memory, so it resets when the server restarts; the slow password hash and delay also help.)
const failures = new Map<string, { count: number; until: number }>();
const WINDOW = 15 * 60 * 1000;

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const f = failures.get(ip);
  if (f && f.until > Date.now() && f.count >= 5) return { error: "Too many attempts. Try again in 15 minutes." };

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!checkCredentials(username, password)) {
    const current = f && f.until > Date.now() ? f : { count: 0, until: Date.now() + WINDOW };
    failures.set(ip, { count: current.count + 1, until: current.until });
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Wrong username or password." };
  }
  failures.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

// ── Posts ─────────────────────────────────────────────────────────────────

export async function savePost(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "") || null;
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || title);
  const published = formData.get("published") === "on";
  const cover = formData.get("cover");
  const removeCover = formData.get("remove_cover") === "on";

  if (!title) return { error: "Add a title." };
  if (!slug) return { error: "The web address (slug) needs letters or numbers." };
  if (!excerpt) return { error: "Add a short summary; it shows on the blog cards." };
  if (!content) return { error: "Write the post content." };

  const existing = id ? await getPostById(id) : null;
  if (id && !existing) return { error: "This post no longer exists." };

  let cover_url = existing?.cover_url ?? null;
  try {
    if (cover instanceof File && cover.size > 0) cover_url = await uploadCover(cover);
    else if (removeCover) cover_url = null;
  } catch (e) {
    return { error: (e as Error).message };
  }

  const row = {
    title,
    slug,
    excerpt,
    content,
    cover_url,
    published,
    // first time it goes live gets today's date; it keeps that date after edits
    published_at: published ? (existing?.published_at ?? new Date().toISOString()) : null,
    updated_at: new Date().toISOString(),
  };

  const { error } = id ? await db().from("posts").update(row).eq("id", id) : await db().from("posts").insert(row);
  if (error) {
    if (error.code === "23505") return { error: `Another post already uses the address "/blog/${slug}". Change the slug.` };
    return { error: `Could not save: ${error.message}` };
  }

  updateTag(POSTS_TAG);
  redirect("/admin?saved=1");
}

export async function deletePost(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const post = id ? await getPostById(id) : null;
  if (!post) redirect("/admin");

  const { error } = await db().from("posts").delete().eq("id", id);
  if (error) throw new Error(`Could not delete: ${error.message}`);

  // remove its cover image too, if it lives in our bucket
  const marker = `/object/public/${BLOG_BUCKET}/`;
  if (post.cover_url?.includes(marker)) {
    await db().storage.from(BLOG_BUCKET).remove([post.cover_url.split(marker)[1]]);
  }

  updateTag(POSTS_TAG);
  redirect("/admin?deleted=1");
}
