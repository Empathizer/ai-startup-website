import { siFacebook, siGithub, siInstagram, siTiktok, siX, siYoutube } from "simple-icons";
import Link from "next/link";
import Logo from "@/components/Logo";
import { cacheLife } from "next/cache";
import { industries, nav, serviceMenu, site, whatsappLink } from "@/lib/site";

// LinkedIn isn't in simple-icons, so its glyph is inlined here.
const socialIcons: Record<string, string> = {
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  facebook: siFacebook.path,
  instagram: siInstagram.path,
  x: siX.path,
  youtube: siYoutube.path,
  tiktok: siTiktok.path,
  github: siGithub.path,
};
const socialNames: Record<string, string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  youtube: "YouTube",
  tiktok: "TikTok",
  github: "GitHub",
};

export default async function Footer() {
  "use cache";
  cacheLife("days");

  const socials = Object.entries(site.socials);
  return (
    <footer className="mt-24 bg-navy text-white">
      {/* two columns on phones too, so the link lists sit side by side; long words (the email) may break */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 [overflow-wrap:anywhere] lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-14 w-auto text-white" title={site.name} />
          <p className="mt-2 text-sm text-white/80">{site.tagline}</p>
          {/* every platform shows; one without a link yet is a dimmed icon, not a dead link */}
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map(([name, url]) => {
              const icon = (
                <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden="true">
                  <path d={socialIcons[name]} />
                </svg>
              );
              return url ? (
                <a
                  key={name}
                  href={url}
                  rel="noopener"
                  target="_blank"
                  className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-blue focus-visible:bg-blue"
                >
                  {icon}
                  <span className="sr-only">{socialNames[name] ?? name} (opens in a new tab)</span>
                </a>
              ) : (
                <span
                  key={name}
                  title={`${socialNames[name] ?? name}: coming soon`}
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-white/5 text-white/40"
                >
                  {icon}
                </span>
              );
            })}
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm text-white/80">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white">Company</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Services" className="flex flex-col gap-2 text-sm text-white/80">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white">Services</p>
          {serviceMenu.map((s) => (
            <Link key={s.id} href={s.href} className="hover:text-white">
              {s.title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Industries" className="flex flex-col gap-2 text-sm text-white/80">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-white">Industries</p>
          {industries.map((ind) => (
            <Link key={ind.id} href={`/industries/${ind.id}`} className="hover:text-white">
              {ind.title}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-white/80">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Contact</p>
          {/* same order and format as the contact page: address, phone, WhatsApp, email */}
          <address className="flex flex-col gap-2 not-italic">
            <span>
              {site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.country}
            </span>
            <a href={`tel:${site.phone.tel}`} className="hover:text-white">
              <span className="sr-only">Phone: </span>
              {site.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="hover:text-white">
              WhatsApp {site.phone.display}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </address>
        </div>
      </div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
