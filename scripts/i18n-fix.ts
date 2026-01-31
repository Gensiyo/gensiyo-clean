import fs from "fs";
import path from "path";

const LOCALES_DIR = path.join(__dirname, "../public/locales");
const BASE_LANG = "en";
const TARGET_LANGS = ["zh", "de"]; // 需要补齐的语言

const FILES = ["common.json"]; // 如有 header.json/footer.json，继续加进来

// 扁平化：{ a: { b: "x" } } -> { "a.b": "x" }
function flatten(obj: any, prefix = ""): Record<string, any> {
  const out: Record<string, any> = {};
  Object.entries(obj || {}).forEach(([k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v, key));
    } else {
      out[key] = v;
    }
  });
  return out;
}

// 还原成嵌套对象
function unflatten(flat: Record<string, any>): any {
  const out: any = {};
  for (const [flatKey, value] of Object.entries(flat)) {
    const parts = flatKey.split(".");
    let cur = out;
    parts.forEach((p, i) => {
      if (i === parts.length - 1) {
        cur[p] = value;
      } else {
        cur[p] = cur[p] ?? {};
        cur = cur[p];
      }
    });
  }
  return out;
}

function sortKeysDeep(obj: any): any {
  if (Array.isArray(obj)) return obj.map(sortKeysDeep);
  if (obj && typeof obj === "object") {
    const sorted: any = {};
    Object.keys(obj)
      .sort((a, b) => a.localeCompare(b))
      .forEach((k) => (sorted[k] = sortKeysDeep(obj[k])));
    return sorted;
  }
  return obj;
}

function readJson(p: string) {
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function writeJson(p: string, data: any) {
  const sorted = sortKeysDeep(data);
  const json = JSON.stringify(sorted, null, 2) + "\n";
  // 备份
  if (fs.existsSync(p)) fs.copyFileSync(p, p + ".bak");
  fs.writeFileSync(p, json, "utf8");
}

function ensureDir(p: string) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

function fixOneFile(file: string) {
  const basePath = path.join(LOCALES_DIR, BASE_LANG, file);
  const baseJson = readJson(basePath);
  const baseFlat = flatten(baseJson);

  for (const lang of TARGET_LANGS) {
    const targetDir = path.join(LOCALES_DIR, lang);
    ensureDir(targetDir);
    const targetPath = path.join(targetDir, file);
    const targetJson = readJson(targetPath);
    const targetFlat = flatten(targetJson);

    let changed = false;

    // 补齐缺失键：用英文值占位
    for (const [k, v] of Object.entries(baseFlat)) {
      if (!(k in targetFlat)) {
        targetFlat[k] = v;
        changed = true;
      }
    }

    // 可选：删除目标里“多余的键”（不在英文里）
    // for (const k of Object.keys(targetFlat)) {
    //   if (!(k in baseFlat)) {
    //     delete targetFlat[k];
    //     changed = true;
    //   }
    // }

    if (changed) {
      const fixed = unflatten(targetFlat);
      writeJson(targetPath, fixed);
      console.log(`✔ Fixed ${lang}/${file}`);
    } else {
      console.log(`✓ OK    ${lang}/${file}`);
    }
  }
}

function main() {
  for (const file of FILES) {
    console.log(`\n==> ${file}`);
    fixOneFile(file);
  }
  console.log("\nDone.");
}

main();

