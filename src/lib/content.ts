import fs from "fs";
import path from "path";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

export function listSlugs(collectionPath: string, locales: string[], defaultLocale="en") {
  // 按 defaultLocale 扫描，避免重复
  const dir = path.join(CONTENT_ROOT, collectionPath, defaultLocale);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".mdx"))
    .map(f => f.replace(/\.mdx$/, ""));
}

export function getAllLocales() {
  // 可直接与你的 next-i18next 配置对齐
  return ["en", "zh", "de"];
}

