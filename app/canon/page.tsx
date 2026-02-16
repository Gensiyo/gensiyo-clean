import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { cookies } from "next/headers";

type Locale = "en" | "de" | "zh";

function getLocale(): Locale {
  const c = cookies();
  const v = c.get("locale")?.value || c.get("lang")?.value || "en";
  if (v.startsWith("de")) return "de";
  if (v.startsWith("zh")) return "zh";
  return "en";
}

function readIndex(locale: Locale) {
  const base = path.join(process.cwd(), "src", "content", "canon");
  const file = path.join(base, `index.${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

export default async function CanonIndexPage() {
  const locale = getLocale();
  const doc = readIndex(locale);

  if (!doc) {
    // 没有 index 的话，也可以退化成简单导航页
    return (
      <main className="mx-auto max-w-2xl px-6 py-24">
        <h1 className="text-2xl font-semibold tracking-tight">Canon</h1>
      </main>
    );
  }

  const html = marked.parse(doc.content);

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      {doc.data?.title ? (
        <h1 className="text-2xl font-semibold tracking-tight">
          {String(doc.data.title)}
        </h1>
      ) : null}

      <article
        className="prose prose-invert mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: html as string }}
      />
    </main>
  );
}

