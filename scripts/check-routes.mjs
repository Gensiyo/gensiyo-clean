#!/usr/bin/env node
/**
 * GENSIYO Route Name Guard
 * Scans Next.js App Router folders for illegal / risky characters.
 *
 * Default: scan directories under ./app
 * Options:
 *   --root app               (default: app)
 *   --also-files             also scan file names under app
 *   --json                   output JSON
 *   --fix-suggest            print suggested "mv" commands for common issues
 */

import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const opt = {
  root: "app",
  alsoFiles: argv.includes("--also-files"),
  json: argv.includes("--json"),
  fixSuggest: argv.includes("--fix-suggest"),
};

const rootArgIdx = argv.indexOf("--root");
if (rootArgIdx >= 0 && argv[rootArgIdx + 1]) opt.root = argv[rootArgIdx + 1];

const PROJECT_ROOT = process.cwd();
const ROOT = path.join(PROJECT_ROOT, opt.root);

// --- Character checks -------------------------------------------------

const ZERO_WIDTH = /[\u200B-\u200D\uFEFF]/; // ZWSP/ZWNJ/ZWJ/BOM
const NBSP = /\u00A0/; // non-breaking space
const ELLIPSIS = /\u2026/; // …
const SMART_QUOTES = /[\u2018\u2019\u201C\u201D\u2032\u2033]/; // ‘ ’ “ ” ′ ″
const FULLWIDTH_PUNCT = /[\uFF08\uFF09\uFF0E\uFF0F\uFF3B\uFF3D\uFF20\uFF5B\uFF5D]/; // （ ） ． ／ ［ ］ ＠ ｛ ｝
const CONTROL = /[\u0000-\u001F\u007F]/; // control chars
const TRAIL_SPACE = /(^\s+|\s+$)/;

// Next.js route folder name "usually safe" chars.
// Allow: letters, digits, dash, underscore, dot, brackets, parentheses, at-sign
// Examples allowed: page.tsx (file), [...slug], [[...slug]], (marketing), @parallel
const SAFE_ASCII = /^[a-zA-Z0-9._\-\[\]\(\)@]+$/;

