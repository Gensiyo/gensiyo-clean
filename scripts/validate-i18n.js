// 简化版，只负责检查 JSON 能不能解析
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "public", "locales", "zh");

for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".json"))) {
  const file = path.join(dir, f);
  try {
    JSON.parse(fs.readFileSync(file, "utf-8"));
    console.log(`✅ ${file}`);
  } catch (e) {
    console.error(`❌ ${file} -- ${e.message}`);
  }
}

