const fs = require("fs");
const path = require("path");

const langs = ["en", "zh", "de"];
const base = path.join(__dirname, "../public/locales");

function flatten(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" ? flatten(v, prefix + k + ".") : [prefix + k]
  );
}

// 以英文 common.json 作为基准
const ref = JSON.parse(fs.readFileSync(path.join(base, "en/common.json"), "utf8"));
const refKeys = flatten(ref);

for (const lang of langs) {
  if (lang === "en") continue;
  const targetPath = path.join(base, lang, "common.json");
  if (!fs.existsSync(targetPath)) {
    console.log(`❌ Missing file for ${lang}: ${targetPath}`);
    continue;
  }

  const target = JSON.parse(fs.readFileSync(targetPath, "utf8"));
  const keys = flatten(target);

  const missing = refKeys.filter((k) => !keys.includes(k));
  const extra = keys.filter((k) => !refKeys.includes(k));

  console.log(`\n=== ${lang} ===`);
  if (missing.length) console.log("⚠️ Missing:", missing);
  if (extra.length) console.log("⚠️ Extra:", extra);
  if (!missing.length && !extra.length) console.log("✔ All good!");
}

