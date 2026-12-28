import Link from "next/link";
import type { ReactNode } from "react";
import type { Faq } from "@/lib/details";
import { Reveal } from "@/components/motion";
import TechLogo from "@/components/TechLogo";

/** Navy page header with drifting glow, faint grid, breadcrumbs and optional actions.
 *  (The home page has its own light hero with a photo, in src/app/page.tsx.) */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="hero relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <span className="blob -left-24 top-10 h-72 w-72 bg-blue" aria-hidden="true" />
      <span className="blob -right-20 top-40 h-64 w-64 bg-orange/60 [animation-delay:-6s]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-36 sm:pt-44">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
            {crumbs.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <span className="mx-2" aria-hidden="true">/</span>}
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        {/* plain CSS entrance: the hero shows straight away, without waiting for JavaScript */}
        <div className="hero-in">
          {eyebrow && (
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-wider text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** Small label + heading + intro used at the top of each section. */
export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}

/** A styled table with a navy header row; scrolls sideways on small screens. */
export function DataTable({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <Reveal>
      {/* Phones: one card per row, each value labelled with its column name */}
      <ul className="grid gap-3 sm:hidden" aria-label={caption}>
        {rows.map((r, i) => (
          <li key={i} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <p className="font-semibold text-navy">{r[0]}</p>
            <dl className="mt-3 grid gap-3 text-sm">
              {r.slice(1).map((c, j) => (
                <div key={j}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted/80">{head[j + 1]}</dt>
                  <dd className="mt-1 text-muted">{c}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <div className="relative hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-sm sm:block">
        <table className="w-full min-w-[36rem] text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="bg-navy text-white">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border transition-colors odd:bg-light/60 hover:bg-blue/5">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-5 py-4 font-semibold text-navy">{c}</th>
                  ) : (
                    <td key={j} className="px-5 py-4 text-muted">{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

/** Accordion of questions and answers. */
export function Faqs({ faqs }: { faqs: Faq[] }) {
  return (
    <Reveal>
      <div className="divide-y divide-border rounded-2xl border border-border bg-card">
        {faqs.map((f) => (
          <details key={f.q} className="group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-navy">
              {f.q}
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue/10 text-blue transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Reveal>
  );
}

/** Endless strip of technology names. */
export function TechMarquee({ items }: { items: string[] }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="marquee-track flex w-max gap-4">
        {[...items, ...items].map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length || undefined}
            className="flex items-center gap-3 rounded-full border border-border bg-card py-2.5 pl-3 pr-5 text-sm font-medium text-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <TechLogo name={t} size={24} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
