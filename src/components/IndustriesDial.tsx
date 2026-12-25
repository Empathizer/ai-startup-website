import fs from "node:fs";
import path from "node:path";
import IndustriesDialClient, { type DialIndustry } from "@/components/IndustriesDialClient";
import { industryDetails } from "@/lib/details";
import { industries } from "@/lib/site";

// Photos live in /public/industries, named after each industry's id (e.g. healthcare.jpg).
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"];

function photoFor(id: string): string | null {
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "industries", `${id}.${ext}`))) return `/industries/${id}.${ext}`;
  }
  return null;
}

/** "Industries we serve" on the home page: a pinned scroll section with a rotating dial. */
export default function IndustriesDial() {
  const items: DialIndustry[] = industries.map((ind) => ({
    id: ind.id,
    title: ind.title,
    body: ind.body,
    // standards and laws we work to, from the industry's own page
    standards: industryDetails[ind.id]?.standards.map((x) => x.name) ?? [],
    href: `/industries/${ind.id}`,
    photo: photoFor(ind.id),
  }));
  return (
    <IndustriesDialClient
      items={items}
      intro="Every industry has its own rules, users and workflows. We bring proven solutions and the know-how to fit them to yours."
    />
  );
}
