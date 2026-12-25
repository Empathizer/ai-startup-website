import Link from "next/link";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import IndustriesDial from "@/components/IndustriesDial";
import ServiceIcon from "@/components/ServiceIcon";
import Work from "@/components/Work";
import { AgileFlow } from "@/components/diagrams";
import { Counter, Reveal } from "@/components/motion";
import { DataTable, Faqs, SectionHeading, TechMarquee } from "@/components/ui";
import { engagementModels, technologies } from "@/lib/details";
import { agile, faqs, industries, serviceMenu, site } from "@/lib/site";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const subServiceCount = serviceMenu.reduce((n, s) => n + Math.max(1, s.items.length), 0);

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="hero relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <span className="blob -left-32 top-0 h-96 w-96 bg-blue" aria-hidden="true" />
        <span className="blob -right-24 top-32 h-80 w-80 bg-orange/60 [animation-delay:-5s]" aria-hidden="true" />
        <span className="blob bottom-0 left-1/3 h-72 w-72 bg-blue/70 [animation-delay:-10s]" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-40 text-center sm:pt-48">
          <Reveal>
            <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-wider text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-orange" aria-hidden="true" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
              </span>
              Software house · AI · Cloud
            </p>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-7xl">
              We build <span className="text-gradient">software that works</span> for your business
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">{site.description}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary px-6 py-3">
                Start your project
              </Link>
              <Link href="/services" className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Explore services
              </Link>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 sm:grid-cols-4">
              {[
                { label: "Service lines", value: serviceMenu.length, suffix: "" },
                { label: "Specialist services", value: subServiceCount, suffix: "" },
                { label: "Industries served", value: industries.length, suffix: "" },
                { label: "Source code ownership", value: 100, suffix: "%" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-navy/60 px-6 py-6 backdrop-blur">
                  <dt className="mt-1 text-sm text-white/70">{s.label}</dt>
                  <dd className="text-3xl font-semibold sm:text-4xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Technologies strip */}
      <section className="border-b border-border bg-white py-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">Technologies we build with</p>
        <TechMarquee items={technologies} />
      </section>

      {/* Services: sticky heading on the left, services scroll on the right (desktop only, >768px) */}
      <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-6xl px-6 pt-24">
        <div className="grid min-[769px]:grid-cols-2">
          {/* Grid items stretch by default, so this column is as tall as the services list
              and the sticky block inside it can travel the whole way. */}
          <div className="min-[769px]:border-r min-[769px]:border-border min-[769px]:pr-12 lg:pr-16">
            {/* top-28 (112px) clears the sticky header (~65px) */}
            <div className="max-w-[420px] min-[769px]:sticky min-[769px]:top-28">
              <h2 id="services-heading" className="heading-shimmer text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Our services
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Bespoke software, applications, ecommerce, AI and AI agents, from the first idea to software your team and customers use every day.
              </p>
              <Link href="/services" className="btn-secondary mt-8 px-6 py-3">
                View all services
              </Link>
            </div>
          </div>

          {/* Stacking cards on every screen size. Each card sticks under the header, a little lower than
              the one before, and the next card slides up over it; after the last card the whole stack
              scrolls away. On desktop the heading on the left stays pinned while the cards stack. */}
          <ul className="mt-12 min-[769px]:mt-0 min-[769px]:pl-12 lg:pl-16">
            {serviceMenu.map((s, i) => (
              <li
                key={s.id}
                style={{ "--i": i } as React.CSSProperties}
                className="sticky top-[calc(5.75rem+var(--i)*0.75rem)] mb-6 rounded-2xl border border-border bg-card p-6 shadow-[0_-10px_30px_-12px_rgba(15,23,42,0.25)] min-[769px]:top-[calc(7rem+var(--i)*1rem)] min-[769px]:mb-10 min-[769px]:p-10 min-[769px]:last:mb-0"
              >
                <Reveal>
                  <div className="flex items-center gap-4">
                    <ServiceIcon name={s.icon} />
                    <h3 className="text-2xl font-semibold tracking-tight text-navy">{s.title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                  <div className="mt-6 flex justify-end">
                    <Link
                      href={s.href}
                      className="explore-link rounded-sm pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                    >
                      Explore more<span className="sr-only"> about {s.title}</span>{" "}
                      <span className="explore-arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries: pinned scroll section with a rotating dial */}
      <div className="mt-24">
        <IndustriesDial />
      </div>

      {/* Process diagram */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="How we work" title="Agile delivery, in two-week sprints" intro="You see working software every two weeks and can change priorities as you learn, instead of waiting months for one big reveal." center />
        <div className="mt-14">
          <AgileFlow agile={agile} />
        </div>
      </section>

      {/* Projects & products */}
      <section id="work" className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading
          eyebrow="Our work"
          title="Projects & products"
          intro="A look at what we have built for clients, and the products we run ourselves."
        />
        <div className="mt-10">
          <Work />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading eyebrow="Ways to work together" title="Engagement models" />
        <div className="mt-10">
          <DataTable
            caption="Engagement models compared"
            head={["Model", "Best for", "Billing", "Flexibility", "Your involvement"]}
            rows={engagementModels.map((m) => [m.name, m.bestFor, m.billing, m.flexibility, m.involvement])}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pt-24">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" center />
        <div className="mt-10">
          <Faqs faqs={faqs} />
        </div>
      </section>

      <CTA />
    </>
  );
}
