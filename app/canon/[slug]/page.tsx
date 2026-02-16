import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";

type Locale = "en" | "de" | "zh";

// 你可以替换为自己项目的语言获取方式
function getLocale(): Locale {
  const c = cookies();
  const v = c.get("locale")?.value || c.get("lang")?.value || "en";
  if (v.startsWith("de")) return "de";
  if (v.startsWith("zh")) return "zh";
  return "en";
}

function readCanonMd(slug: string, locale: Locale) {
  const base = path.join(process.cwd(), "src", "content", "canon");
  const file = path.join(base, `${slug}.${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

export default async function CanonDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = getLocale();

  // slug 允许 "canonical-silence" 这种
  const doc = readCanonMd(slug, locale);
  if (!doc) return notFound();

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

