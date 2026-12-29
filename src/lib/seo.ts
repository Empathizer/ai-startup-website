import { site } from "@/lib/site";

// Google shows about 155–160 characters of a description and about 60 of a title.

/** Shortens text for a meta description: ends at a full sentence when it can, otherwise at a word. */
export function seoText(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 70) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:·–-]+$/, "")}…`;
}

/** Adds " | Programmers Fleet" only when the whole title still fits in search results. */
export function seoTitle(title: string, max = 60): string | { absolute: string } {
  return `${title} | ${site.name}`.length <= max ? title : { absolute: title };
}

/** Builds a description from whole sentences, adding them while they fit in 160 characters. */
export function seoDescription(parts: (string | undefined | false)[], max = 160): string {
  const sentences = parts
    .filter((p): p is string => Boolean(p))
    .flatMap((p) => p.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+/))
    .map((x) => (/[.!?]$/.test(x) ? x : `${x}.`));
  let out = "";
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length <= max) out = next;
    else if (!out) return seoText(sentence, max);
  }
  return out;
}
