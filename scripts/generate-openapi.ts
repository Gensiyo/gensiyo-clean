// ts-node scripts/generate-openapi.ts
import { writeFileSync, mkdirSync } from "fs";
import { createOpenApiDocument } from "../src/lib/openapi";

const doc = createOpenApiDocument();
mkdirSync("public/api", { recursive: true });
writeFileSync("public/api/openapi.json", JSON.stringify(doc, null, 2));
console.log("✅ Generated public/api/openapi.json");

