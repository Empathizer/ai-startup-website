"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

export type DialIndustry = {
  id: string;
  title: string;
  body: string;
  standards: string[];
  href?: string;
  photo: string | null; // path under /public, or null when the photo hasn't been added yet
};

const PINNED = "(min-width: 901px) and (min-height: 600px)"; // keep in sync with `pinned` in globals.css
const STACKED = "(max-width: 900px) and (min-height: 640px)"; // keep in sync with `stacked` in globals.css
const TRACK_GAP = 80; // phones: px between two industries on the straight track
const TRACK_VISIBLE = 10; // phones: ticks shown either side of the active one
const STEP_DEG = 25; // dial rotation per industry
const TICK_DEG = 5; // one tick every 5 degrees, so every 5th tick is an industry
const VISIBLE = 5; // ticks shown above and below the active one

const num = (i: number) => String(i + 1).padStart(2, "0");

// Which of the three layouts fits this screen. The server (and Google's first read of the HTML)
// gets null: only the plain list is filled in, so the industries appear once in the page text.
// In the browser the matching layout is filled in and the others stay empty.
type Layout = "pinned" | "stacked" | "plain";
function subscribeLayout(cb: () => void) {
  const queries = [window.matchMedia(PINNED), window.matchMedia(STACKED)];
  queries.forEach((q) => q.addEventListener("change", cb));
  return () => queries.forEach((q) => q.removeEventListener("change", cb));
}
const currentLayout = (): Layout =>
  window.matchMedia(PINNED).matches ? "pinned" : window.matchMedia(STACKED).matches ? "stacked" : "plain";
const serverLayout = (): Layout | null => null;

/** Industry photo, or a blue-to-navy gradient while the file is missing. */
function IndustryPhoto({ item, sizes, priority = false }: { item: DialIndustry; sizes: string; priority?: boolean }) {
  return item.photo ? (
    <Image src={item.photo} alt={`${item.title} industry`} fill sizes={sizes} priority={priority} className="object-cover" />
  ) : (
    <div className="absolute inset-0 bg-gradient-to-br from-blue to-navy" role="img" aria-label={item.title} />
  );
}

