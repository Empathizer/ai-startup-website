import type { Metadata } from "next";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a software house in Lahore, Pakistan, building bespoke software, web and mobile apps, ecommerce stores and AI agents for businesses.`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Engineers first", body: "We are builders. Every project is led by people who write the code." },
  { title: "Outcomes over hype", body: "We measure success by the time saved, the revenue earned and the problems solved." },
  { title: "Honest and transparent", body: "Clear scope, clear pricing, and straight answers about what will and won't work for you." },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="mx-auto max-w-3xl px-6 pb-12 pt-40">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About {site.name}</h1>
          {/* TODO: replace with your real story */}
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            {site.name} is a software house founded by engineers with one goal: build software that
            businesses can rely on. From bespoke software, apps and online stores to AI agents and
            automation, our team moves together like a fleet to plan, build and ship quickly and reliably.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-6 pt-16 sm:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-navy">{v.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
          </div>
        ))}
      </section>
      <CTA />
    </>
  );
}
