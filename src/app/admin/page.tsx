import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { formatDate } from "@/components/PostCard";
import { requireAdmin } from "@/lib/auth";
import { listAllPosts } from "@/lib/blog";
import { supabaseConfigured } from "@/lib/supabase";
import { logout } from "./actions";
import DeleteButton from "./DeleteButton";
import { AdminHero, Notice } from "./ui";

export const metadata: Metadata = { title: "Posts" };

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <AdminHero title="Posts">
        <div className="flex gap-3">
          <Link href="/admin/new" className="btn-primary px-5 py-2.5">
            New post
          </Link>
          <form action={logout}>
            <button type="submit" className="rounded-lg border border-white/25 px-5 py-2.5 font-semibold text-white hover:border-white/60">
              Sign out
            </button>
          </form>
        </div>
      </AdminHero>
      <section className="mx-auto max-w-5xl px-6 py-12">
        {/* the session is read per request, so this part streams in */}
        <Suspense fallback={<p className="text-muted">Loading posts…</p>}>
          <Posts searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}

async function Posts({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await requireAdmin();
  if (!supabaseConfigured()) return <Notice>The blog database isn&apos;t connected yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (see .env.example).</Notice>;
  const sp = await searchParams;
  const posts = await listAllPosts();
  return (
    <div className="space-y-5">
      {sp.saved && <Notice tone="success">Post saved.</Notice>}
      {sp.deleted && <Notice tone="success">Post deleted.</Notice>}
      {posts.length === 0 ? (
        <Notice>No posts yet. Click &quot;New post&quot; to write the first one.</Notice>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {posts.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className="truncate font-semibold text-navy">{p.title}</p>
                <p className="mt-1 text-sm text-muted">
                  <span className={`mr-2 rounded-full px-2 py-0.5 text-xs font-semibold ${p.published ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
                    {p.published ? "Published" : "Draft"}
                  </span>
                  /blog/{p.slug}
                  {p.published_at && ` · ${formatDate(p.published_at)}`}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {p.published && (
                  <Link href={`/blog/${p.slug}`} target="_blank" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-muted hover:bg-light hover:text-navy">
                    View
                  </Link>
                )}
                <Link href={`/admin/edit?id=${p.id}`} className="rounded-lg px-3 py-1.5 text-sm font-semibold text-blue hover:bg-blue/5">
                  Edit<span className="sr-only"> {p.title}</span>
                </Link>
                <DeleteButton id={p.id} title={p.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
