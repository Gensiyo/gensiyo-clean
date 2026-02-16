// src/lib/mdx.ts
import fs from "node:fs/promises";
import path from "node:path";

export type Lang = "en" | "de" | "zh";

export type MDXMeta = {
  title?: string;
  description?: string;
  subtitle?: string;
  status?: "frozen" | string;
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
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function stripFrontmatter(md: string) {
  const fm = md.match(/^---\n[\s\S]*?\n---\n/);
  return fm ? md.slice(fm[0].length) : md;
}

function mdToMinimalHtml(md: string) {
  const body = stripFrontmatter(md);
  const lines = body.replace(/\r\n/g, "\n").split("\n");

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
  return {
    meta: {},
    html: mdToMinimalHtml(raw),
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
    `No content file found. Tried:\n` +
    candidates.map((x) => `- ${x}`).join("\n");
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
   这些函数名保留，避免你现有页面 import 崩
========================================================= */

export async function getHomeContent(lang: Lang) {
  return getContent(["home", "home"], lang); // src/content/home/home.{lang}.md
}

export async function getAboutContent(lang: Lang) {
  return getContent(["about", "about"], lang); // src/content/about/about.{lang}.md
}

export async function getAboutFirstPrincipleContent(lang: Lang) {
  return getContent(["about", "first-principle"], lang); // .../about/first-principle/index.{lang}.md
}

export async function getAboutGovernanceContent(lang: Lang) {
  return getContent(["about", "governance"], lang);
}

export async function getAboutArchitectureContent(lang: Lang) {
  return getContent(["about", "architecture"], lang);
}

// 如果你之后有 /about/integrity /about/roadmap 等，也建议统一走 getContent
export async function getAboutIntegrityContent(lang: Lang) {
  return getContent(["about", "integrity"], lang);
}

export async function getAboutRoadmapContent(lang: Lang) {
  return getContent(["about", "roadmap"], lang);
}

export async function getMethodContent(lang: Lang) {
  return getContent(["method", "method"], lang); // src/content/method/method.{lang}.md
}

export async function getMethodC3RContent(
  slug: "calm" | "clarity" | "cost" | "repairability",
  lang: Lang
) {
  return getContent(["method", "c3r", slug], lang); // .../method/c3r/<slug>.{lang}.md or index.{lang}.md
}

/* =========================
   Mirror
========================= */

export async function getMirrorContent(lang: Lang): Promise<MDXContent> {
  return getContent(["mirror", "index"], lang); // ✅ src/content/mirror/index.<lang>.md
}

/* =========================================================
   Learn (Index + Generic Slug Reader)
========================================================= */

export async function getLearnIndexContent(lang: Lang) {
  return getContent(["learn", "index"], lang); // src/content/learn/index.{lang}.md
}

export async function getLearnBiasesIndexContent(lang: Lang) {
  return getContent(["learn", "biases"], lang); // .../learn/biases/index.{lang}.md
}

export async function getLearnSurvivorshipLayerContent(layer: 1 | 2 | 3, lang: Lang) {
  return getContent(["learn", "biases", "survivorship", `layer-${layer}`], lang);
}

export async function getLearnCognitiveHygieneIndexContent(lang: Lang) {
  return getContent(["learn", "cognitive-hygiene"], lang);
}

export async function getLearnCognitiveHygieneContent(
  slug: "attention" | "metacognition" | "decision",
  lang: Lang
) {
  return getContent(["learn", "cognitive-hygiene", slug], lang);
}

export async function getLearnCognitiveEconomyIndexContent(lang: Lang) {
  return getContent(["learn", "cognitive-economy"], lang);
}

export async function getLearnCognitiveEconomyContent(slug: "thinking-gdp" | "optionality", lang: Lang) {
  return getContent(["learn", "cognitive-economy", slug], lang);
}

export async function getLearnDecisionBasicsIndexContent(lang: Lang) {
  return getContent(["learn", "decision-making-basics"], lang);
}

export async function getLearnDecisionBasicsContent(slug: "triage" | "exit", lang: Lang) {
  return getContent(["learn", "decision-making-basics", slug], lang);
}

export async function getLearnBecomeYoursIndexContent(lang: Lang) {
  return getContent(["learn", "become-yours"], lang);
}

export async function getLearnBecomeYoursContent(
  slug: "identity" | "boundary" | "capability" | "metrics",
  lang: Lang
) {
  return getContent(["learn", "become-yours", slug], lang);
}

/**
 * ✅ 给 app/learn/[...slug]/page.tsx 用的通用读取器
 * 规则：
 * - /learn/<x>      => learn/<x>/index.<lang>.md（优先）或 learn/<x>.<lang>.md
 * - /learn/a/b/c    => learn/a/b/c/index.<lang>.md（优先）或 learn/a/b/c.<lang>.md
 */
// src/lib/mdx.ts
export async function getLearnTopicIndexContent(topic: string, lang: string) {
  // 读取：/src/content/learn/<topic>/index.<lang>.md or mdx
}
export async function getLearnPageContent(lang: Lang, slugParts: string[]): Promise<MDXContent> {
  const safe = (slugParts ?? []).filter(Boolean);
  if (safe.length === 0) return getLearnIndexContent(lang);

  return getContent(["learn", ...safe], lang);
}

/* =========================================================
   For Organizations (你要的目录：统一走 wrappers)
========================================================= */

export async function getForOrganizationsIndexContent(lang: Lang) {
  return getContent(["for-organizations", "index"], lang); // src/content/for-organizations/index.{lang}.md
}

export async function getForOrganizationsPositioningContent(lang: Lang) {
  return getContent(["for-organizations", "positioning"], lang);
}

export async function getForOrganizationsQuickScanContent(lang: Lang) {
  return getContent(["for-organizations", "quick-scan"], lang);
}

export async function getForOrganizationsWhyConsensusFailsContent(lang: Lang) {
  return getContent(["for-organizations", "why-consensus-fails"], lang);
}

// ✅ 你点名要的：dashboard-framework
export async function getForOrganizationsDashboardFrameworkContent(lang: Lang) {
  return getContent(["for-organizations", "dashboard-framework"], lang);
}

// ✅ 你点名要的：decision-precheck
export async function getForOrganizationsDecisionPrecheckContent(lang: Lang) {
  return getContent(["for-organizations", "decision-precheck"], lang);
}

// ✅ 你点名要的：engagement-model
export async function getForOrganizationsEngagementModelContent(lang: Lang) {
  return getContent(["for-organizations", "engagement-model"], lang);
}

// ✅ 你点名要的：cooling-trigger
export async function getForOrganizationsCoolingTriggerContent(lang: Lang) {
  return getContent(["for-organizations", "cooling-trigger"], lang);
}

// ✅ 你点名要的：institutional
export async function getForOrganizationsInstitutionalContent(lang: Lang) {
  return getContent(["for-organizations", "institutional"], lang);
}

// ✅ 你点名要的：workshop
export async function getForOrganizationsWorkshopContent(lang: Lang) {
  return getContent(["for-organizations", "workshop"], lang);
}

// ✅ 企业版 Method（你刚刚要的 /for-organizations/method）
export async function getForOrganizationsMethodContent(lang: Lang) {
  return getContent(["for-organizations", "method"], lang);
}

// ✅ 企业实施蓝图（你已有 implementation-framework）
export async function getForOrganizationsImplementationFrameworkContent(lang: Lang) {
  return getContent(["for-organizations", "implementation-framework"], lang);
}

/**
 * ✅ 给 app/for-organizations/[...slug]/page.tsx 用的通用读取器
 */
export async function getForOrganizationsPageContent(lang: Lang, slugParts: string[]): Promise<MDXContent> {
  const safe = (slugParts ?? []).filter(Boolean);
  if (safe.length === 0) return getForOrganizationsIndexContent(lang);
  return getContent(["for-organizations", ...safe], lang);
}

/* =========================================================
   Legacy / Optional org folder (如果你还在用 src/content/org/*)
   你提到 src/content/org/method, workshop：这里也给兼容入口
========================================================= */

export async function getOrgEntryContent(lang: Lang) {
  return getContent(["org", "entry"], lang);
}

export async function getOrgMethodDecisionSafetyContent(lang: Lang) {
  return getContent(["org", "method", "decision-safety"], lang);
}

export async function getOrgWorkshopContent(lang: Lang) {
  return getContent(["org", "workshop"], lang);
}



