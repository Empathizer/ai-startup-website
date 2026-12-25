"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Calls `onVisible` once, the first time the element scrolls into view.
function useInView<T extends HTMLElement>(onVisible: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          onVisible();
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/**
 * Fades and slides its content up when it scrolls into view. Also adds `is-visible`,
 * which starts child animations such as `.grow-x` bars (see globals.css).
 * `delay` (ms) staggers items in a list.
 */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useInView<HTMLDivElement>(() => setVisible(true));
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** A number that counts up from 0 when it scrolls into view (shows the final value without JS). */
export function Counter({ value, suffix = "", duration = 1400 }: { value: number; suffix?: string; duration?: number }) {
  const [shown, setShown] = useState(value);
  const started = useRef(false);
  const ref = useInView<HTMLSpanElement>(() => {
    if (started.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    started.current = true;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString()}
      {suffix}
    </span>
  );
}
