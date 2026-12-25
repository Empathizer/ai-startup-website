import * as simpleIcons from "simple-icons";

// Brand logos from Simple Icons (CC0, https://simpleicons.org). A technology name is matched to
// its icon automatically ("Next.js" → nextdotjs); add a line to `aliases` when a name doesn't match.
// Some brands (e.g. AWS, Azure, OpenAI) asked Simple Icons to remove their logos, so they show a
// neutral initials badge instead. To use an official logo for one of those, put the SVG in /public
// and add it to `files` below.
const aliases: Record<string, string> = {
  "React Native": "react",
  Vue: "vuedotjs",
  Gemini: "googlegemini",
  Llama: "meta",
  "Meta Pixel": "meta",
  "Vercel AI SDK": "vercel",
  pgvector: "postgresql",
  "ELK Stack": "elasticstack",
  MCP: "modelcontextprotocol",
  "Zoho Books": "zoho",
  "Jira Service Management": "jira",
  "Shopify Payments": "shopify",
  "OWASP ZAP": "zap",
  "OWASP Top 10": "owasp",
  "GitLab CI": "gitlab",
  "ONNX Runtime": "onnx",
  PySide6: "qt",
};

// Official logo files in /public, e.g. { AWS: "/logos/aws.svg" }.
const files: Record<string, string> = {};

type Icon = { title: string; hex: string; path: string };
const byKey = simpleIcons as unknown as Record<string, Icon | undefined>;

function slugOf(name: string) {
  return (aliases[name] ?? name)
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/\./g, "dot")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

function iconFor(name: string): Icon | undefined {
  const slug = slugOf(name);
  return byKey[`si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`];
}

function initials(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean);
  return words.length > 1 ? words.map((w) => w[0]).join("").slice(0, 3) : name.slice(0, 3);
}

/** A technology's logo in its brand colour (decorative: the name is always shown next to it). */
export default function TechLogo({ name, size = 20, color }: { name: string; size?: number; color?: string }) {
  if (files[name]) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={files[name]} alt="" width={size} height={size} className="shrink-0" />;
  }
  const icon = iconFor(name);
  if (!icon) {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-md bg-navy font-bold leading-none text-white"
        style={{ width: size, height: size, fontSize: size * 0.36 }}
        aria-hidden="true"
      >
        {initials(name).toUpperCase()}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color ?? `#${icon.hex}`} className="shrink-0" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
