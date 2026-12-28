import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${site.name} to discuss your software project. Free consultation.`,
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
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="group mb-8 flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.06] p-5 transition-colors hover:border-[#25D366] sm:p-6"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon size={26} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-navy">Prefer WhatsApp? Chat with us</span>
              <span className="block text-muted">{site.whatsapp.display} · usually the fastest way to reach us</span>
            </span>
            <span aria-hidden="true" className="text-xl text-navy transition-transform group-hover:translate-x-1">→</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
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
