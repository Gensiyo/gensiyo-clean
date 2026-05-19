"use client";

// app/about/integrity/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import ContentLayout from "@/components/ContentLayout";
import { getContent } from "@/lib/mdx";

export default async function IntegrityPage() {
  const lang = await useLang();

  // 读取：src/content/about/integrity/index.{lang}.md
  const content = await getContent(["about", "integrity"], lang);

  return (
    <ContentLayout
      title="GENSIYO 1.0 — Structural Integrity Statement"
      subtitle={`Language: ${lang.toUpperCase()}`}
      lang={lang}
      html={content.html}
      backHref="/about"
      backLabel="About"
    />
  );
}

