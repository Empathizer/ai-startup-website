import Link from "next/link";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-24">
      <div className="hero rounded-3xl px-8 py-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Have a project in mind? Let&apos;s build it.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          Tell us what you want to build: custom software, an app, an online store or an AI agent. We&apos;ll reply with a clear plan and timeline.
        </p>
        <Link
          href="/contact"
          className="btn-primary mt-8 px-6 py-3"
        >
          Book a free consultation
        </Link>
      </div>
    </section>
  );
}
