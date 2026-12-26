import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import Markdown from "@/components/Markdown";
import PostCard, { formatDate } from "@/components/PostCard";
import { getPublishedPost, getPublishedPosts } from "@/lib/blog";
import { site } from "@/lib/site";

// Posts published later are rendered on their first visit, then cached.
// With Cache Components at least one value is required, so a placeholder is used when there are no posts yet.
export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__no-posts__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.published_at ?? undefined, ...(post.cover_url ? { images: [post.cover_url] } : {}) },
  };
}

const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 220));

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();
  const more = (await getPublishedPosts(4)).filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.published_at,
          dateModified: post.updated_at,
          ...(post.cover_url ? { image: post.cover_url } : {}),
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
        }}
      />
      <section className="hero">
        <div className="mx-auto max-w-3xl px-6 pb-14 pt-36 sm:pt-44">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{post.excerpt}</p>
          <p className="mt-6 text-sm text-white/60">
            {post.published_at && <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>}
            <span className="mx-2" aria-hidden="true">·</span>
            {readingMinutes(post.content)} min read
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6">
        {post.cover_url && (
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
            <Image src={post.cover_url} alt="" fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
          </div>
        )}
        <div className="pt-4">
          <Markdown>{post.content}</Markdown>
        </div>
      </article>

      {more.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-navy">More articles</h2>
            <Link href="/blog" className="explore-link text-sm font-semibold uppercase tracking-[0.14em] text-navy hover:text-blue">
              All articles <span className="explore-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.id}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <CTA />
    </>
  );
}
