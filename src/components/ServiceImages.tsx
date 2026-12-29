"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { id: string; title: string; src: string; alt: string };

/**
 * Picture under "View all services" (desktop). It shows the image of the service card
 * that is currently on top of the stack, and fades to the next one as cards scroll in.
 * Cards are found by data-service-card on their <li>, in the same order as `slides`.
 */
export default function ServiceImages({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-service-card]"));
    if (!cards.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // the top card is the last one whose top edge has come up past 55% of the screen
      const line = window.innerHeight * 0.55;
      let i = 0;
      cards.forEach((c, k) => {
        if (c.getBoundingClientRect().top < line) i = k;
      });
      setActive(i);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const current = slides[active];
  return (
    <figure className="relative mt-10 hidden aspect-[4/5] max-h-[calc(100vh-27rem)] min-h-[220px] w-full overflow-hidden rounded-2xl bg-navy shadow-lg shadow-navy/20 min-[769px]:block">
      {slides.map((s, i) => (
        <Image
          key={s.id}
          src={s.src}
          // every picture has alt text; the ones not on show are hidden from screen readers
          alt={s.alt}
          aria-hidden={i !== active}
          fill
          sizes="420px"
          className={`service-shot object-cover ${i === active ? "is-active" : ""}`}
        />
      ))}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
        <span key={current.id} className="service-caption text-base font-semibold leading-snug">
          {current.title}
        </span>
        <span className="shrink-0 font-mono text-xs tracking-wider text-white/60" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>
  );
}
