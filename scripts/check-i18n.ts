import fs from "fs";
import path from "path";

const langs = ["en", "zh", "de"];
const base = path.join(__dirname, "../public/locales");

// 把 JSON 对象展开成扁平 key 列表，比如 { a: { b: "x" } } → ["a.b"]
function flatten(obj: any, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "object" && v !== null
      ? flatten(v, prefix + k + ".")
      : [prefix + k]
  );
}

// 以英文 common.json 为基准
const refPath = path.join(base, "en/common.json");
if (!fs.existsSync(refPath)) {
  console.error("❌ Missing base file:", refPath);
  process.exit(1);
}

const ref = JSON.parse(fs.readFileSync(refPath, "utf8"));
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

