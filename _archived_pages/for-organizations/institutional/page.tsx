"use client";

// app/for-organizations/institutional/page.tsx
import { useLang } from "@/lib/lang/clientLang";
import { getContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import InstitutionalMap from "@/components/for-organizations/InstitutionalMap";

export default async function InstitutionalLandingPage() {
  const lang = await useLang();

  // ✅ 读取冻结稿：src/content/for-organizations/institutional/index.{lang}.md
  const content = await getContent(["for-organizations", "institutional"], lang);

  return (
    <div>
      <MDXPage
        title="For Organizations"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      {/* 视觉结构图（第二层） */}
      <div className="mx-auto max-w-3xl px-6 pb-16">
        <InstitutionalMap lang={lang} />
      </div>
    </div>
  );
}

