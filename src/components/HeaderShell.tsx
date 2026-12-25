"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/**
 * The <header> element. It floats over the page and is see-through (white text) while the page is scrolled
 * to the top of a dark banner; once you scroll, or on pages that start light (like the 404), it turns white.
 * Hovering it or opening a menu also turns it white, so dropdowns never sit under a see-through bar.
 */
export default function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [clear, setClear] = useState(false);

  useEffect(() => {
    // Does this page open with a dark banner (a `.hero` section first inside <main>)?
    const darkTop = !!document.querySelector("main > section:first-of-type.hero");
    let frame = 0;
    const update = () => {
      frame = 0;
      setClear(darkTop && window.scrollY < 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <header className={`site-header fixed inset-x-0 top-0 z-50 ${clear ? "is-clear" : ""}`}>{children}</header>;
}