// Windows reserved characters are also risky in cross-platform repos.
const WINDOWS_RESERVED = /[<>:"/\\|?*]/;

// We *don't* outright ban non-ascii (you might want Chinese folder names),
// but we flag them as "risky" unless you explicitly want to allow.
function hasNonASCII(s) {
  return /[^\x00-\x7F]/.test(s);
}

function normalizeInfo(name) {
  const nfc = name.normalize("NFC");
  const nfd = name.normalize("NFD");
  return { nfc, nfd, changed: nfc !== name };
}

function charDiagnostics(name) {
  const issues = [];

  const { changed } = normalizeInfo(name);
  if (changed) issues.push({ type: "unicode-normalization", detail: "Name changes under NFC normalization" });

  if (CONTROL.test(name)) issues.push({ type: "control-char", detail: "Contains ASCII control characters" });
  if (ZERO_WIDTH.test(name)) issues.push({ type: "zero-width", detail: "Contains zero-width characters" });
  if (NBSP.test(name)) issues.push({ type: "nbsp", detail: "Contains non-breaking space (U+00A0)" });
  if (TRAIL_SPACE.test(name)) issues.push({ type: "leading-trailing-space", detail: "Has leading/trailing whitespace" });

  if (ELLIPSIS.test(name)) issues.push({ type: "ellipsis", detail: "Contains ellipsis (U+2026) — should be '...'" });
  if (SMART_QUOTES.test(name)) issues.push({ type: "smart-quotes", detail: "Contains smart quotes — use ASCII quotes if needed" });
  if (FULLWIDTH_PUNCT.test(name)) issues.push({ type: "fullwidth-punct", detail: "Contains fullwidth punctuation — use ASCII equivalents" });

  if (WINDOWS_RESERVED.test(name)) issues.push({ type: "windows-reserved", detail: "Contains reserved characters (Windows/filesystems)" });

  // Flag if it includes characters outside the usual-safe ASCII set.
  // But allow non-ascii: we warn as risky.
  if (!SAFE_ASCII.test(name)) {
    if (hasNonASCII(name)) {
      issues.push({
        type: "non-ascii",
        detail: "Contains non-ASCII characters (may work, but risky for tooling/URLs).",
      });
    } else {
      issues.push({
        type: "odd-ascii",
        detail: "Contains unusual ASCII characters not in the safe set.",
      });
    }
  }

  return issues;
}

function suggestRenameSegment(seg) {
  let out = seg;

  // Common fixes
  out = out.replace(/\u2026/g, "..."); // … -> ...
  out = out.replace(/\u00A0/g, " "); // NBSP -> space
  out = out.replace(/[\u200B-\u200D\uFEFF]/g, ""); // remove zero-width
  out = out.replace(/[\u2018\u2019]/g, "'"); // smart single quotes -> '
  out = out.replace(/[\u201C\u201D]/g, '"'); // smart double quotes -> "
  out = out.replace(/\uFF08/g, "(").replace(/\uFF09/g, ")"); // （ ） -> ( )
  out = out.replace(/\uFF0E/g, "."); // ． -> .
  out = out.replace(/\uFF3B/g, "[").replace(/\uFF3D/g, "]"); // ［ ］ -> [ ]
  out = out.replace(/\uFF20/g, "@"); // ＠ -> @
  out = out.trim();

  return out;
}

function codepointsPreview(s) {
  const cps = [];
  for (const ch of s) {
    const hex = ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
    cps.push(`U+${hex}`);
  }
  return cps.join(" ");
}

// --- Walk -------------------------------------------------------------

const findings = [];

function walk(dirAbs) {
  let entries;
  try {
    entries = fs.readdirSync(dirAbs, { withFileTypes: true });
  } catch (e) {
    // ignore unreadable dirs
    return;
  }

  for (const ent of entries) {
    const abs = path.join(dirAbs, ent.name);
    const rel = path.relative(PROJECT_ROOT, abs);

    // Scan directory names (route segments)
    if (ent.isDirectory()) {
      const issues = charDiagnostics(ent.name);
      if (issues.length) {
        findings.push({
          kind: "dir",
          name: ent.name,
          relPath: rel,
          codepoints: codepointsPreview(ent.name),
          issues,
          suggested: suggestRenameSegment(ent.name),
        });
      }
      walk(abs);
      continue;
    }

    // Optional: scan file names too
    if (opt.alsoFiles && ent.isFile()) {
      const issues = charDiagnostics(ent.name);
      if (issues.length) {
        findings.push({
          kind: "file",
          name: ent.name,
          relPath: rel,
          codepoints: codepointsPreview(ent.name),
          issues,
          suggested: suggestRenameSegment(ent.name),
        });
      }
    }
  }
}

// Run
if (!fs.existsSync(ROOT)) {
  console.error(`❌ Root not found: ${opt.root} (resolved: ${ROOT})`);
  process.exit(2);
}

walk(ROOT);

// --- Output -----------------------------------------------------------

function printHuman() {
  if (findings.length === 0) {
    console.log(`✅ Route scan OK: no illegal/risky characters under ${opt.root}/`);
    return;
  }

  console.log(`❌ Route scan found ${findings.length} issue(s) under ${opt.root}/\n`);

  for (const f of findings) {
    console.log(`- [${f.kind}] ${f.relPath}`);
    console.log(`  name: "${f.name}"`);
    console.log(`  codepoints: ${f.codepoints}`);
    for (const i of f.issues) {
      console.log(`  • ${i.type}: ${i.detail}`);
    }
    if (f.suggested && f.suggested !== f.name) {
      console.log(`  suggested: "${f.suggested}"`);
      if (opt.fixSuggest && f.kind === "dir") {
        const parent = path.dirname(f.relPath);
        const from = path.join(parent, f.name);
        const to = path.join(parent, f.suggested);
        console.log(`  fix: mv "${from}" "${to}"`);
      }
    }
    console.log("");
  }

  console.log("Tip: after renames, run: rm -rf .next && npm run dev");
}

if (opt.json) {
  console.log(JSON.stringify({ root: opt.root, count: findings.length, findings }, null, 2));
} else {
  printHuman();
}

// Exit code: 0 ok, 1 has issues
process.exit(findings.length ? 1 : 0);

