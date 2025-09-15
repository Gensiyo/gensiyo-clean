const fs = require("fs");
const path = require("path");

const BASE = "en";
const DIR = path.join(__dirname, "..", "public", "locales");

function list(nsDir) {
  return fs.readdirSync(nsDir).filter(f => f.endsWith(".json"));
}

const locales = fs.readdirSync(DIR).filter(f => fs.statSync(path.join(DIR, f)).isDirectory());
const baseFiles = list(path.join(DIR, BASE));

for (const locale of locales) {
  if (locale === BASE) continue;
  for (const f of baseFiles) {
    const target = path.join(DIR, locale, f);
    if (!fs.existsSync(target)) {
      fs.copyFileSync(path.join(DIR, BASE, f), target);
      console.log(`📄 created ${locale}/${f}`);
    }
  }
}
console.log("✅ sync done");

