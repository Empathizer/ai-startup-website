"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import TechLogo from "@/components/TechLogo";
import type { WorkItem } from "@/lib/site";

export type WorkCard = WorkItem & { photo: string | null; page: string | null };

function Card({ w, i, clone = false }: { w: WorkCard; i: number; clone?: boolean }) {
  return (
    // the copy used for the endless loop is hidden from screen readers and keyboard
    <li data-in="true" aria-hidden={clone || undefined} inert={clone || undefined} style={{ "--d": `${Math.min(i, 3) * 110}ms` } as React.CSSProperties} className="work-slide card-lift group relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        {w.photo ? (
          <Image
            src={w.photo}
            alt={w.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue to-navy"
            role="img"
            aria-label={w.title}
          >
            <div
              className="grid-bg absolute inset-0 opacity-60"
              aria-hidden="true"
            />
          </div>
        )}
        {w.sample && (
          <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">
            Sample
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
          {w.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy">
          {w.page ? (
            // the link covers the whole card; the live-site and app links sit above it
            <Link
              href={w.page}
              className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-blue group-hover:text-blue"
            >
              {w.title}
            </Link>
          ) : (
            w.title
          )}
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{w.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          {w.page && (
            <span
              className="explore-link text-sm font-semibold uppercase tracking-[0.14em] text-navy group-hover:text-blue"
              aria-hidden="true"
            >
              View details <span className="explore-arrow">→</span>
            </span>
          )}
          {w.href && (
            <a
              href={w.href}
              target="_blank"
              rel="noopener"
              className="relative z-10 text-sm font-semibold text-muted underline-offset-4 hover:text-blue hover:underline"
            >
              Live site
              <span className="sr-only">: {w.title} (opens in a new tab)</span>{" "}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {w.apps && (
          <ul
            className="relative z-10 mt-4 flex flex-wrap gap-2"
            aria-label={`${w.title} apps`}
          >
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

function Arrow({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-navy shadow-sm transition hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
    >
      <span aria-hidden="true">{dir === "prev" ? "←" : "→"}</span>
    </button>
  );
}

/** Projects / Products switch with accessible tabs (arrow keys move between them), shown as a slider. */
export default function WorkTabs({
  projects,
  products,
}: {
  projects: WorkCard[];
  products: WorkCard[];
}) {
  const tabs = [
    { key: "projects", label: "Projects", items: projects },
    { key: "products", label: "Products", items: products },
  ].filter((t) => t.items.length > 0);
  const [current, setCurrent] = useState(0);
  const base = useId();
  const track = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ progress: 0, view: 1 });
  const items = tabs[current]?.items ?? [];
  // The cards are rendered more than once so the slider can run on endlessly to the right:
  // once it reaches the first copy it jumps back by exactly one set, which looks identical.
  const copies = items.length >= 4 ? 2 : 3;

  // width of one full set of cards (distance from a card to the same card in the next copy)
  const setWidth = useCallback(() => {
    const el = track.current;
    const kids = el?.children;
    if (!el || !kids || kids.length <= items.length) return 0;
    return (kids[items.length] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
  }, [items.length]);

  // move instantly (no smooth scroll, no snapping) for the invisible loop jump
  const jump = useCallback((left: number) => {
    const el = track.current;
    if (!el) return;
    el.style.scrollBehavior = "auto";
    el.style.scrollSnapType = "none";
    el.scrollLeft = left;
    requestAnimationFrame(() => {
      el.style.scrollBehavior = "";
      el.style.scrollSnapType = "";
    });
  }, []);

  // dim cards cut off at the edges (see .work-slide) and move the progress bar
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    for (const li of Array.from(el.children) as HTMLElement[]) {
      const r = li.getBoundingClientRect();
      li.dataset.in = String(r.left >= box.left - 8 && r.right <= box.right + 8);
    }
    const set = setWidth();
    setPos({
      progress: set > 0 ? (el.scrollLeft % set) / set : 0,
      view: set > 0 ? Math.min(1, el.clientWidth / set) : 1,
    });
  }, [setWidth]);

  // once scrolling stops past the first set, jump back one set
  const settle = useRef<number | undefined>(undefined);
  const onScroll = () => {
    measure();
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const el = track.current;
      const set = setWidth();
      if (el && set > 0 && el.scrollLeft >= set - 2) jump(el.scrollLeft - set);
    }, 160);
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, current]);

  // move by one card, in either direction, forever
  const slide = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      const card = el?.firstElementChild as HTMLElement | null;
      if (!el || !card) return;
      // going back from the very start: hop to the same spot in the copy first
      if (dir === -1 && el.scrollLeft < 4) jump(el.scrollLeft + setWidth());
      requestAnimationFrame(() => el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" }));
    },
    [jump, setWidth],
  );

  // auto-scroll every few seconds; paused while hovered, touched or focused, when off screen,
  // when the tab is hidden, and never for people who ask for reduced motion
  const paused = useRef(false);
  const visible = useRef(false);
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting && !el.classList.contains("is-shown")) {
          el.classList.add("is-shown");
          // after the entrance, edge dimming should react without the stagger delay
          window.setTimeout(() => el.classList.add("is-settled"), 1200);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const timer = window.setInterval(() => {
      if (!paused.current && visible.current && !document.hidden) slide(1);
    }, 2500);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
    };
  }, [slide, current]);
  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next =
      (current + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setCurrent(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  if (tabs.length === 0) return null;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Projects and products"
          className="inline-flex rounded-full border border-border bg-card p-1 shadow-sm"
          onKeyDown={onKey}
        >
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
                i === current
                  ? "bg-navy text-white"
                  : "text-muted hover:text-navy"
              }`}
            >
              {t.label}{" "}
              <span
                className={i === current ? "text-white/60" : "text-muted/70"}
              >
                {t.items.length}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Arrow dir="prev" disabled={false} onClick={() => slide(-1)} />
          <Arrow dir="next" disabled={false} onClick={() => slide(1)} />
        </div>
      </div>
      <ul
        key={tabs[current].key}
        ref={track}
        onScroll={onScroll}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={() => window.setTimeout(resume, 4000)}
        onFocus={pause}
        onBlur={resume}
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${current}`}
        className="-mx-2 mt-8 flex snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto scroll-smooth px-2 pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: copies }, (_, copy) =>
          items.map((w, i) => <Card key={`${w.id}-${copy}`} w={w} i={copy * items.length + i} clone={copy > 0} />),
        )}
      </ul>
      {/* how far along the slider you are */}
      <div
        className="mt-4 h-1 overflow-hidden rounded-full bg-border"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-navy transition-[margin] duration-300"
          style={{
            width: `${Math.max(pos.view, 0.08) * 100}%`,
            marginLeft: `${pos.progress * 100 * (1 - Math.max(pos.view, 0.08))}%`,
          }}
        />
      </div>
    </div>
  );
}
