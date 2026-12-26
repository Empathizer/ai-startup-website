import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/blog";

export const formatDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const shortDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

type Art = NonNullable<Post["art"]>;
const arts: Art[] = ["rings", "beams", "prism", "orbs"];

/** Picks an artwork for posts that don't name one, so it stays the same between builds. */
function pickArt(slug: string): Art {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return arts[h % arts.length];
}

/** Abstract cover artwork drawn in SVG, in the brand colours. */
function PostArt({ art, id }: { art: Art; id: string }) {
  const g = (name: string) => `${id}-${name}`;
  const url = (name: string) => `url(#${g(name)})`;
  return (
    <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id={g("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>

      {art === "rings" && (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0b1440" />
              <stop offset="0.55" stopColor="#3730a3" />
              <stop offset="1" stopColor="#a21caf" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={url("bg")} />
          <circle cx="320" cy="60" r="90" fill="#e879f9" opacity="0.45" filter={url("blur")} />
          <circle cx="70" cy="290" r="80" fill="#2563eb" opacity="0.6" filter={url("blur")} />
          <g transform="translate(210 165) rotate(-22)" fill="none" stroke="#fff">
            {Array.from({ length: 8 }, (_, i) => {
              const r = 26 + i * 24;
              return (
                <ellipse
                  key={i}
                  rx={r}
                  ry={r * 0.58}
                  strokeWidth={i % 3 === 0 ? 1.6 : 1}
                  strokeOpacity={0.9 - i * 0.09}
                  strokeDasharray={i % 2 ? "3 7" : undefined}
                />
              );
            })}
          </g>
          <circle cx="210" cy="165" r="7" fill="#f97316" />
          <circle cx="210" cy="165" r="16" fill="none" stroke="#f97316" strokeOpacity="0.5" />
        </>
      )}

      {art === "beams" && (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#070d1f" />
              <stop offset="1" stopColor="#13235a" />
            </linearGradient>
            <linearGradient id={g("line")} x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fdba74" />
              <stop offset="1" stopColor="#60a5fa" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={url("bg")} />
          <circle cx="310" cy="150" r="70" fill="#f97316" opacity="0.55" filter={url("blur")} />
          <g stroke={url("line")} strokeWidth="1.2">
            {Array.from({ length: 15 }, (_, i) => (
              <line key={`l${i}`} x1="310" y1="150" x2="-10" y2={-60 + i * 31} />
            ))}
          </g>
          <g stroke="#93c5fd" strokeOpacity="0.25">
            {[60, 110, 160, 210].map((x) => (
              <line key={x} x1={x} y1={150 - (310 - x) * 0.95} x2={x} y2={150 + (310 - x) * 0.95} />
            ))}
          </g>
          <circle cx="310" cy="150" r="5" fill="#fff" />
        </>
      )}

      {art === "prism" && (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#0f172a" />
              <stop offset="1" stopColor="#1e3a8a" />
            </linearGradient>
            <linearGradient id={g("edge")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fdba74" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={url("bg")} />
          <circle cx="160" cy="200" r="80" fill="#2563eb" opacity="0.85" filter={url("blur")} />
          <circle cx="250" cy="150" r="70" fill="#f97316" opacity="0.6" filter={url("blur")} />
          <circle cx="215" cy="230" r="55" fill="#d946ef" opacity="0.45" filter={url("blur")} />
          <polygon points="200,48 318,262 82,262" fill="none" stroke={url("edge")} strokeWidth="2" />
          <polygon points="200,112 262,226 138,226" fill="none" stroke="#fff" strokeOpacity="0.35" />
          <line x1="0" y1="190" x2="140" y2="190" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
          <g strokeWidth="1.5" strokeOpacity="0.8">
            <line x1="262" y1="180" x2="400" y2="150" stroke="#60a5fa" />
            <line x1="266" y1="188" x2="400" y2="190" stroke="#fdba74" />
            <line x1="270" y1="196" x2="400" y2="230" stroke="#f0abfc" />
          </g>
        </>
      )}

      {art === "orbs" && (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1e1b4b" />
              <stop offset="1" stopColor="#0f172a" />
            </linearGradient>
            <pattern id={g("stripes")} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="3" height="9" fill="#60a5fa" />
            </pattern>
            <linearGradient id={g("warm")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fb923c" />
              <stop offset="1" stopColor="#db2777" />
            </linearGradient>
          </defs>
          <rect width="400" height="320" fill={url("bg")} />
          <circle cx="250" cy="150" r="110" fill="#7c3aed" opacity="0.5" filter={url("blur")} />
          <circle cx="158" cy="168" r="80" fill={url("stripes")} opacity="0.9" />
          <circle cx="158" cy="168" r="80" fill="none" stroke="#93c5fd" strokeOpacity="0.6" />
          <circle cx="240" cy="150" r="80" fill={url("warm")} opacity="0.85" style={{ mixBlendMode: "screen" }} />
          <circle cx="232" cy="158" r="112" fill="none" stroke="#fff" strokeOpacity="0.25" strokeDasharray="2 6" />
        </>
      )}
    </svg>
  );
}

/** Blog card used on the home page and /blog: artwork on top, dark panel with label and title. */
export default function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  const art = post.art ?? pickArt(post.slug);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/20">
      <div className="relative aspect-[6/7] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          {post.cover ? (
            <Image
              src={post.cover}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <PostArt art={art} id={`pc-${post.slug}`} />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 pb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
          {post.category ?? "Insights"}
          <span className="mx-2 text-white/25">·</span>
          <time dateTime={post.date}>{shortDate(post.date)}</time>
        </p>
        <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-white">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-orange">
            {post.title}
          </Link>
        </h3>
        <span
          className="mt-auto flex justify-end pt-6 text-white/70 transition-colors group-hover:text-orange"
          aria-hidden="true"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition duration-300 group-hover:rotate-45 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
            ↗
          </span>
        </span>
      </div>
    </article>
  );
}
