// src/lib/mdx.ts
import fs from "node:fs/promises";
import path from "node:path";

export type Lang = "en" | "de" | "zh";

export type MDXMeta = {
  title?: string;
  description?: string;
  subtitle?: string;
  badge?: string;

  status?: "frozen" | "active" | "experimental" | string;
  order?: number;
  runtime?: "mirror" | "learn" | "method" | "org";
  presenceWeight?: number;
  hidden?: boolean;
};

export type MDXContent = {
  meta: MDXMeta;
  html: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

/* =========================================================
   Minimal Markdown -> HTML
   目标：不引入 remark/MDX 依赖，先保证稳定可上线
========================================================= */

function escapeHtml(s: string) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** 解析 frontmatter（极简版：key: value）
 * - 只支持顶层 key/value
 * - 支持字符串：title: xxx
 * - 支持带引号：title: "xxx"
 * - 支持多行（用 | 或 >）：我们先不支持，保持稳定
 */
function parseFrontmatter(md: string): { meta: MDXMeta; body: string } {
  const fm = md.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) return { meta: {}, body: md };

  const raw = fm[1];
  const meta: MDXMeta = {};

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const m = trimmed.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)\s*$/);
    if (!m) continue;

    const key = m[1];
    let val = m[2] ?? "";

    // strip quotes
    val = val.trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }

    if (key === "title") meta.title = val;
    else if (key === "order") meta.order = Number(val);
    else if (key === "runtime") meta.runtime = val as any;
    else if (key === "presenceWeight") meta.presenceWeight = Number(val);
    else if (key === "hidden") meta.hidden = val === "true";
    else if (key === "description") meta.description = val;
    else if (key === "subtitle") meta.subtitle = val;
    else if (key === "badge") meta.badge = val;
    else if (key === "status") meta.status = val;
  }

  const body = md.slice(fm[0].length);
  return { meta, body };
}

function mdToMinimalHtml(mdBody: string) {
  const lines = mdBody.replace(/\r\n/g, "\n").split("\n");

  const out: string[] = [];
  let inList = false;

  const flushList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };

  const renderInline = (text: string) => {
    let s = escapeHtml(text);

    // **bold**
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    // [label](href)
    s = s.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      `<a class="underline underline-offset-4" href="$2">$1</a>`
    );

    return s;
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    // blank line
    if (line.trim() === "") {
      flushList();
      out.push(`<div class="h-3"></div>`);
      continue;
    }

    // headings
    if (line.startsWith("### ")) {
      flushList();
      out.push(`<h3>${renderInline(line.slice(4).trim())}</h3>`);
      continue;
    }
    if (line.startsWith("## ")) {
      flushList();
      out.push(`<h2>${renderInline(line.slice(3).trim())}</h2>`);
      continue;
    }
    if (line.startsWith("# ")) {
      flushList();
      out.push(`<h1>${renderInline(line.slice(2).trim())}</h1>`);
      continue;
    }

    // list
    if (line.trim().startsWith("- ") || line.trim().startsWith("• ")) {
      if (!inList) {
        out.push("<ul>");
        inList = true;
      }
      const item = line.trim().slice(2).trim();
      out.push(`<li>${renderInline(item)}</li>`);
      continue;
    }

    // "Title → /path"
    const arrow = line.match(/^(.*)\s→\s(\/\S+)\s*$/);
    if (arrow) {
      flushList();
      const label = arrow[1].trim();
      const href = arrow[2].trim();
      out.push(
        `<p><a class="underline underline-offset-4" href="${escapeHtml(
          href
        )}">${renderInline(label)} →</a></p>`
      );
      continue;
    }

    // "→ /path"
    const arrowOnly = line.match(/^→\s*(\/\S+)\s*$/);
    if (arrowOnly) {
      flushList();
      const href = arrowOnly[1].trim();
      out.push(
        `<p><a class="underline underline-offset-4" href="${escapeHtml(
          href
        )}">${escapeHtml(href)}</a></p>`
      );
      continue;
    }

    // paragraph
    flushList();
    out.push(`<p>${renderInline(line)}</p>`);
  }

  flushList();
  return out.join("\n");
}

async function readMarkdown(filePath: string): Promise<MDXContent> {
  const raw = await fs.readFile(filePath, "utf-8");
  const { meta, body } = parseFrontmatter(raw);

  // ✅ 如果 frontmatter 没有 title，则尝试用第一个 # 标题补上（可选）
  if (!meta.title) {
    const m = body.replace(/\r\n/g, "\n").match(/^#\s+(.+)\s*$/m);
    if (m?.[1]) meta.title = m[1].trim();
  }

  return {
    meta,
    html: mdToMinimalHtml(body),
  };
}

async function readFirstExisting(candidates: string[]): Promise<MDXContent> {
  let lastErr: any = null;
  for (const f of candidates) {
    try {
      return await readMarkdown(f);
    } catch (e) {
      lastErr = e;
    }
  }
  const msg =
    `No content file found. Tried:\n` + candidates.map((x) => `- ${x}`).join("\n");
  throw new Error(msg + (lastErr ? `\n\nLast error: ${String(lastErr)}` : ""));
}

/* =========================================================
   ✅ ONE TRUE READER (Anti-duplicate core)
   parts = ["for-organizations","quick-scan"] etc.
========================================================= */

export async function getContent(parts: string[], lang: Lang): Promise<MDXContent> {
  const base = path.join(CONTENT_ROOT, ...parts);

  // Prefer folder index, then flat file
  const candidates = [
    path.join(base, `index.${lang}.md`),
    `${base}.${lang}.md`,
  ];

  return readFirstExisting(candidates);
}

/* =========================================================
   Home / About / Method (Wrappers)
========================================================= */

export async function getHomeContent(lang: Lang) {
  return getContent(["home", "home"], lang);
}
export async function getAboutContent(lang: Lang) {
  return getContent(["about", "about"], lang);
}
export async function getMethodContent(lang: Lang) {
  return getContent(["method", "method"], lang);
}

/* =========================
   Mirror
========================= */
export async function getMirrorContent(lang: Lang): Promise<MDXContent> {
  return getContent(["mirror", "index"], lang);
}
 
/* =========================
   Mirror Prelude
========================= */

export async function getMirrorPreludeContent(
  slug: string,
  lang: Lang
): Promise<MDXContent> {
  // 支持：
  // /mirror/prelude           -> index
  // /mirror/prelude/xxx       -> xxx
  const parts =
    slug === "index"
      ? ["mirror", "prelude", "index"]
      : ["mirror", "prelude", slug];

  return getContent(parts, lang);
}

/* =========================================================
   Learn / For-org 你原来的 wrappers（按你现有文件保留）
   （这里省略：你可继续保留你现有那一大段 wrappers，不影响）
========================================================= */

