import { seoTitle, seoDescription } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import ServiceIcon from "@/components/ServiceIcon";
import { RangeChart } from "@/components/charts";
import { HubDiagram } from "@/components/diagrams";
import { Counter, Reveal } from "@/components/motion";
import { DataTable, Faqs, PageHero, SectionHeading } from "@/components/ui";
import { industryDetails } from "@/lib/details";
import { industries, serviceMenu, site } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.id }));
}

function find(slug: string) {
  const industry = industries.find((i) => i.id === slug);
  const detail = industryDetails[slug];
  return industry && detail ? { industry, detail } : null;
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  return {
    title: seoTitle(`${found.industry.title} Software Development`),
    description: seoDescription([found.detail.tagline, found.industry.body, `AI, custom software and apps by ${site.name}, Lahore.`]),
    alternates: { canonical: `/industries/${found.industry.id}` },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const found = find((await params).slug);
  if (!found) notFound();
  const { industry, detail } = found;
  const services = serviceMenu.filter((s) => detail.services.includes(s.id));
  const fastest = Math.min(...detail.useCases.map((u) => u.weeks[0]));

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: industry.title, path: `/industries/${industry.id}` }])} />
      <PageHero
        eyebrow="Industry"
        title={industry.title}
        intro={detail.tagline}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { href: `/industries/${industry.id}`, label: industry.title },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary px-6 py-3">Talk to an expert</Link>
          <a href="#solutions" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10">See solutions</a>
        </div>
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
          <div>
            <dt className="text-sm text-white/70">Ready-to-build solutions</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={detail.useCases.length} /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Launch from</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={fastest} suffix=" wks" /></dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Standards covered</dt>
            <dd className="mt-1 text-3xl font-semibold"><Counter value={detail.standards.length} /></dd>
          </div>
        </dl>
      </PageHero>

      {/* Intro + challenges table */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Challenges we solve" title={`What holds ${industry.title.toLowerCase()} teams back, and how we fix it`} intro={detail.intro} />
        <div className="mt-10">
          <DataTable
            caption="Challenges and our solutions"
            head={["The challenge", "How we solve it"]}
            rows={detail.challenges.map((c) => [
              c.challenge,
              <span key={c.challenge} className="flex items-start gap-2">
                <ServiceIcon name="check" className="mt-0.5 h-5 w-5 text-orange [&_svg]:h-5 [&_svg]:w-5" />
                {c.solution}
              </span>,
            ])}
          />
        </div>
      </section>

      {/* Architecture diagram */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="How it fits together" title="One connected platform" intro="We connect the systems you already have to one platform, then give each group of users the tools they need." />
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <HubDiagram {...detail.flow} />
        </div>
      </section>

      {/* Use cases + chart */}
      <section id="solutions" className="mx-auto max-w-6xl scroll-mt-24 px-6 pt-24">
        <SectionHeading eyebrow="Solutions" title={`What we build for ${industry.title.toLowerCase()}`} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <ul className="grid gap-4">
            {detail.useCases.map((u, i) => (
              <li key={u.title}>
                <Reveal delay={i * 80} className="card-lift flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <span className="font-mono text-sm font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-semibold text-navy">{u.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{u.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h3 className="font-semibold text-navy">Typical time to launch</h3>
            <p className="mt-1 text-sm text-muted">Range in weeks, depending on features and integrations.</p>
            <div className="mt-8"><RangeChart items={detail.useCases} /></div>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Compliance & standards" title="Built to the standards your industry expects" />
        <div className="mt-10">
          <DataTable caption="Standards and regulations" head={["Standard", "What it covers"]} rows={detail.standards.map((s) => [s.name, s.what])} />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Services" title="Services we bring to this industry" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={i * 100} className="h-full">
                <Link href={`/services/${s.id}`} className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <ServiceIcon name={s.icon} />
                  <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  <span className="mt-4 text-sm font-semibold text-blue">
                    Learn more <span className="inline-block transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-24">
        <SectionHeading eyebrow="FAQ" title="Common questions" center />
        <div className="mt-10"><Faqs faqs={detail.faqs} /></div>
      </section>

      <CTA />
    </>
  );
}
