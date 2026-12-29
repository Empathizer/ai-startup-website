import ServiceImages from "@/components/ServiceImages";
import Link from "next/link";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import Testimonials from "@/components/Testimonials";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import IndustriesDial from "@/components/IndustriesDial";
import PostCard from "@/components/PostCard";
import ServiceIcon from "@/components/ServiceIcon";
import Work from "@/components/Work";
import { AgileFlow } from "@/components/diagrams";
import { Counter, Reveal } from "@/components/motion";
import { SectionHeading, TechMarquee } from "@/components/ui";
import { getPosts } from "@/lib/blog";
import { serviceDetails, technologies } from "@/lib/details";
import { agile, featuredOrder, industries, products, projects, serviceMenu, site } from "@/lib/site";
import { workDetails } from "@/lib/work";

// The newest strong projects, listed in the hero (only ones with a detail page).
const shipped = featuredOrder
  .map((id) => [...projects, ...products].find((w) => w.id === id))
  .filter((w): w is NonNullable<typeof w> => Boolean(w && workDetails[w.id]))
  .slice(0, 5);

const subServiceCount = serviceMenu.reduce((n, s) => n + Math.max(1, s.items.length), 0);

// Descriptions of the pictures shown beside the service cards (public/services/<id>.jpg).
const serviceShotAlt: Record<string, string> = {
  "bespoke-software": "A monitor showing a project dashboard with clients, status and budgets",
  "application-development": "A website shown on a laptop, a tablet and a phone",
  cybersecurity: "A steel padlock and a hardware security key beside a laptop",
  "innovation-lab": "A circuit board prototype wired on a breadboard",
  "ai-services": "A phone showing a chat with an AI assistant analysing sales",
  "ecommerce-design": "An online store on a tablet next to a shopping bag",
  "cloud-devops": "A server rack with blue and orange network cables",
  "outsourcing-teams": "A team working together on laptops around a table",
  "support-maintenance": "A support headset beside a laptop showing passed checks",
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      {/* Hero: plain navy, headline on the left, real recent projects on the right */}
      <section className="hero relative overflow-hidden" style={{ background: "var(--navy)" }}>
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-16 pt-36 sm:pt-44 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div className="hero-in">
            <p className="text-sm font-semibold text-orange">{site.name} · Software house</p>
            <h1 className="mt-5 text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              We build software that{" "}
              <span className="relative inline-block whitespace-nowrap">
                works
                {/* hand-drawn underline that draws itself in */}
                <svg className="hero-underline absolute -bottom-2 left-0 h-3 w-full text-orange" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 C 50 2, 120 2, 198 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>{" "}
              for your business.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
              Custom software, web and mobile apps, ecommerce stores and AI, designed, built and looked after by one team. You own all the code.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary px-6 py-3">
                Start your project
              </Link>
              <Link href="/services" className="rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-white/60">
                Explore services
              </Link>
            </div>
          </div>

          <div className="hero-in [animation-delay:150ms]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <p className="text-sm font-semibold text-white">Recently shipped</p>
                <Link href="/#work" className="text-sm text-white/60 transition hover:text-white">
                  All work →
                </Link>
              </div>
              <ul>
                {shipped.map((w, i) => (
                  <li key={w.id} className="hero-row border-b border-white/10 last:border-b-0" style={{ animationDelay: `${300 + i * 90}ms` }}>
                    <Link href={`/work/${w.id}`} className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04]">
                      <span>
                        <span className="block font-semibold text-white">{w.title}</span>
                        <span className="block text-sm text-white/55">{w.category}</span>
                      </span>
                      <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-orange" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 sm:grid-cols-4">
            {[
              { label: "Service lines", value: serviceMenu.length, suffix: "" },
              { label: "Specialist services", value: subServiceCount, suffix: "" },
              { label: "Industries served", value: industries.length, suffix: "" },
              { label: "Of the code is yours", value: 100, suffix: "%" },
            ].map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse py-7 ${i % 2 ? "border-l border-white/10 pl-6" : ""} ${i > 0 ? "sm:border-l sm:border-white/10 sm:pl-8" : ""}`}>
                <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
                <dd className="text-3xl font-bold sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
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
              <ServiceImages
                slides={serviceMenu.map((s) => ({ id: s.id, title: s.title, src: `/services/${s.id}.jpg`, alt: serviceShotAlt[s.id] ? `${s.title}: ${serviceShotAlt[s.id]}` : s.title }))}
              />
            </div>
          </div>

          {/* Stacking cards on every screen size. Each card sticks under the header, a little lower than
              the one before, and the next card slides up over it; after the last card the whole stack
              scrolls away. On desktop the heading on the left stays pinned while the cards stack. */}
          <ul className="mt-12 min-w-0 min-[769px]:mt-0 min-[769px]:pl-12 lg:pl-16">
            {serviceMenu.map((s, i) => (
              <li
                key={s.id}
                data-service-card
                style={{ "--i": i } as React.CSSProperties}
                className="group sticky top-[calc(5.75rem+var(--i)*0.75rem)] mb-6 min-[769px]:top-[calc(7rem+var(--i)*1rem)] min-[769px]:mb-10 min-[769px]:last:mb-0"
              >
                {/* compact card, same height for every service on desktop */}
                <div className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_-12px_32px_-14px_rgba(15,23,42,0.28)] transition-colors duration-300 hover:border-blue/40 min-h-[345px] max-[359px]:min-h-[380px] min-[769px]:min-h-[310px] min-[769px]:p-8">
                  {/* accent line that fills on hover */}
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] bg-gradient-to-r from-blue to-orange transition-transform duration-500 group-hover:scale-x-100" />
                  <Reveal className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <ServiceIcon
                        name={s.icon}
                        size={22}
                        className="h-11 w-11 shrink-0 rounded-xl bg-blue/10 text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white"
                      />
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-navy transition duration-300 group-hover:rotate-45 group-hover:border-orange group-hover:bg-orange group-hover:text-white"
                      >
                        ↗
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy min-[769px]:text-2xl">
                      <Link href={s.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue">
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                    {(() => {
                      // sub-services from the menu, or the service's offerings when the menu lists none
                      const tags = s.items.length ? s.items.map((x) => x.label) : (serviceDetails[s.id]?.offerings ?? []).map((o) => o.title);
                      if (!tags.length) return null;
                      return (
                        <ul className="mt-auto flex flex-wrap items-center gap-2 pt-4" aria-label={`${s.title} includes`}>
                          {tags.slice(0, 2).map((t) => (
                            <li key={t} className="rounded-full bg-blue/[0.07] px-3 py-1 text-xs font-medium text-navy/80">
                              {t}
                            </li>
                          ))}
                          {tags.length > 2 && <li className="shrink-0 whitespace-nowrap text-xs font-medium text-muted">+{tags.length - 2} more</li>}
                        </ul>
                      );
                    })()}
                  </Reveal>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries: pinned scroll section with a rotating dial */}
      <div className="mt-24">
        <IndustriesDial />
      </div>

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

      {/* hidden until src/content/testimonials.ts has real entries */}
      <Testimonials />

      <LatestPosts />

      <CTA />
    </>
  );
}

/** The 3 newest blog posts; hidden when there are none. */
function LatestPosts() {
  const posts = getPosts(3);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="blog-heading" className="mx-auto max-w-6xl px-6 pt-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 id="blog-heading" className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Featured insights
          </h2>
        </div>
        <Link href="/blog" className="btn-secondary px-6 py-3">
          All articles
        </Link>
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 90} className="h-full">
              <PostCard post={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
