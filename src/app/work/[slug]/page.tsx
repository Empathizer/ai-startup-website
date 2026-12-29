import { seoTitle, seoDescription } from "@/lib/seo";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import TechLogo from "@/components/TechLogo";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";
import { workEntries, type WorkEntry } from "@/lib/work";
import { isShowcase, photoFor } from "@/lib/workPhoto";
import WorkCover from "@/components/WorkCover";

export function generateStaticParams() {
  return workEntries.map((w) => ({ slug: w.id }));
}

const find = (slug: string) => workEntries.find((w) => w.id === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const w = find((await params).slug);
  if (!w) return {};
  return {
    title: seoTitle(`${w.title}: ${w.category}`),
    description: seoDescription([w.summary, `${w.kind === "Product" ? "A product" : "A project"} by ${site.name}, a software house in Lahore.`, `${w.category}.`]),
    alternates: { canonical: `/work/${w.id}` },
  };
}

const storeLinks = (w: WorkEntry) =>
  [
    { key: "ios", label: "App Store", logo: "Apple", href: w.apps?.ios },
    { key: "android", label: "Google Play", logo: "Google Play", href: w.apps?.android },
  ].filter((s): s is typeof s & { href: string } => Boolean(s.href));

// The large first card takes two cells, so stretch the last card to fill any gap in its row.
function lastSpan(rest: number) {
  const cells = 2 + rest;
  const sm = cells % 2 === 1 ? "sm:col-span-2" : "";
  const lg = cells % 3 === 1 ? "lg:col-span-3" : cells % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1";
  return `${sm} ${lg}`;
}

const hostOf = (href?: string) => (href ? new URL(href).host.replace(/^www\./, "") : null);

