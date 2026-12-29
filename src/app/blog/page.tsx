import type { Metadata } from "next";
import CTA from "@/components/CTA";
import PostCard from "@/components/PostCard";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles from ${site.name} on building AI, software, apps and ecommerce: planning, costs, engagement models, security and lessons from real projects.`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes from the fleet"
        intro="Practical articles on planning, building and running software, from the people who write the code."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/blog", label: "Blog" },
        ]}
      />
      <section className="mx-auto max-w-6xl px-6 pt-16">
        {posts.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-10 text-center text-lg text-muted">New articles are on the way. Check back soon.</p>
        ) : (
          <>
          <h2 className="sr-only">All articles</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <PostCard post={p} priority={i < 3} />
                </Reveal>
              </li>
            ))}
          </ul>
          </>
        )}
      </section>
      <CTA />
    </>
  );
}
