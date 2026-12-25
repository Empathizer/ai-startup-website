import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import { AgileFlow } from "@/components/diagrams";
import { Counter, Reveal } from "@/components/motion";
import { DataTable, PageHero, SectionHeading, TechMarquee } from "@/components/ui";
import { engagementModels, technologies } from "@/lib/details";
import { agile, serviceMenu, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Software Development Services",
  description: `Bespoke software, application development, AI services, ecommerce and design, cloud and DevOps, cybersecurity, outsourcing teams, and support and maintenance by ${site.name}.`,
  alternates: { canonical: "/services" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: serviceMenu.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/services/${s.id}`,
    item: { "@type": "Service", name: s.title, description: s.body, provider: { "@type": "Organization", name: site.name } },
  })),
};

const subServiceCount = serviceMenu.reduce((n, s) => n + Math.max(1, s.items.length), 0);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything you need to <span className="text-gradient">build, launch and grow</span>
          </>
        }
        intro="Every engagement starts with one question: what will this change for your business? Explore what we do, then let's talk about what you need."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
      >
        <dl className="grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
          <div>
            <dt className="text-sm text-white/70">Service lines</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={serviceMenu.length} /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Specialist services</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={subServiceCount} /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Engagement models</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={engagementModels.length} /></dd>
          </div>
        </dl>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceMenu.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-24">
              <Reveal delay={(i % 3) * 100} className="h-full">
                <Link href={`/services/${s.id}`} className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue to-orange transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
                                    <ServiceIcon name={s.icon} className="h-12 w-12 rounded-xl bg-blue/10 text-blue transition group-hover:bg-blue group-hover:text-white" />
                  <h2 className="mt-5 text-xl font-semibold text-navy">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                  {s.items.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <li key={item.label} className="rounded-full bg-light px-3 py-1 text-xs font-medium text-navy ring-1 ring-border">
                          {item.label}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-auto pt-6 text-sm font-semibold uppercase tracking-wider text-navy">
                    Learn more <span className="inline-block text-orange transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Our process" title="Agile delivery, in two-week sprints" intro="You see working software every two weeks and can change priorities as you learn, instead of waiting months for one big reveal." />
        <div className="mt-14">
          <AgileFlow agile={agile} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Ways to work together" title="Engagement models compared" />
        <div className="mt-10">
          <DataTable
            caption="Engagement models compared"
            head={["Model", "Best for", "Billing", "Flexibility", "Your involvement"]}
            rows={engagementModels.map((m) => [m.name, m.bestFor, m.billing, m.flexibility, m.involvement])}
          />
        </div>
      </section>

      <section className="pt-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Technology" title="Technologies we work with" center />
        </div>
        <div className="mt-10">
          <TechMarquee items={technologies} />
        </div>
      </section>

      <CTA />
    </>
  );
}