/** Screenshot in a browser-style window, or a branded panel when there is no screenshot. */
function Showcase({ w, photo }: { w: WorkEntry; photo: string | null }) {
  const host = hostOf(w.href);
  if (photo && isShowcase(photo)) {
    // already framed: show it as is
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/40">
        <Image src={photo} alt={`${w.title} on desktop and mobile`} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border bg-light px-4 py-3" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 min-w-0 truncate rounded-md bg-white px-3 py-1 text-xs text-muted">{host ?? `${w.title} · app`}</span>
      </div>
      <div className="relative aspect-[16/10]">
        {photo ? (
          <Image src={photo} alt={`${w.title} screenshot`} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-top" />
        ) : (
          <WorkCover id={w.id} title={w.title} category={w.category} steps={w.detail.flow?.steps.map((x) => x.title) ?? []} large />
        )}
      </div>
    </div>
  );
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const w = find((await params).slug);
  if (!w) notFound();
  const { detail } = w;
  const photo = photoFor(w.id);
  const stores = storeLinks(w);
  const host = hostOf(w.href);

  // "Next" is the following card in the same tab (wrapping round); "more" shows three others.
  const sameKind = workEntries.filter((x) => x.kind === w.kind);
  const next = sameKind.length > 1 ? sameKind[(sameKind.findIndex((x) => x.id === w.id) + 1) % sameKind.length] : null;
  const more = sameKind.filter((x) => x.id !== w.id && x.id !== next?.id).slice(0, 3);
  const nextPhoto = next ? photoFor(next.id) : null;
  const [lead, ...rest] = detail.overview;
  const [first, ...features] = detail.features;

  const org = orgRef;
  const schema = {
    "@context": "https://schema.org",
    "@type": w.kind === "Product" ? "SoftwareApplication" : "CreativeWork",
    name: w.title,
    description: w.summary,
    url: `${site.url}/work/${w.id}`,
    ...(w.kind === "Product" ? { applicationCategory: w.category, author: org } : { genre: w.category, creator: org }),
    ...(photo ? { image: `${site.url}${photo}` } : {}),
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Our work", path: "/#work" }, { name: w.title, path: `/work/${w.id}` }])} />

      {/* ── Hero: text on the left, tilted screenshot on the right ───────────────── */}
      <section className="hero relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <span className="blob -left-24 top-10 h-72 w-72 bg-blue" aria-hidden="true" />
        <span className="blob -right-20 bottom-0 h-80 w-80 bg-orange/50 [animation-delay:-6s]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-36 sm:pt-44 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/#work" className="hover:text-white">Our work</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page" className="text-white">{w.title}</span>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-wider text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
              {w.kind}
            </p>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">{w.title}</h1>
            <p className="mt-3 text-lg font-semibold text-orange">{w.category}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{w.summary}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {w.href && (
                <a href={w.href} target="_blank" rel="noopener" className="btn-primary px-6 py-3">
                  Visit live site <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {stores.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  <TechLogo name={s.logo} size={18} color="currentColor" />
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
              <Link
                href="/contact"
                className={w.href || stores.length ? "px-3 py-3 font-semibold text-white underline-offset-4 hover:underline" : "btn-primary px-6 py-3"}
              >
                Build something similar <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative">
            <span className="absolute inset-8 rounded-full bg-blue/40 blur-3xl" aria-hidden="true" />
            <div className="relative transition-transform duration-700 ease-out lg:[transform:perspective(1800px)_rotateY(-9deg)_rotateX(3deg)] lg:hover:[transform:none]">
              <Showcase w={w} photo={photo} />
            </div>
            <p className="absolute -bottom-5 left-6 inline-flex max-w-[calc(100%-3rem)] items-center gap-2 rounded-full border border-white/15 bg-navy/90 px-4 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur">
              {w.href ? (
                <>
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="ping-ring absolute inset-0 rounded-full bg-[#28c840]" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="truncate">Live · {host}</span>
                </>
              ) : (
                <>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  <span className="truncate">{detail.facts[0]?.value ?? w.kind}</span>
                </>
              )}
            </p>
          </Reveal>
        </div>

        {/* key facts band */}
        <div className="relative border-t border-white/10 bg-white/[0.03]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:grid-cols-4">
            {detail.facts.slice(0, 4).map((f, i) => (
              <div key={f.label} className={`py-6 ${i % 2 ? "border-l border-white/10 pl-6" : "pr-6"} ${i === 2 ? "md:border-l md:border-white/10 md:pl-6" : ""}`}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{f.label}</dt>
                <dd className="mt-1.5 font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Feature ticker ───────────────────────────────────────────────────────── */}
      <div className="marquee overflow-hidden border-b border-border bg-white py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) =>
            detail.features.map((f) => (
              <span key={`${copy}-${f.title}`} className="flex items-center gap-10 whitespace-nowrap pr-10 text-lg font-bold tracking-tight text-navy">
                {f.title}
                <span className="h-2 w-2 rotate-45 bg-orange" />
              </span>
            )),
          )}
        </div>
      </div>

      {/* ── Overview + at a glance ───────────────────────────────────────────────── */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-24 lg:grid-cols-[1fr_22rem]">
        <div>
          <SectionHeading eyebrow="Overview" title={w.kind === "Product" ? `About ${w.title}` : "About the project"} />
          <Reveal className="mt-8">
            <p className="border-l-4 border-orange pl-6 text-2xl font-semibold leading-snug tracking-tight text-navy">{lead}</p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              {rest.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <aside className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:sticky lg:top-28" aria-labelledby="glance">
            <div className="hero relative px-6 py-5">
              <div className="grid-bg absolute inset-0" aria-hidden="true" />
              <h2 id="glance" className="relative text-xs font-semibold uppercase tracking-[0.14em] text-orange">At a glance</h2>
              <p className="relative mt-1 text-lg font-semibold text-white">{w.title}</p>
            </div>
            <dl className="divide-y divide-border px-6">
              {detail.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="text-right font-semibold text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
            {(w.href || stores.length > 0) && (
              <ul className="space-y-2 border-t border-border px-6 py-5 text-sm">
                {w.href && (
                  <li>
                    <a href={w.href} target="_blank" rel="noopener" className="font-semibold text-navy underline-offset-4 hover:text-blue hover:underline [overflow-wrap:anywhere]">
                      {host} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                )}
                {stores.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-navy underline-offset-4 hover:text-blue hover:underline">
                      <TechLogo name={s.logo} size={14} color="currentColor" />
                      {s.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </Reveal>
      </section>

      {/* ── Features: one large dark card, then the rest ─────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Features" title={w.kind === "Product" ? "What it does" : "What we built"} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {first && (
            <li className="sm:col-span-2">
              <Reveal className="h-full">
                <div className="hero relative h-full overflow-hidden rounded-2xl p-8">
                  <div className="grid-bg absolute inset-0" aria-hidden="true" />
                  <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange/25 blur-3xl" aria-hidden="true" />
                  <div className="relative">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-orange font-mono text-sm font-bold text-navy">01</span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{first.title}</h3>
                    <p className="mt-3 max-w-lg text-lg leading-relaxed text-white/80">{first.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          )}
          {features.map((f, i) => (
            <li key={f.title} className={i === features.length - 1 ? lastSpan(features.length) : undefined}>
              <Reveal delay={((i + 2) % 3) * 80} className="h-full">
                <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-blue/10 font-mono text-sm font-bold text-blue transition-colors group-hover:bg-orange group-hover:text-navy">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue to-orange transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ── How it works: numbered steps joined by moving dashes ─────────────────── */}
      {detail.flow && (
        <section className="mx-auto max-w-6xl px-6 pt-24">
          <div className="hero relative overflow-hidden rounded-3xl px-6 py-14 sm:px-12">
            <div className="grid-bg absolute inset-0" aria-hidden="true" />
            <span className="blob -left-20 bottom-0 h-64 w-64 bg-blue" aria-hidden="true" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{detail.flow.title}</h2>
              {detail.flow.intro && <p className="mt-4 max-w-2xl leading-relaxed text-white/80">{detail.flow.intro}</p>}
              <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
                {detail.flow.steps.map((s, i, all) => (
                  <li key={s.title}>
                    <Reveal delay={i * 140}>
                      <div className="flex items-center gap-4">
                        <span className="relative grid h-12 w-12 shrink-0 place-items-center">
                          <span
                            className="ping-ring absolute inset-0 rounded-full border border-orange/60"
                            style={{ animationDelay: `${i * 0.6}s` } as CSSProperties}
                            aria-hidden="true"
                          />
                          <span className="relative grid h-12 w-12 place-items-center rounded-full bg-orange font-mono font-bold text-navy">{i + 1}</span>
                        </span>
                        {i < all.length - 1 && <span className="flow-line hidden h-0.5 flex-1 opacity-70 md:block" aria-hidden="true" />}
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">{s.body}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ── Next project ─────────────────────────────────────────────────────────── */}
      {next && (
        <section className="mx-auto max-w-6xl px-6 pt-24">
          <Reveal>
            <Link
              href={`/work/${next.id}`}
              className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-2xl md:grid-cols-2"
            >
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue">Next {next.kind.toLowerCase()}</p>
                <p className="mt-3 text-4xl font-black tracking-tight text-navy transition-colors group-hover:text-blue sm:text-5xl">{next.title}</p>
                <p className="mt-2 font-semibold text-orange">{next.category}</p>
                <p className="mt-4 leading-relaxed text-muted">{next.summary}</p>
                <span className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-xl text-white transition-all duration-300 group-hover:translate-x-2 group-hover:bg-orange group-hover:text-navy" aria-hidden="true">
                  →
                </span>
              </div>
              <div className="relative min-h-64 overflow-hidden bg-gradient-to-br from-blue to-navy">
                {nextPhoto ? (
                  <Image src={nextPhoto} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <WorkCover id={next.id} title={next.title} category={next.category} steps={next.detail.flow?.steps.map((x) => x.title) ?? []} large />
                )}
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {/* ── More work ────────────────────────────────────────────────────────────── */}
      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-navy">{w.kind === "Product" ? "More products" : "More projects"}</h2>
            <Link href="/#work" className="explore-link text-sm font-semibold uppercase tracking-[0.14em] text-navy hover:text-blue">
              See all work <span className="explore-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => {
              const p = photoFor(m.id);
              return (
                <li key={m.id} className="card-lift group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-blue to-navy">
                    {p ? (
                      <Image src={p} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <WorkCover id={m.id} title={m.title} category={m.category} steps={m.detail.flow?.steps.map((x) => x.title) ?? []} />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">{m.category}</p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-navy group-hover:text-blue">
                      <Link href={`/work/${m.id}`} className="after:absolute after:inset-0 after:content-['']">
                        {m.title}
                      </Link>
                    </h3>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <CTA />
    </>
  );
}
