import { posts, type Post } from "@/content/posts";

export type { Post };

/** All posts, newest first. */
export function getPosts(limit?: number): Post[] {
  const list = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return limit ? list.slice(0, limit) : list;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
