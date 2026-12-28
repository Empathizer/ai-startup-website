import { seoText, seoTitle } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import Markdown from "@/components/Markdown";
import PostCard, { formatDate } from "@/components/PostCard";
import { getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

// Every post is built as a static page.
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: "Article not found" };
  return {
    title: seoTitle(post.title),
    description: seoText(post.excerpt),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, ...(post.cover ? { images: [post.cover] } : {}) },
  };
}

const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 220));

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = getPosts(4).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          ...(post.cover ? { image: `${site.url}${post.cover}` } : {}),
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
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="mx-2" aria-hidden="true">·</span>
            {readingMinutes(post.content)} min read
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6">
        {post.cover && (
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
            <Image src={post.cover} alt="" fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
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
              <li key={p.slug}>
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
