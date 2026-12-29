import { seoDescription } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, orgRef } from "@/lib/schema";
import ServiceIcon from "@/components/ServiceIcon";
import TechLogo from "@/components/TechLogo";
import { EffortBar, TimelineChart } from "@/components/charts";
import { ProcessFlow } from "@/components/diagrams";
import { Counter, Reveal } from "@/components/motion";
import { DataTable, Faqs, PageHero, SectionHeading } from "@/components/ui";
import { engagementModels, serviceDetails, slugify } from "@/lib/details";
import { industries, serviceMenu, site } from "@/lib/site";

export function generateStaticParams() {
  return serviceMenu.map((s) => ({ slug: s.id }));
}

function find(slug: string) {
  const service = serviceMenu.find((s) => s.id === slug);
  const detail = serviceDetails[slug];
  return service && detail ? { service, detail } : null;
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  return {
    title: found.service.title,
    description: seoDescription([found.service.body, found.detail.tagline, `Free consultation with ${site.name}, Lahore.`, "Fixed price or a dedicated team."]),
    alternates: { canonical: `/services/${found.service.id}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const found = find((await params).slug);
  if (!found) notFound();
  const { service, detail } = found;
  const totalWeeks = Math.max(...detail.timeline.map((p) => p.end));
  const related = industries.filter((i) => detail.industries.includes(i.id));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.body,
    provider: orgRef,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: detail.offerings.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title, description: o.body } })),
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.id}` }])} />
      <JsonLd data={faqSchema} />
      <PageHero
        eyebrow="Service"
        title={service.title}
        intro={detail.tagline}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: `/services/${service.id}`, label: service.title },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary px-6 py-3">Discuss your project</Link>
          <a href="#offerings" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10">What&apos;s included</a>
        </div>
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
          <div>
            <dt className="text-sm text-white/70">Services included</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={detail.offerings.length} /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Typical timeline</dt>
            <dd className="mt-1 whitespace-nowrap text-3xl font-semibold"><Counter value={totalWeeks} suffix=" wks" /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Delivery steps</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={detail.process.length} /></dd>
          </div>
        </dl>
      </PageHero>

      {/* Overview + benefits */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Overview" title={`Why choose us for ${service.title}`} />
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-muted">{detail.intro}</p>
          </Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {detail.benefits.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={i * 100} className="card-lift h-full rounded-2xl border border-border bg-card p-6 shadow-sm">
                <ServiceIcon name="check" className="h-10 w-10 rounded-full bg-orange/15 text-orange" />
                <h3 className="mt-4 font-semibold text-navy">{b.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{b.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* What's included */}
      <section id="offerings" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-24">
        <SectionHeading eyebrow="What's included" title="Our capabilities" intro={service.body} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {detail.offerings.map((o, i) => (
            <li key={o.title} id={slugify(o.title)} className="scroll-mt-28">
              <Reveal delay={(i % 3) * 100} className="card-lift group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue to-orange transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
                                <span className="font-mono text-sm font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold text-navy">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{o.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Process diagram */}
      <section className="hero relative mt-24 overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange">How we deliver</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">From first call to launch</h2>
          </Reveal>
          <div className="mt-14">
            <ProcessFlow steps={detail.process} dark />
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading
          eyebrow="Timeline & effort"
          title="What a typical project looks like"
          intro="Typical estimates to help you plan. Every project is scoped individually, and we share a detailed plan before any work starts."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-3">
            <h3 className="font-semibold text-navy">Typical timeline by phase</h3>
            <p className="mt-1 text-sm text-muted">Weeks from kickoff. Phases overlap so work never stalls.</p>
            <div className="mt-8"><TimelineChart phases={detail.timeline} /></div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-2">
            <h3 className="font-semibold text-navy">Where the effort goes</h3>
            <p className="mt-1 text-sm text-muted">Typical share of total project effort.</p>
            <div className="mt-8"><EffortBar shares={detail.effort} /></div>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Technology" title="Tools and technologies we use" />
        <div className="mt-10">
          <DataTable
            caption={`Technologies for ${service.title}`}
            head={["Area", "Technologies"]}
            rows={detail.tech.map((t) => [
              t.category,
              <span key={t.category} className="flex flex-wrap gap-2">
                {t.items.map((x) => (
                  <span key={x} className="inline-flex items-center gap-2 rounded-full border border-border bg-white py-1 pl-1.5 pr-3 text-xs font-medium text-navy">
                    <TechLogo name={x} size={16} />
                    {x}
                  </span>
                ))}
              </span>,
            ])}
          />
        </div>
      </section>

      {/* Engagement models */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Ways to work together" title="Pick the engagement model that fits" />
        <div className="mt-10">
          <DataTable
            caption="Engagement models compared"
            head={["Model", "Best for", "Billing", "Flexibility", "Your involvement"]}
            rows={engagementModels.map((m) => [m.name, m.bestFor, m.billing, m.flexibility, m.involvement])}
          />
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Industries" title="Where this service makes the biggest difference" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {related.map((ind, i) => (
            <li key={ind.id}>
              <Reveal delay={i * 100} className="h-full">
                <Link href={`/industries/${ind.id}`} className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <ServiceIcon name={ind.icon} />
                  <h3 className="mt-4 font-semibold text-navy">{ind.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{ind.body}</p>
                  <span className="mt-4 text-sm font-semibold text-blue">
                    Explore <span className="inline-block transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pt-24">
        <SectionHeading eyebrow="FAQ" title="Common questions" center />
        <div className="mt-10"><Faqs faqs={detail.faqs} /></div>
      </section>

      <CTA />
    </>
  );
}
