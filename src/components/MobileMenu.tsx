"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { industries, nav, serviceMenu, site } from "@/lib/site";

type Section = "services" | "industries" | null;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 text-navy/60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="currentColor" aria-hidden="true">
      <path d="M5.2 7.7a.75.75 0 0 1 1.06.02L10 11.6l3.74-3.88a.75.75 0 1 1 1.08 1.04l-4.28 4.44a.75.75 0 0 1-1.08 0L5.18 8.76a.75.75 0 0 1 .02-1.06Z" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-orange" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10m-4-4 4 4-4 4" />
    </svg>
  );
}

/**
 * Phones and small tablets: a menu button that opens a full-screen menu below the header.
 * Services and Industries fold open one at a time; the menu closes on any link, on Escape,
 * and after navigating, and the page behind it doesn't scroll while it's open.
 */
export default function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<Section>(null);

  // close after navigating to another page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const toggle = (s: Exclude<Section, null>) => setSection((cur) => (cur === s ? null : s));
  const row = "flex w-full items-center justify-between py-4 text-lg font-semibold text-navy";
  const pages = nav.filter((n) => n.href !== "/" && n.href !== "/services" && n.href !== "/industries");

  return (
    <div className="sm:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setSection(null);
        }}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Menu"}
        className="hdr-ink hdr-line ml-2 grid h-10 w-10 place-items-center rounded-lg border border-border text-navy"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          data-menu-open
          className="mobile-menu absolute inset-x-0 top-full flex h-[calc(100dvh-100%)] flex-col overflow-y-auto overscroll-contain border-t border-border bg-white"
        >
          <ul className="divide-y divide-border px-6">
            {(
              [
                { id: "services", label: "Services", href: "/services", items: serviceMenu.map((s) => ({ href: s.href, label: s.title })) },
                { id: "industries", label: "Industries", href: "/industries", items: industries.map((i) => ({ href: `/industries/${i.id}`, label: i.title })) },
              ] as const
            ).map((g) => {
              const isOpen = section === g.id;
              return (
                <li key={g.id}>
                  <button type="button" className={row} aria-expanded={isOpen} aria-controls={`mm-${g.id}`} onClick={() => toggle(g.id)}>
                    {g.label}
                    <Chevron open={isOpen} />
                  </button>
                  {isOpen && (
                    <ul id={`mm-${g.id}`} className="mb-4 grid gap-0.5 border-l-2 border-orange/70 pl-4">
                      <li>
                        <Link href={g.href} onClick={close} className="flex items-center gap-2 py-2 text-sm font-semibold uppercase tracking-wide text-blue">
                          All {g.label.toLowerCase()} <ArrowRight />
                        </Link>
                      </li>
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link href={it.href} onClick={close} className="block py-2 text-[0.95rem] text-navy/80">
                            {it.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} onClick={close} className={row}>
                  {p.label}
                  <ArrowRight />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-border bg-light px-6 pb-8 pt-6">
            <Link href="/contact" onClick={close} className="btn-primary block py-3.5 text-center">
              Get started
            </Link>
            <div className="mt-5 grid gap-1.5 text-sm text-muted">
              <a href={`mailto:${site.email}`} className="font-medium text-navy">{site.email}</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
