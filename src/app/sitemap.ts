import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { industries, nav, serviceMenu, site } from "@/lib/site";
import { getPosts } from "@/lib/blog";
import { workEntries } from "@/lib/work";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const pages = nav.map((item) => ({ href: item.href, priority: item.href === "/" ? 1 : 0.8 }));
  const details = [
    ...serviceMenu.map((s) => ({ href: `/services/${s.id}`, priority: 0.7 })),
    ...industries.map((i) => ({ href: `/industries/${i.id}`, priority: 0.7 })),
    ...workEntries.map((w) => ({ href: `/work/${w.id}`, priority: 0.6 })),
    ...getPosts().map((p) => ({ href: `/blog/${p.slug}`, priority: 0.6, date: p.date })),
  ];
  // New services, industries, projects and posts are picked up from their data files automatically.
  // Blog posts carry their own publish date; other pages use the date of the build that published them.
  const built = new Date();
  return [...pages, ...details].map((p: { href: string; priority: number; date?: string }) => ({
    url: `${site.url}${p.href === "/" ? "" : p.href}`,
    lastModified: p.date ? new Date(p.date) : built,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));
}
