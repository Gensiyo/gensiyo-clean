"use client";

// app/for-organizations/implementation-framework/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import { getContent } from "@/lib/mdx";
import ContentLayout from "@/components/ContentLayout";

export default async function ImplementationFrameworkPage() {
  const lang = await useLang();

  const content = await getContent(
    ["for-organizations", "implementation-framework"],
    lang
  );

  return (
    <ContentLayout
      title={content.meta.title ?? "Implementation Framework"}
      subtitle={content.meta.subtitle ?? null}
      lang={lang}
      html={content.html}
      backHref="/for-organizations"
      backLabel="For Organizations"
    />
  );
}

