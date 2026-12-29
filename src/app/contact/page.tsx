import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} in Lahore by phone, WhatsApp or email to discuss your software, app, ecommerce or AI project. Free consultation, reply within a day.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <div className="mx-auto max-w-2xl px-6 pb-12 pt-40">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s talk</h1>
          <p className="mt-4 text-lg text-white/80">
            Tell us about your project. We usually reply within one business day.
          </p>
        </div>
      </section>
      <section>
        <div className="mx-auto max-w-2xl px-6 pt-12">
          {/* Contact details: same order and format as the footer */}
          <h2 className="sr-only">Contact details</h2>
          <address className="mb-8 grid gap-4 not-italic sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Office</p>
              <p className="mt-1 text-navy">
                {site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.country}
              </p>
            </div>
            <a href={`tel:${site.phone.tel}`} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-blue">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Phone</span>
              <span className="mt-1 block font-medium text-navy">{site.phone.display}</span>
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-blue">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">WhatsApp</span>
              <span className="mt-1 block font-medium text-navy">{site.phone.display}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${site.email}`} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-blue sm:col-span-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted">Email</span>
              <span className="mt-1 block font-medium text-navy">{site.email}</span>
            </a>
          </address>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-navy">Send us a message</h2>
          {/* This form opens the visitor's email app. To receive submissions directly,
              connect a form service (e.g. Formspree) or add a Next.js Server Action. */}
          <form action={`mailto:${site.email}`} method="post" encType="text/plain" className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {[
              { id: "name", label: "Name", type: "text" },
              { id: "email", label: "Email", type: "email" },
              { id: "company", label: "Company (optional)", type: "text" },
            ].map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-2 block text-sm font-medium text-muted">{f.label}</label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required={f.id !== "company"}
                  className="w-full rounded-lg border border-border bg-light px-4 py-3 text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-muted">What do you want to build?</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full rounded-lg border border-border bg-light px-4 py-3 text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
              />
            </div>
            <button type="submit" className="btn-primary w-full px-6 py-3">
              Send message
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Or email us directly at{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-blue hover:underline">{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
