// scripts/check-i18n-footer.js
const fs = require("fs");
const path = require("path");

const localesDir = path.join(__dirname, "../public/locales");
const langs = ["zh", "en", "de"];
const targetFile = "common.json";

function loadJson(lang) {
  const file = path.join(localesDir, lang, targetFile);
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch (err) {
    console.error(`❌ Failed to load ${file}:`, err.message);
    process.exit(1);
  }
}

function getFooterKeys(obj) {
  if (!obj.footer) return [];
  const keys = [];
  keys.push("brand", "legal");
  if (Array.isArray(obj.footer.columns)) {
    obj.footer.columns.forEach((col, i) => {
      keys.push(`col${i}.title`);
      if (Array.isArray(col.items)) {
        col.items.forEach((item, j) => {
          keys.push(`col${i}.item${j}.label`);
          keys.push(`col${i}.item${j}.href`);
        });
      }
    });
  }
  return keys;
}

function main() {
  const allKeys = {};
  langs.forEach((lang) => {
    const json = loadJson(lang);
    allKeys[lang] = getFooterKeys(json);
  });

  // 找出差异
  const baseKeys = allKeys[langs[0]];
  let ok = true;

  langs.forEach((lang) => {
    const missing = baseKeys.filter((k) => !allKeys[lang].includes(k));
    const extra = allKeys[lang].filter((k) => !baseKeys.includes(k));
    if (missing.length || extra.length) {
      console.log(`⚠️  ${lang}/common.json footer 不一致:`);
      if (missing.length) console.log("  缺失:", missing);
      if (extra.length) console.log("  多余:", extra);
      ok = false;
    }
  });

  if (ok) {
    console.log("✅ All footer structures are consistent across zh/en/de.");
  } else {
    process.exit(1);
  }
}

main();

