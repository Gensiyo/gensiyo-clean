import fs from "node:fs/promises";
import path from "node:path";
import type { Lang } from "@/lib/mdx";
import { getContent } from "@/lib/mdx";

export type MirrorModule = {
  slug: string;
  href: string;

  title: string;
  subtitle?: string;
  description?: string;

  badge?: string;
  status?: string;

  order: number;
  presenceWeight: number;
};

const ROOT = path.join(process.cwd(), "src", "content", "mirror");

const RESERVED = new Set([
  "irm-01",
  "irm-02",
  "irm-03",
  "irm-04",
  "index",
]);

function fallbackTitle(slug: string) {
  return slug
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

export async function discoverMirrorModules(lang: Lang): Promise<MirrorModule[]> {
  let entries: Array<import("node:fs").Dirent> = [];

  try {
    entries = await fs.readdir(ROOT, { withFileTypes: true });
  } catch {
    return [];
  }

  const folders = entries.filter((e) => e.isDirectory()).map((e) => e.name);

  const modules: MirrorModule[] = [];

  for (const slug of folders) {
    if (RESERVED.has(slug)) continue;

    try {
      const content = await getContent(["mirror", slug], lang);
      const meta = content.meta;

      if (meta.hidden) continue;

      modules.push({
        slug,
        href: `/mirror/${slug}`,

        title: meta.title ?? fallbackTitle(slug),
        subtitle: meta.subtitle,
        description: meta.description,

        badge: meta.badge,
        status: meta.status,

        order: meta.order ?? 999,
        presenceWeight: meta.presenceWeight ?? 0.5,
      });
    } catch {
      // ignore invalid modules
    }
  }

  // ⭐ OS级排序（不是文件排序）
  modules.sort((a, b) => a.order - b.order);

  return modules;
}

