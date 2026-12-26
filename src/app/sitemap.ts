import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { industries, nav, serviceMenu, site } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";
import { workEntries } from "@/lib/work";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");
  cacheTag("posts"); // refreshed when a blog post changes

  const pages = nav.map((item) => ({ href: item.href, priority: item.href === "/" ? 1 : 0.8 }));
  const details = [
    ...serviceMenu.map((s) => ({ href: `/services/${s.id}`, priority: 0.7 })),
    ...industries.map((i) => ({ href: `/industries/${i.id}`, priority: 0.7 })),
    ...workEntries.map((w) => ({ href: `/work/${w.id}`, priority: 0.6 })),
    ...(await getPublishedPosts()).map((p) => ({ href: `/blog/${p.slug}`, priority: 0.6 })),
  ];
  return [...pages, ...details].map((p) => ({
    url: `${site.url}${p.href === "/" ? "" : p.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));
}
