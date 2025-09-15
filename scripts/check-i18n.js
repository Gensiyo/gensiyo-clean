const fs = require("fs");
const path = require("path");

const localesDir = path.join(__dirname, "../public/locales");
const langs = ["zh", "en", "de"];
const targetFile = "common.json";

// 读取 JSON
function loadJson(lang) {
  const file = path.join(localesDir, lang, targetFile);
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch (err) {
    console.error(`❌ Failed to load ${file}:`, err.message);
    process.exit(1);
  }
}

// 提取 key 结构（递归）
function extractKeys(obj, prefix = "") {
  let keys = [];
  for (const key in obj) {
    const value = obj[key];
    const pathKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && !Array.isArray(value)) {
      keys = keys.concat(extractKeys(value, pathKey));
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => {
        if (typeof v === "object") {
          keys = keys.concat(extractKeys(v, `${pathKey}[${i}]`));
        } else {
          keys.push(`${pathKey}[${i}]`);
        }
      });
    } else {
      keys.push(pathKey);
    }
  }
  return keys;
}

// 主函数
function main() {
  const allKeys = {};
  langs.forEach((lang) => {
    const json = loadJson(lang);
    allKeys[lang] = extractKeys(json);
  });

  const baseLang = langs[0];
  const baseKeys = allKeys[baseLang];
  let ok = true;

  langs.forEach((lang) => {
    const missing = baseKeys.filter((k) => !allKeys[lang].includes(k));
    const extra = allKeys[lang].filter((k) => !baseKeys.includes(k));
    if (missing.length || extra.length) {
      console.log(`⚠️  ${lang}/common.json 有差异:`);
      if (missing.length) console.log("  缺失:", missing);
      if (extra.length) console.log("  多余:", extra);
      ok = false;
    }
  });

  if (ok) {
    console.log("✅ All i18n structures are consistent across zh/en/de.");
  } else {
    process.exit(1);
  }
}

main();

