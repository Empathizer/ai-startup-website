import fs from "node:fs";
import path from "node:path";

// Photos live in /public/work, named after each item's id (e.g. truesofts.jpg). Server-only.
// A designed image that already has its own device frames is named <id>-showcase.jpg; it is
// preferred, and pages show it without adding another browser frame around it.
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"];

export function photoFor(id: string): string | null {
  for (const name of [`${id}-showcase`, id]) {
    for (const ext of EXTENSIONS) {
      if (fs.existsSync(path.join(process.cwd(), "public", "work", `${name}.${ext}`))) return `/work/${name}.${ext}`;
    }
  }
  return null;
}

export const isShowcase = (photo: string | null) => Boolean(photo && /-showcase\.[a-z]+$/.test(photo));
