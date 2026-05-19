"use client";

// app/method/c3r/[slug]/page.tsx
import { notFound } from "next/navigation";
import ContentLayout from "@/components/ContentLayout";
import { useLang } from "@/lib/lang/clientLang";
import { getMethodC3RContent } from "@/lib/mdx";
import C3RContextBar from "@/components/method/C3RContextBar";
import CognitiveModeBanner from "@/components/method/CognitiveModeBanner";

const ALLOWED = new Set(["calm", "clarity", "cost", "repairability"]);

function titleCase(s: string) {
  return s.slice(0, 1).toUpperCase() + s.slice(1);
}

export default async function MethodC3RSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await params;
  const slug = p.slug;

  if (!slug || !ALLOWED.has(slug)) return notFound();

  const lang = await useLang();
  const content = await getMethodC3RContent(slug as any, lang);

  return (
    <ContentLayout
      title={content.meta.title ?? titleCase(slug)}
      subtitle={content.meta.subtitle ?? "C³R"}
      lang={lang}
      html={content.html}
      backHref="/method"
      backLabel="Method"
    >
     <CognitiveModeBanner sp={sp} />
      {/* ✅ Calm context (reads URL state) */}
      <C3RContextBar lang={lang as any} currentSlug={slug} />
    </ContentLayout>
  );
}

