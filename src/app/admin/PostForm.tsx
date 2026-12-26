"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Post } from "@/lib/blog";
import { savePost, type FormState } from "./actions";
import { Notice } from "./ui";

const field = "mt-1.5 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20";
const label = "block text-sm font-semibold text-navy";
const hint = "mt-1 block text-xs font-normal text-muted";

const toSlug = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export default function PostForm({ post }: { post?: Post }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePost, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [preview, setPreview] = useState<string | null>(post?.cover_url ?? null);

  return (
    <form action={action} className="space-y-6">
      {state.error && <Notice tone="error">{state.error}</Notice>}
      {post && <input type="hidden" name="id" value={post.id} />}

      <label className={label}>
        Title
        <input
          name="title"
          required
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(toSlug(e.target.value));
          }}
          className={field}
        />
      </label>

      <label className={label}>
        Web address
        <span className={hint}>The end of the link: /blog/{slug || "your-post"}</span>
        <input
          name="slug"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(toSlug(e.target.value));
          }}
          className={field}
        />
      </label>

      <label className={label}>
        Summary
        <span className={hint}>One or two sentences. Shown on blog cards and in Google results.</span>
        <textarea name="excerpt" required rows={2} maxLength={300} defaultValue={post?.excerpt} className={field} />
      </label>

      <div>
        <p className={label}>Cover image</p>
        <span className={hint}>JPG, PNG, WebP or AVIF, up to 5 MB. A wide image (16:9) looks best.</span>
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element -- local preview of the chosen file
          <img src={preview} alt="" className="mt-3 aspect-[16/9] w-full max-w-md rounded-xl border border-border object-cover" />
        )}
        <input
          name="cover"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setPreview(URL.createObjectURL(f));
          }}
          className="mt-3 block text-sm text-navy file:mr-4 file:rounded-lg file:border-0 file:bg-blue/10 file:px-4 file:py-2 file:font-semibold file:text-blue hover:file:bg-blue/20"
        />
        {post?.cover_url && (
          <label className="mt-3 flex items-center gap-2 text-sm text-navy">
            <input type="checkbox" name="remove_cover" className="h-4 w-4 accent-blue" /> Remove the current cover
          </label>
        )}
      </div>

      <label className={label}>
        Content
        <span className={hint}>
          Written in Markdown: ## for a heading, **bold**, - for a list, [text](https://link) for a link, ![alt](image URL) for an image.
        </span>
        <textarea name="content" required rows={22} defaultValue={post?.content} className={`${field} font-mono text-sm leading-relaxed`} />
      </label>

      <label className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-navy">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} className="h-4 w-4 accent-blue" />
        Published (visible on the website). Leave unticked to keep it as a draft.
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className="btn-primary px-6 py-3 disabled:opacity-60">
          {pending ? "Saving…" : "Save post"}
        </button>
        <Link href="/admin" className="rounded-lg border border-border px-6 py-3 font-semibold text-navy hover:border-navy">
          Cancel
        </Link>
      </div>
    </form>
  );
}
