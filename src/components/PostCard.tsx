import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/blog";

export const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";

/** Blog card used on the home page and /blog. The whole card is one link. */
export default function PostCard({ post, priority = false }: { post: PostSummary; priority?: boolean }) {
  return (
    <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[16/9] overflow-hidden bg-navy">
        {post.cover_url ? (
          <Image
            src={post.cover_url}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          // no cover uploaded: a branded panel (the title is already shown below)
          <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue/40 blur-3xl" />
            <span className="absolute -bottom-16 left-6 h-36 w-36 rounded-full bg-orange/25 blur-3xl" />
            <span className="relative font-mono text-6xl font-bold tracking-tighter text-white/90 transition-transform duration-500 group-hover:scale-110">
              <span className="text-blue">{"{"}</span>
              <span className="text-orange">·</span>
              <span className="text-blue">{"}"}</span>
            </span>
            <span className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">Programmers Fleet · Blog</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.published_at && (
          <time dateTime={post.published_at} className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
            {formatDate(post.published_at)}
          </time>
        )}
        <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-navy group-hover:text-blue">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-blue">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 leading-relaxed text-muted">{post.excerpt}</p>
        <span className="explore-link mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-navy group-hover:text-blue" aria-hidden="true">
          Read article <span className="explore-arrow">→</span>
        </span>
      </div>
    </article>
  );
}
