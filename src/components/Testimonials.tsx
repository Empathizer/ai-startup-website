import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { SectionHeading } from "@/components/ui";
import { testimonials } from "@/content/testimonials";
import { orgRef } from "@/lib/schema";

/** "What clients say": renders nothing until src/content/testimonials.ts has real entries. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  // Review data only for the reviews that exist; ratings only where the client gave one.
  const reviews = {
    "@context": "https://schema.org",
    ...orgRef,
    review: testimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewBody: t.quote,
      ...(t.rating ? { reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 } } : {}),
    })),
  };

  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-6xl px-6 pt-24">
      <JsonLd data={reviews} />
      <div id="testimonials-heading">
        <SectionHeading eyebrow="Testimonials" title="What clients say" />
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <li key={`${t.name}-${t.company}`}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
              {t.rating && (
                <p className="text-orange" aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(t.rating)}
                  <span className="text-border">{"★".repeat(5 - t.rating)}</span>
                </p>
              )}
              <blockquote className="mt-3 flex-1 leading-relaxed text-navy">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo && <Image src={t.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />}
                <span className="text-sm">
                  {t.link ? (
                    <a href={t.link} target="_blank" rel="noopener" className="font-semibold text-navy hover:text-blue">
                      {t.name}
                    </a>
                  ) : (
                    <span className="font-semibold text-navy">{t.name}</span>
                  )}
                  <span className="block text-muted">{t.company}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
