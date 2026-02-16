// scripts/check-content-i18n.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src", "content");
const LANGS = ["en", "de", "zh"];

function walk(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function rel(p) {
  return path.relative(process.cwd(), p).replaceAll("\\", "/");
}

const files = walk(ROOT);

// 1) 捕捉明显坏名：*.md.
const badTrailingDot = files.filter((f) => f.endsWith(".md."));
// 2) 只关注三语 md：*.{en|de|zh}.md
const rx = /\.(en|de|zh)\.md$/;

const groups = new Map(); // key = basePathWithoutLang -> { en,de,zh } with file path
for (const f of files) {
  const m = f.match(rx);
  if (!m) continue;
  const lang = m[1];
  const base = f.replace(new RegExp(`\\.${lang}\\.md$`), ""); // remove ".en.md"
  const g = groups.get(base) ?? {};
  g[lang] = f;
  groups.set(base, g);
}

// 3) 输出缺失语言
const missing = [];
for (const [base, g] of groups.entries()) {
  const miss = LANGS.filter((l) => !g[l]);
  if (miss.length) {
    missing.push({ base, missing: miss, present: Object.keys(g) });
  }
}

// 4) 额外：找“只有 index.xx.md 没有对应 xx.md”的情况（可选提示）
function exists(p) {
  try {
    fs.accessSync(p);
    return true;
  } catch {
    return false;
  }
}
const indexHints = [];
for (const [base, g] of groups.entries()) {
  // base 可能是 .../foo/index 或 .../foo
  // 只提示：如果是 ".../index" 形式，并且同目录下也没有 "dir.<lang>.md"
  if (!base.endsWith(path.sep + "index")) continue;
  const dir = path.dirname(base);
  const dirName = path.basename(dir);
  for (const l of LANGS) {
    if (!g[l]) continue;
    const alt = path.join(dir, `${dirName}.${l}.md`);
    if (!exists(alt)) {
      indexHints.push({
        indexFile: g[l],
        suggestedAlt: alt,
      });
    }
  }
}

// ---- print report ----
let hasIssue = false;

if (badTrailingDot.length) {
  hasIssue = true;
  console.log("\n❌ Bad filenames (ends with .md.)");
  for (const f of badTrailingDot) console.log(" -", rel(f));
  console.log("   Fix: rename to remove trailing dot.\n");
}

if (missing.length) {
  hasIssue = true;
  console.log("\n⚠️ Missing language files");
  // sort stable
  missing
    .sort((a, b) => a.base.localeCompare(b.base))
    .forEach((x) => {
      console.log(
        ` - ${rel(x.base)}  missing: ${x.missing.join(", ")}  present: ${x.present.join(", ")}`
      );
    });
  console.log("");
}

if (!hasIssue) {
  console.log("✅ Content i18n check: no missing language files, no obvious bad names.");
} else {
  console.log("Tip: after renames, run: rm -rf .next && npm run dev");
}

