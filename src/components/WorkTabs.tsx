"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import TechLogo from "@/components/TechLogo";
import type { WorkItem } from "@/lib/site";

export type WorkCard = WorkItem & { photo: string | null; page: string | null };

function Card({ w }: { w: WorkCard }) {
  return (
    <li className="card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[16/10] overflow-hidden">
        {w.photo ? (
          <Image src={w.photo} alt={w.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue to-navy" role="img" aria-label={w.title}>
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
          </div>
        )}
        {w.sample && (
          <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">Sample</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">{w.category}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy">
          {w.page ? (
            // the link covers the whole card; the live-site and app links sit above it
            <Link href={w.page} className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-blue group-hover:text-blue">
              {w.title}
            </Link>
          ) : (
            w.title
          )}
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{w.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          {w.page && (
            <span className="explore-link text-sm font-semibold uppercase tracking-[0.14em] text-navy group-hover:text-blue" aria-hidden="true">
              View details <span className="explore-arrow">→</span>
            </span>
          )}
          {w.href && (
            <a href={w.href} target="_blank" rel="noopener" className="relative z-10 text-sm font-semibold text-muted underline-offset-4 hover:text-blue hover:underline">
              Live site<span className="sr-only">: {w.title} (opens in a new tab)</span> <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {w.apps && (
          <ul className="relative z-10 mt-4 flex flex-wrap gap-2" aria-label={`${w.title} apps`}>
            {(
              [
                ["ios", "App Store", "Apple"],
                ["android", "Google Play", "Google Play"],
              ] as const
            ).map(([key, label, logo]) =>
              w.apps?.[key] ? (
                <li key={key}>
                  <a
                    href={w.apps[key]}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue"
                  >
                    <TechLogo name={logo} size={14} color="currentColor" />
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        )}
      </div>
    </li>
  );
}

/** Projects / Products switch with accessible tabs (arrow keys move between them). */
export default function WorkTabs({ projects, products }: { projects: WorkCard[]; products: WorkCard[] }) {
  const tabs = [
    { key: "projects", label: "Projects", items: projects },
    { key: "products", label: "Products", items: products },
  ].filter((t) => t.items.length > 0);
  const [current, setCurrent] = useState(0);
  const base = useId();

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (current + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setCurrent(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  if (tabs.length === 0) return null;
  return (
    <div>
      <div role="tablist" aria-label="Projects and products" className="inline-flex rounded-full border border-border bg-card p-1 shadow-sm" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.key}
            id={`${base}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === current}
            aria-controls={`${base}-panel`}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue ${
              i === current ? "bg-navy text-white" : "text-muted hover:text-navy"
            }`}
          >
            {t.label} <span className={i === current ? "text-white/60" : "text-muted/70"}>{t.items.length}</span>
          </button>
        ))}
      </div>
      <ul
        key={tabs[current].key}
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${current}`}
        className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {tabs[current].items.map((w) => (
          <Card key={w.id} w={w} />
        ))}
      </ul>
    </div>
  );
}
