// src/lib/mdx.ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { serialize } from "next-mdx-remote/serialize";

const CONTENT_ROOT = path.join(process.cwd(), "src/content/learn");

function ensureAbsoluteFile(slugParts: string[]): string {
  const file = path.join(CONTENT_ROOT, ...slugParts) + ".mdx";
  if (!file.startsWith(CONTENT_ROOT)) {
    throw new Error("Invalid slug path");
  }
  return file;
}

export function listLearnSlugs(): string[][] {
  function walk(dir: string, baseParts: string[] = []): string[][] {
    if (!fs.existsSync(dir)) return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    const out: string[][] = [];
    for (const e of entries) {
      if (e.name.startsWith(".")) continue;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        out.push(...walk(full, [...baseParts, e.name]));
      } else if (e.isFile() && e.name.endsWith(".mdx")) {
        out.push([...baseParts, e.name.replace(/\.mdx$/, "")]);
      }
    }
    return out;
  }

  return walk(CONTENT_ROOT);
}

export async function getLearnMdx(slugParts: string[]) {
  const file = ensureAbsoluteFile(slugParts);
  if (!fs.existsSync(file)) {
    throw new Error(`MDX not found: ${slugParts.join("/")}`);
  }

  const raw = fs.readFileSync(file, "utf8");
  const { content, data } = matter(raw);

  const mdxSource = await serialize(content, {
    scope: data as Record<string, unknown>,
  });

  // ✅ 关键：不用 ?. + !，改为显式判空
  if (!mdxSource) {
    throw new Error(`MDX serialize returned empty for: ${slugParts.join("/")}`);
  }

  return {
    frontMatter: (data ?? {}) as Record<string, unknown>,
    mdxSource,
    slug: slugParts.join("/"),
  };
}