function Card({
  item,
  index,
  total,
  className = "",
  onLinkFocus,
  compact = false,
}: {
  item: DialIndustry;
  index: number;
  total: number;
  className?: string;
  onLinkFocus?: () => void;
  compact?: boolean; // smaller padding and type, for the pinned phone stage
}) {
  return (
    <article
      className={`relative isolate overflow-hidden rounded-2xl border border-white/10 bg-card-dark shadow-2xl shadow-black/30 ${compact ? "p-6" : "p-8 sm:p-10"} ${className}`}
    >
      {/* thin blue-to-orange line along the top edge */}
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-blue via-blue/60 to-orange" aria-hidden="true" />
      {/* large outlined number in the corner, purely decorative */}
      <span
        className={`pointer-events-none absolute -bottom-8 -right-2 -z-10 select-none font-mono ${compact ? "text-[6rem]" : "text-[9rem]"} font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]`}
        aria-hidden="true"
      >
        {num(index)}
      </span>

      <div className="flex items-center gap-6">
        <p className="flex shrink-0 items-center gap-3 font-mono text-sm">
          <span className="rounded-md bg-blue px-2.5 py-1 font-semibold text-white shadow-lg shadow-blue/30">{num(index)}</span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span className="text-soft">{num(total - 1)}</span>
        </p>
        {item.standards.length > 0 && (
          // One line that scrolls on its own (two copies loop seamlessly); pauses on hover
          <div className="marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <p className="sr-only">Standards and laws: {item.standards.join(", ")}</p>
            <div className="marquee-track flex w-max [animation-duration:18s]" aria-hidden="true">
              {[0, 1].map((copy) => (
                <span key={copy} className="flex shrink-0 items-center gap-3 pr-3 font-mono text-[11px] uppercase tracking-wider text-soft/80">
                  {item.standards.map((name) => (
                    <span key={name} className="flex items-center gap-3 whitespace-nowrap">
                      {name}
                      <span className="text-orange/70">·</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <h3 className={`${compact ? "mt-4 text-2xl" : "mt-6 text-3xl"} font-semibold tracking-tight text-white`}>{item.title}</h3>
      <p className={`${compact ? "mt-2 text-base" : "mt-4 text-lg"} max-w-md leading-relaxed text-soft`}>{item.body}</p>

      {item.href && (
        <div className={`${compact ? "mt-5 pt-4" : "mt-8 pt-6"} border-t border-white/10`}>
          <Link
            href={item.href}
            onFocus={onLinkFocus}
            className="group/link inline-flex items-center gap-3 rounded-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            <span className="bg-gradient-to-r from-orange to-orange bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/link:bg-[length:100%_2px]">
              Explore more
            </span>
            <span className="sr-only"> about {item.title}</span>
            <span
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-all duration-300 group-hover/link:border-orange group-hover/link:bg-orange group-hover/link:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>
      )}
    </article>
  );
}

export default function IndustriesDialClient({ items, intro }: { items: DialIndustry[]; intro: string }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const layout = useSyncExternalStore<Layout | null>(subscribeLayout, currentLayout, serverLayout);
  const sectionRef = useRef<HTMLElement>(null); // desktop dial
  const trackRef = useRef<HTMLElement>(null); // phones: straight track

  // The pinned section on screen right now (none when the plain list is showing).
  const pinnedSection = () =>
    window.matchMedia(PINNED).matches ? sectionRef.current : window.matchMedia(STACKED).matches ? trackRef.current : null;

  // Scroll position only decides which industry is active; CSS transitions animate the change.
  useEffect(() => {
    const mq = window.matchMedia(PINNED);
    const mqPhone = window.matchMedia(STACKED);
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = pinnedSection();
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      setActive(Math.min(n - 1, Math.floor(progress * n)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mq.addEventListener("change", onScroll);
    mqPhone.addEventListener("change", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      mqPhone.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [n]);

  // A keyboard user tabbing to a hidden card's link: scroll to the middle of that industry's stretch.
  const goTo = (i: number) => {
    const el = pinnedSection();
    if (!el || i === active) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait a frame: the browser's own scroll-to-focused-element would otherwise cancel this smooth scroll.
    requestAnimationFrame(() => window.scrollTo({ top: top + ((i + 0.5) / n) * scrollable, behavior: reduce ? "auto" : "smooth" }));
  };

  // Ticks from 5 below the first industry to 5 past the last one.
  const firstTick = -VISIBLE;
  const lastTick = (n - 1) * (STEP_DEG / TICK_DEG) + VISIBLE;
  const activeTick = active * (STEP_DEG / TICK_DEG);
  const ticks = Array.from({ length: lastTick - firstTick + 1 }, (_, j) => firstTick + j);

  const hTicks = Array.from({ length: (n - 1) * 5 + 2 * TRACK_VISIBLE + 1 }, (_, j) => j - TRACK_VISIBLE);

  const heading = (
    <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
      Industries <span className="text-orange">we serve</span>
    </h2>
  );

  return (
    <>
      {/* Desktop: pinned stage with the dial. Outer height = 100vh + 70vh per industry. */}
      <section
        ref={sectionRef}
        aria-label={layout === "pinned" ? "Industries we serve" : undefined}
        className="ind-pinned relative hidden bg-navy pinned:block"
        style={{ height: `calc(100vh + ${n * 70}vh)` }}
      >
        {/* pt clears the sticky site header (about 4.3rem tall) so it never covers the content */}
        {layout === "pinned" && (
        <div className="sticky top-0 h-screen overflow-x-clip pt-[4.5rem]">
          <div className="mx-auto grid h-full max-w-6xl grid-cols-[minmax(0,1fr)_10rem_minmax(0,1fr)] items-center gap-6 px-6">
            {/* Left: heading, intro, crossfading photos */}
            <div>
              {heading}
              <p className="mt-4 max-w-md leading-relaxed text-soft">{intro}</p>
              <div className="mt-8 grid aspect-[4/3] max-h-[42vh] overflow-hidden rounded-2xl border-4 border-blue">
                {items.map((item, i) => (
                  <div key={item.id} className={`ind-photo ind-ease relative [grid-area:1/1] ${i === active ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== active}>
                    <IndustryPhoto item={item} sizes="(min-width: 1152px) 33vw, 40vw" priority={i === 0} />
                  </div>
                ))}
              </div>
            </div>

            {/* Centre: the dial (decorative) */}
            <div className="relative h-full" aria-hidden="true">
              <div className="ind-dial">
                <div className="ind-rotor ind-ease" style={{ transform: `rotate(${-active * STEP_DEG}deg)` }}>
                  {ticks.map((k) => {
                    const isLong = k % (STEP_DEG / TICK_DEG) === 0 && k >= 0 && k <= (n - 1) * (STEP_DEG / TICK_DEG);
                    const distance = Math.abs(k - activeTick);
                    const isActive = k === activeTick;
                    const opacity = distance > VISIBLE ? 0 : isActive ? 1 : (1 - distance / (VISIBLE + 1)) * (isLong ? 0.85 : 0.6);
                    return (
                      <span
                        key={k}
                        className={`ind-tick ind-ease ${isLong ? "is-long" : ""} ${isActive ? "is-active" : ""}`}
                        style={{ "--a": `${k * TICK_DEG}deg`, opacity } as CSSProperties}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: crossfading cards; only the active one can be clicked */}
            <div className="grid grid-cols-[minmax(0,1fr)] items-center">
              {items.map((item, i) => (
                <Card
                  key={item.id}
                  item={item}
                  index={i}
                  total={n}
                  className={`ind-card ind-ease [grid-area:1/1] ${i === active ? "is-active" : ""}`}
                  onLinkFocus={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>
        )}
      </section>

      {/* Phones and tablets: pinned too, with a straight track of ticks that slides one industry per step */}
      <section
        ref={trackRef}
        aria-label={layout === "stacked" ? "Industries we serve" : undefined}
        className="ind-pinned relative hidden bg-navy stacked:block"
        style={{ height: `calc(100svh + ${n * 60}svh)` }}
      >
        {/* pt clears the sticky site header on phones (about 4.6rem tall) */}
        {layout === "stacked" && (
        <div className="sticky top-0 mx-auto flex h-svh max-w-xl flex-col overflow-x-clip px-5 pb-5 pt-[5.5rem]">
          <h2 className="shrink-0 text-3xl font-semibold tracking-tight text-white">
            Industries <span className="text-orange">we serve</span>
          </h2>

          {/* crossfading photos; this box gives up height first on short screens */}
          <div className="mt-4 grid max-h-[34svh] min-h-0 flex-1 overflow-hidden rounded-2xl border-4 border-blue">
            {items.map((item, i) => (
              <div key={item.id} className={`ind-photo ind-ease relative [grid-area:1/1] ${i === active ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== active}>
                <IndustryPhoto item={item} sizes="(min-width: 640px) 36rem, 100vw" priority={i === 0} />
              </div>
            ))}
          </div>

          {/* straight track (decorative): the active long tick always sits in the middle */}
          <div
            className="relative mt-4 h-12 shrink-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_20%,#000_80%,transparent)]"
            aria-hidden="true"
          >
            <span className="absolute inset-x-0 top-1/2 h-px bg-orange/15" />
            <div className="ind-ease absolute left-1/2 top-0 h-full w-0 [transition-property:transform]" style={{ transform: `translateX(${-active * TRACK_GAP}px)` }}>
              {hTicks.map((k) => {
                const isLong = k % 5 === 0 && k >= 0 && k <= (n - 1) * 5;
                const distance = Math.abs(k - activeTick);
                const isActive = k === activeTick;
                const opacity = distance > TRACK_VISIBLE ? 0 : isActive ? 1 : (1 - distance / (TRACK_VISIBLE + 1)) * (isLong ? 0.9 : 0.6);
                return (
                  <span
                    key={k}
                    className={`ind-htick ind-ease ${isLong ? "is-long" : ""} ${isActive ? "is-active" : ""}`}
                    style={{ left: `${(k * TRACK_GAP) / 5}px`, opacity }}
                  />
                );
              })}
            </div>
          </div>

          {/* crossfading cards; only the active one can be clicked */}
          <div className="mt-4 grid shrink-0 grid-cols-[minmax(0,1fr)]">
            {items.map((item, i) => (
              <Card
                key={item.id}
                item={item}
                index={i}
                total={n}
                compact
                className={`ind-card ind-ease [grid-area:1/1] ${i === active ? "is-active" : ""}`}
                onLinkFocus={() => goTo(i)}
              />
            ))}
          </div>
        </div>
        )}
      </section>

      {/* Short screens (landscape phones and the like): a simple stacked list, photo above card */}
      {/* Also the copy in the server HTML (see Layout above), and the one shown without JavaScript */}
      <section aria-label={layout === null || layout === "plain" ? "Industries we serve" : undefined} className="ind-plain bg-navy py-20 pinned:hidden stacked:hidden">
        {(layout === null || layout === "plain") && (
        <div className="mx-auto max-w-6xl px-6">
          {heading}
          <p className="mt-4 max-w-xl leading-relaxed text-soft">{intro}</p>
          <ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 sm:grid-cols-2">
            {items.map((item, i) => (
              <li key={item.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-blue">
                  <IndustryPhoto item={item} sizes="(min-width: 640px) 50vw, 100vw" />
                </div>
                <Card item={item} index={i} total={n} className="mt-4" />
              </li>
            ))}
          </ol>
        </div>
        )}
      </section>
    </>
  );
}
