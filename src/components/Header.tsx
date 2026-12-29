import Link from "next/link";
import type { ReactNode } from "react";
import HeaderShell from "@/components/HeaderShell";
import Logo from "@/components/Logo";
import { industries, nav, serviceMenu, site } from "@/lib/site";

const linkClass = "hdr-ink rounded-md px-3 py-2 font-medium text-navy transition hover:text-blue";

// Small orange arrow that slides in next to a dropdown link on hover/focus.
function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 -translate-x-1 text-orange opacity-0 transition group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10m-4-4 4 4-4 4" />
    </svg>
  );
}

// The card on the left of each dropdown. The picture is a navy panel with a line icon;
// to use a photo instead, put it in /public and swap the first <div> for next/image's <Image>.
function Feature({ href, title, icon }: { href: string; title: string; icon: string }) {
  return (
    <Link href={href} className="group/feature block">
      <div className="hero relative grid h-44 place-items-center overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px]" aria-hidden="true" />
        <svg viewBox="0 0 24 24" className="relative h-16 w-16 text-white/90 transition duration-300 group-hover/feature:scale-110" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={icon} />
        </svg>
      </div>
      <p className="mt-5 text-xl font-semibold leading-snug text-navy">{title}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy">
        Learn more
        <svg viewBox="0 0 16 16" className="h-4 w-4 text-orange transition group-hover/feature:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </span>
    </Link>
  );
}

// A nav item whose full-width panel opens on hover or keyboard focus. The -my-4 py-4 stretches
// the hover area to the header's bottom edge, so moving the mouse down to the panel doesn't close it.
function Dropdown({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <div className="group -my-4 hidden py-4 sm:block">
      <Link href={href} className={`${linkClass} inline-flex items-center gap-1`}>
        {label}
        <svg viewBox="0 0 20 20" className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" fill="currentColor" aria-hidden="true">
          <path d="M5.2 7.7a.75.75 0 0 1 1.06.02L10 11.6l3.74-3.88a.75.75 0 1 1 1.08 1.04l-4.28 4.44a.75.75 0 0 1-1.08 0L5.18 8.76a.75.75 0 0 1 .02-1.06Z" />
        </svg>
      </Link>
      {/* Positioned against the fixed <header>, so it spans the whole screen width */}
      <div className="invisible absolute inset-x-0 top-full translate-y-1 border-b border-border bg-white opacity-0 shadow-xl transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-12 lg:grid-cols-[17rem_1fr]">{children}</div>
      </div>
    </div>
  );
}

const servicesPanel = (
  <>
    <Feature href="/services" title="AI, software and apps built around your business" icon="m8 8-4 4 4 4m8-8 4 4-4 4m-6 3 4-14" />
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
      {([1, 2, 3] as const).map((col) => serviceMenu.filter((g) => g.column === col)).map((column, i) => (
        <div key={i} className="flex flex-col gap-7">
          {column.map((group) => (
            <div key={group.id}>
              <Link href={group.href} className="group/link inline-flex items-center gap-2 text-base font-semibold text-navy transition hover:text-blue">
                {group.title}
                <Arrow />
              </Link>
              {group.items.length > 0 && (
                <ul className="mt-3 space-y-2.5">
                  {group.items.map((sub) => (
                    <li key={sub.label}>
                      <Link href={sub.href} className="group/link inline-flex items-center gap-2 text-navy/75 transition hover:text-blue">
                        {sub.label}
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  </>
);

const industriesPanel = (
  <>
    <Feature
      href="/industries"
      title="Software shaped by how your industry really works"
      icon="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16m0-12h5a1 1 0 0 1 1 1v11M3 21h18M8 8h2m-2 4h2m-2 4h2m7-3h.01M17 17h.01"
    />
    <ul className="grid content-start gap-x-16 gap-y-8 md:grid-cols-2">
      {industries.map((ind) => (
        <li key={ind.id}>
          <Link href={`/industries/${ind.id}`} className="group/link inline-flex items-center gap-2 text-xl font-medium text-navy transition hover:text-blue">
            {ind.title}
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  </>
);

// Nav items that open a dropdown, keyed by their href in `nav` (src/lib/site.ts).
const menus: Record<string, ReactNode> = {
  "/services": servicesPanel,
  "/industries": industriesPanel,
};

// Phones and small tablets: a menu button that opens every link, grouped like the desktop dropdowns.
function MobileMenu() {
  const group = "text-xs font-semibold uppercase tracking-wider text-muted";
  return (
    <details className="group/menu sm:hidden">
      <summary className="hdr-ink hdr-line ml-2 grid h-10 w-10 cursor-pointer list-none place-items-center rounded-lg border border-border text-navy" aria-label="Menu">
        <svg viewBox="0 0 24 24" className="h-5 w-5 group-open/menu:hidden" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg viewBox="0 0 24 24" className="hidden h-5 w-5 group-open/menu:block" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </summary>
      <div className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-border bg-white px-6 py-6 shadow-xl">
        <p className={group}>Services</p>
        <ul className="mt-3 grid gap-2">
          {serviceMenu.map((s) => (
            <li key={s.id}>
              <Link href={s.href} className="block py-1 font-medium text-navy">{s.title}</Link>
            </li>
          ))}
        </ul>
        <p className={`${group} mt-6`}>Industries</p>
        <ul className="mt-3 grid gap-2">
          {industries.map((ind) => (
            <li key={ind.id}>
              <Link href={`/industries/${ind.id}`} className="block py-1 font-medium text-navy">{ind.title}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-6 border-t border-border pt-5 font-medium text-navy">
          {nav
            .filter((n) => !(n.href in menus) && n.href !== "/")
            .map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
        </div>
        <Link href="/contact" className="btn-primary mt-6 block py-3 text-center">
          Get started
        </Link>
      </div>
    </details>
  );
}

export default function Header() {
  return (
    <HeaderShell>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* a plain link, so clicking the logo always reloads the home page (even when already on it) */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="hdr-ink flex shrink-0 items-center text-navy">
          <Logo className="h-12 w-auto sm:h-14" title={site.name} />
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm">
          {nav.slice(1).map((item) =>
            item.href in menus ? (
              <Dropdown key={item.href} href={item.href} label={item.label}>
                {menus[item.href]}
              </Dropdown>
            ) : (
              <Link key={item.href} href={item.href} className={`${linkClass} hidden sm:block`}>
                {item.label}
              </Link>
            ),
          )}
          <Link href="/contact" className="btn-primary ml-2 hidden px-4 py-2 whitespace-nowrap sm:inline-block">
            Get started
          </Link>
          <MobileMenu />
        </nav>
      </div>
    </HeaderShell>
  );
}
