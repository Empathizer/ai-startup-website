import { site } from "@/lib/site";

// Google shows about 155 characters of a description and about 60 of a title.

/** Shortens text for a meta description: ends at a full sentence when it can, otherwise at a word. */
export function seoText(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 70) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:·–-]+$/, "")}…`;
}

/** Adds " | Programmers Fleet" only when the whole title still fits in search results. */
export function seoTitle(title: string, max = 65): string | { absolute: string } {
  return `${title} | ${site.name}`.length <= max ? title : { absolute: title };
}
