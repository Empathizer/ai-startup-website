import { WhatsAppIcon } from "@/components/WhatsAppButton";
import Link from "next/link";
import Logo from "@/components/Logo";
import { cacheLife } from "next/cache";
import { industries, nav, serviceMenu, site, whatsappLink } from "@/lib/site";

export default async function Footer() {
  "use cache";
  cacheLife("days");

  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <footer className="mt-24 bg-navy text-white">
      {/* two columns on phones too, so the link lists sit side by side; long words (the email) may break */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 [overflow-wrap:anywhere] lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-14 w-auto text-white" title={site.name} />
          <p className="mt-2 text-sm text-white/80">{site.tagline}</p>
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
          <a href={`mailto:${site.email}`} className="hover:text-white">
            {site.email}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 hover:text-white">
            <WhatsAppIcon size={16} className="text-[#25D366]" />
            {site.whatsapp.display}
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </a>
          <p className="mt-2">{site.location}</p>
          {socials.length > 0 && (
            <div className="mt-2 flex gap-3">
              {socials.map(([name, url]) => (
                <a key={name} href={url} rel="noopener" target="_blank" className="capitalize hover:text-white">
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="border-t border-white/10 pb-24 pt-6 sm:py-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
