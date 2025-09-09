// scripts/check-i18n.js
const fs = require("fs");
const path = require("path");

const baseLang = "zh";
const localesDir = path.join(__dirname, "../public/locales");

// 忽略规则：备份/临时文件或非 .json
const ignoreFile = (filename) => {
  if (!filename.endsWith(".json")) return true;
  if (filename.endsWith(".json#")) return true;
  if (filename.endsWith(".save")) return true;
  if (filename.endsWith("~")) return true;
  return false;
};

const isObject = (v) => v && typeof v === "object" && !Array.isArray(v);

function readJsonSafe(file) {
  try {
    const raw = fs.readFileSync(file, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function diffKeys(base, target, prefix = "", missing = [], extra = []) {
  if (isObject(base)) {
    const baseKeys = Object.keys(base);
    const targetKeys = isObject(target) ? Object.keys(target) : [];

    // 缺失
    for (const k of baseKeys) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (!(k in (target || {}))) {
        missing.push(p);
      } else {
        diffKeys(base[k], target[k], p, missing, extra);
      }
    }

    // 多余
    for (const k of targetKeys) {
      if (!(k in base)) {
        const p = prefix ? `${prefix}.${k}` : k;
        extra.push(p);
      }
    }
  }
  return { missing, extra };
}

function fillMissing(base, target) {
  if (!isObject(target)) return base; // 直接用 base 覆盖（极端场景）
  for (const k of Object.keys(base)) {
    if (!(k in target)) {
      target[k] = base[k];
    } else if (isObject(base[k])) {
      target[k] = fillMissing(base[k], target[k]);
    }
  }
  return target;
}

const args = process.argv.slice(2);
const doFix = args.includes("--fix");

const langs = fs
  .readdirSync(localesDir)
  .filter((d) => fs.statSync(path.join(localesDir, d)).isDirectory());

if (!langs.includes(baseLang)) {
  console.error(`[ERROR] 基准语言目录缺失：${baseLang}`);
  process.exit(1);
}

const baseDir = path.join(localesDir, baseLang);
const baseFiles = fs
  .readdirSync(baseDir)
  .filter((f) => !ignoreFile(f))
  .sort();

let hasError = false;

for (const lang of langs) {
  if (lang === baseLang) continue;

  const langDir = path.join(localesDir, lang);
  // 确保目标语言目录存在
  if (!fs.existsSync(langDir)) fs.mkdirSync(langDir, { recursive: true });

  for (const f of baseFiles) {
    const baseFile = path.join(baseDir, f);
    const targetFile = path.join(langDir, f);

    const baseJson = readJsonSafe(baseFile);
    if (!isObject(baseJson)) {
      console.warn(`[WARN] 基准语言无效 JSON: ${baseFile}`);
      continue;
    }

    let targetJson = readJsonSafe(targetFile);
    if (targetJson === null) {
      if (doFix) {
        // 不存在则直接复制
        fs.writeFileSync(targetFile, JSON.stringify(baseJson, null, 2), "utf8");
        console.warn(`⚠️  ${lang}/${f} 不存在，已创建`);
      } else {
        console.error(`❌ ${lang}/${f} 不存在或无效。`);
        hasError = true;
      }
      continue;
    }

    const { missing, extra } = diffKeys(baseJson, targetJson);

    if (missing.length) {
      console.error(`❌ ${lang}/${f} 缺少 ${missing.length} 个 key:`);
      missing.slice(0, 30).forEach((k) => console.error(`   - ${k}`));
      if (missing.length > 30) console.error("   ...");

      if (doFix) {
        targetJson = fillMissing(baseJson, targetJson);
        fs.writeFileSync(targetFile, JSON.stringify(targetJson, null, 2), "utf8");
        console.log(`✅ 已补齐：${lang}/${f}`);
      } else {
        hasError = true;
      }
    }

    if (extra.length) {
      console.warn(`⚠️  ${lang}/${f} 多出 ${extra.length} 个 key（仅提示）`);
    }
  }
}

if (!doFix) {
  if (hasError) {
    console.error("\n❌ 检查发现缺失项。可运行：npm run i18n:fix 进行自动补齐。");
    process.exit(1);
  } else {
    console.log("\n✅ 所有语言文件与基准语言已对齐。");
  }
} else {
  console.log("\n✅ i18n 文件已补齐完成。");
}

