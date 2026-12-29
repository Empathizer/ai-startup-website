"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import HeroLines from "@/components/HeroLines";

export type HeroSlide = {
  id: string;
  label: string; // small outlined pill above the headline
  title: string;
  text?: string; // short paragraph
  points?: string[]; // or a dot-separated line of short phrases (first slide)
  image?: string; // photo on the right, in /public; without one the ring artwork shows
  cta: { href: string; label: string; solid?: boolean };
};

const INTERVAL = 4000;
const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Home hero in the style of 10Pearls / Systems Ltd: one slide at a time (ring artwork or a photo on
 * the right), and an up/down counter on the right.
 * Autoplays (keeps going on hover); pauses only while a keyboard user is on its controls; never moves for people who prefer less motion.
 * The first slide's title is the page's h1.
 */
export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(active + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, paused, n, go]);

  return (
    <section
      className="hero font-display relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: "#060a13" }}
      aria-roledescription="carousel"
      aria-label="What we do"
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* backgrounds: ring artwork or a photo on the right, crossfading */}
      {slides.map((s, i) => (
        <div key={s.id} className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          {s.image ? (
            <div className="absolute inset-y-0 right-0 w-full lg:w-[78%]">
              <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 78vw, 100vw" priority={i === 1} className={`object-cover object-right ${i === active ? "hero-zoom" : ""}`} />
            </div>
          ) : (
            <div className="pointer-events-none absolute -right-[22rem] top-1/2 size-[64rem] -translate-y-1/2 sm:-right-60 lg:-right-40">
              <HeroLines />
            </div>
          )}
        </div>
      ))}
      {/* keeps the text side dark on every slide */}
      {/* dark on the left for the text, the photo clear on the right (phones: darker all over) */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,10,19,0.97)_0%,rgba(6,10,19,0.9)_30%,rgba(6,10,19,0.45)_52%,rgba(6,10,19,0)_72%)] max-lg:bg-[rgba(6,10,19,0.72)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-[#060a13]/95 to-transparent" aria-hidden="true" />
      {/* keeps the white menu readable over bright photos */}
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-[#060a13]/85 to-transparent" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 pb-16 pt-32 sm:pt-36">
        {/* slides share one grid cell, so the tallest sets the height and nothing jumps */}
        <div className="grid max-w-4xl flex-1">
          {slides.map((s, i) => {
            const Title = i === 0 ? "h1" : "p";
            return (
              <div
                key={s.id}
                className={`[grid-area:1/1] self-center ${i === active ? "hero-slide-in" : "pointer-events-none invisible opacity-0"}`}
                aria-hidden={i !== active}
                inert={i !== active || undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
              >
                <p className="inline-flex items-center gap-3 rounded-full border border-white/50 px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs">
                  <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                  {s.label}
                </p>
                <Title className="mt-6 max-w-[40rem] text-balance text-[2.1rem] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.4rem]">
                  {s.title}
                </Title>
                {s.points ? (
                  <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-white/80 sm:text-base">
                    {s.points.map((t, k) => (
                      <span key={t} className="inline-flex items-center gap-3">
                        {k > 0 && <span className="size-1.5 rounded-full bg-white/60" aria-hidden="true" />}
                        {t}
                      </span>
                    ))}
                  </p>
                ) : (
                  s.text && <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">{s.text}</p>
                )}
                <Link
                  href={s.cta.href}
                  className={`group mt-9 inline-flex items-center gap-3 rounded-lg px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition sm:text-sm ${
                    s.cta.solid ? "bg-orange text-navy hover:bg-[#fb8a3c]" : "border border-white/60 text-white hover:border-orange hover:bg-orange hover:text-navy"
                  }`}
                >
                  {s.cta.label}
                  <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* up/down counter on the right */}
        <div className="ml-auto hidden flex-col items-center gap-3 self-center sm:flex">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous slide" className="grid size-9 place-items-center rounded-full border border-white/30 text-white transition hover:border-orange hover:bg-orange hover:text-navy">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
          </button>
          <span className="font-mono text-xs text-white/70" aria-live="polite">
            {pad(active)}
            <span className="sr-only"> of {n}</span>
          </span>
          <span className="relative h-24 w-0.5 overflow-hidden rounded-full bg-white/20" aria-hidden="true">
            {/* fills once per slide, in time with the autoplay; restarts on every slide change */}
            <span
              key={active}
              className="hero-fill absolute inset-0 origin-top bg-white"
              style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }}
            />
          </span>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next slide" className="grid size-9 place-items-center rounded-full border border-white/30 text-white transition hover:border-orange hover:bg-orange hover:text-navy">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </div>

      {/* phones: small dots instead of the counter */}
      <div className="mx-auto mb-8 flex w-full max-w-6xl gap-2 px-6 sm:hidden">
        {slides.map((s, i) => (
          <button key={s.id} type="button" onClick={() => go(i)} aria-label={`Slide ${i + 1}: ${s.label}`} aria-current={i === active} className="py-2">
            <span className={`relative block h-1 overflow-hidden rounded-full bg-white/30 transition-all ${i === active ? "w-8" : "w-3"}`}>
              {i === active && (
                <span
                  key={active}
                  className="hero-fill-x absolute inset-0 origin-left bg-orange"
                  style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

    </section>
  );
}
