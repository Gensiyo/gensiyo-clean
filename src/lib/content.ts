// src/lib/content.ts
import fs from "node:fs/promises";
import path from "node:path";
import type { Lang } from "@/lib/lang";

export async function getContent(slug: string, lang: Lang): Promise<string> {
  const base = path.join(process.cwd(), "src", "content", ...slug.split("/"));

  const candidates = [
    `${base}.${lang}.mdx`,
    `${base}.${lang}.md`,
    `${base}.en.mdx`,
    `${base}.en.md`,
  ];

  for (const file of candidates) {
    try {
      return await fs.readFile(file, "utf8");
    } catch {
      // keep trying
    }
  }

  return `# Missing content\n\nCould not find content for "${slug}" (${lang}).`;
}

