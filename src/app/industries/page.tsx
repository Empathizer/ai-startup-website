import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import ServiceIcon from "@/components/ServiceIcon";
import { Reveal } from "@/components/motion";
import { PageHero, SectionHeading } from "@/components/ui";
import { industryDetails } from "@/lib/details";
import { industries, serviceMenu, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: `${site.name} builds software, apps, ecommerce and AI solutions for healthcare, finance, retail, education, manufacturing, logistics, real estate, hospitality, startups and enterprises.`,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Software shaped by <span className="text-gradient">how your industry works</span>
          </>
        }
        intro="Every industry has its own rules, users and workflows. We bring proven solutions and the know-how to fit them to yours."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind.id} id={ind.id} className="scroll-mt-24">
              <Reveal delay={(i % 3) * 100} className="h-full">
                <Link href={`/industries/${ind.id}`} className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-sm">
                  <ServiceIcon name={ind.icon} className="h-12 w-12 rounded-xl bg-blue/10 text-blue transition group-hover:bg-blue group-hover:text-white" />
                  <h2 className="mt-5 text-xl font-semibold text-navy">{ind.title}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{ind.body}</p>
                  <span className="mt-6 text-sm font-semibold uppercase tracking-wider text-navy">
                    Explore <span className="inline-block text-orange transition group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Industry × service matrix */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <SectionHeading
          eyebrow="At a glance"
          title="Which services each industry uses most"
          intro="A quick map of where our services make the biggest difference. Every project can combine any of them."
        />
        <Reveal className="mt-10">
          {/* Phones and tablets: each industry with the services it uses most */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:hidden" aria-label="Industries and the services they use most">
            {industries.map((ind) => (
              <li key={ind.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <Link href={`/industries/${ind.id}`} className="font-semibold text-navy hover:text-blue">{ind.title}</Link>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {serviceMenu
                    .filter((s) => industryDetails[ind.id]?.services.includes(s.id))
                    .map((s) => (
                      <li key={s.id}>
                        <Link href={`/services/${s.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-blue/10 px-3 py-1.5 text-xs font-semibold text-blue hover:bg-blue hover:text-white">
                          <span aria-hidden="true">✓</span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="relative hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-sm lg:block">
            <table className="w-full min-w-[56rem] text-sm">
              <caption className="sr-only">Industries and the services they use most</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-left font-semibold">Industry</th>
                  {serviceMenu.map((s) => (
                    <th key={s.id} scope="col" className="px-3 py-4 text-center text-xs font-semibold leading-tight">
                      <Link href={`/services/${s.id}`} className="hover:text-orange">{s.title}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {industries.map((ind) => (
                  <tr key={ind.id} className="border-t border-border odd:bg-light/60 hover:bg-blue/5">
                    <th scope="row" className="px-5 py-4 text-left font-semibold text-navy">
                      <Link href={`/industries/${ind.id}`} className="hover:text-blue">{ind.title}</Link>
                    </th>
                    {serviceMenu.map((s) => {
                      const used = industryDetails[ind.id]?.services.includes(s.id);
                      return (
                        <td key={s.id} className="px-3 py-4 text-center">
                          {used ? (
                            <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-blue text-white" title={`${ind.title}: ${s.title}`}>
                              <span aria-hidden="true">✓</span>
                              <span className="sr-only">Yes</span>
                            </span>
                          ) : (
                            <span className="text-border" aria-label="No">·</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
