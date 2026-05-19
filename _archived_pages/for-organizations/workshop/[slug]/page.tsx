"use client";

import { notFound } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { readMarkdown } from "@/lib/mdx";
import path from "path";

const ALLOWED = ["overview", "structure", "modules", "outcomes"] as const;

export default async function WorkshopPage({ params }: { params: { slug: string } }) {
  if (!ALLOWED.includes(params.slug as any)) notFound();

  const lang = await useLang();
  const file = path.join(
    process.cwd(),
    "src/content/org/workshop",
    `${params.slug}.${lang}.md`
  );

  const content = await readMarkdown(file);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">{content.meta?.title}</h1>
        {content.meta?.subtitle && (
          <p className="opacity-80">{content.meta.subtitle}</p>
        )}
      </header>

      <article
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: content.html }}
      />
    </main>
  );
}

