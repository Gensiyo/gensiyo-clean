"use client";

// app/for-organizations/why-consensus-fails/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import { getContent } from "@/lib/mdx";
import ContentLayout from "@/components/ContentLayout";

export default async function WhyConsensusFailsPage() {
  const lang = await useLang();

  // ✅ 读取：src/content/for-organizations/why-consensus-fails/index.{lang}.md
  const content = await getContent(["for-organizations", "why-consensus-fails"], lang);

  return (
    <ContentLayout
      title={content.meta.title ?? "Why Consensus Fails Without Protected Questioning"}
      subtitle={content.meta.subtitle ?? null}
      lang={lang}
      html={content.html}
      backHref="/for-organizations"
      backLabel="For Organizations"
    />
  );
}

