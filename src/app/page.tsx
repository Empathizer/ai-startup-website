import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";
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
import { Reveal } from "@/components/motion";
import { SectionHeading, TechMarquee } from "@/components/ui";
import { getPosts } from "@/lib/blog";
import { serviceDetails, technologies } from "@/lib/details";
import { agile, serviceMenu } from "@/lib/site";

// Home hero slides. The first uses the ring artwork; the rest use photos of people at work in /public/hero
// (free Unsplash photos; sources in public/hero/CREDITS.md).
const heroSlides: HeroSlide[] = [
  {
    id: "intro",
    label: "Software house · Lahore",
    title: "AI & Custom Software Engineering Partner",
    points: ["AI Agents", "Bespoke Software", "Web & Mobile Apps", "Ecommerce"],
    cta: { href: "/contact", label: "Let's connect", solid: true },
  },
  {
    id: "ai-services",
    label: "AI services",
    title: "AI Agents & Automation That Work for Your Team",
    text: "AI agents, chatbots and LLM-powered features, from first strategy to working systems connected to your data.",
    image: "/hero/ai-services.jpg",
    cta: { href: "/services/ai-services", label: "Learn more" },
  },
  {
    id: "bespoke-software",
    label: "Bespoke software",
    title: "SaaS, ERP & CRM Built Around Your Business",
    text: "Custom software designed around your exact processes, built and looked after by one team. You own all the code.",
    image: "/hero/bespoke-software.jpg",
    cta: { href: "/services/bespoke-software", label: "Learn more" },
  },
  {
    id: "application-development",
    label: "Application development",
    title: "Web, Mobile & Cloud Apps People Enjoy Using",
    text: "Fast, secure apps with the integrations your business needs, for the web, iOS and Android.",
    image: "/hero/application-development-2.jpg",
    cta: { href: "/services/application-development", label: "Learn more" },
  },
  {
    id: "ecommerce-design",
    label: "Ecommerce & design",
    title: "Shopify & WordPress Stores That Sell",
    text: "Online stores, digital strategy and UI/UX design that turn visitors into loyal customers.",
    image: "/hero/ecommerce-design-4.jpg",
    cta: { href: "/services/ecommerce-design", label: "Learn more" },
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    title: "Cloud & DevOps for Faster, Safer Releases",
    text: "Cloud migration, CI/CD pipelines, managed hosting and infrastructure setup, with less downtime.",
    image: "/hero/cloud-devops.jpg",
    cta: { href: "/services/cloud-devops", label: "Learn more" },
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    title: "Security That Keeps Your Software & Data Safe",
    text: "Security reviews, penetration testing, secure cloud setup and monitoring.",
    image: "/hero/cybersecurity-3.jpg",
    cta: { href: "/services/cybersecurity", label: "Learn more" },
  },
  // Platforms we build on. We are not official partners, so no "partner" wording or logos.
  {
    id: "microsoft",
    label: "Microsoft",
    title: "Apps & Cloud on Microsoft Azure and 365",
    text: "Azure hosting, .NET apps, Microsoft 365 and Teams integrations, and Power BI reports.",
    image: "/hero/microsoft.jpg",
    cta: { href: "/services/cloud-devops", label: "Learn more" },
  },
  {
    id: "aws",
    label: "AWS",
    title: "Build, Move & Scale on Amazon Web Services",
    text: "AWS setup, cloud migration, serverless apps and cost-aware infrastructure.",
    image: "/hero/aws.jpg",
    cta: { href: "/services/cloud-devops", label: "Learn more" },
  },
  {
    id: "salesforce",
    label: "Salesforce",
    title: "Salesforce Setup & Custom CRM Work",
    text: "Salesforce configuration, custom objects and flows, and links to your other systems.",
    image: "/hero/salesforce.jpg",
    cta: { href: "/services/bespoke-software", label: "Learn more" },
  },
  {
    id: "oracle",
    label: "Oracle",
    title: "Oracle Databases, ERP & Integrations",
    text: "Oracle database work, ERP integrations, data migration and reporting.",
    image: "/hero/oracle.jpg",
    cta: { href: "/services/bespoke-software", label: "Learn more" },
  },
];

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
      {/* Hero slider in the style of 10Pearls / Systems Ltd; AI comes first */}
      <HeroSlider slides={heroSlides} />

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
                AI agents and automation, bespoke software, applications and ecommerce, from the first idea to software your team and customers use every day.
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
