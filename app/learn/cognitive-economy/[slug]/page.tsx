// app/learn/cognitive-economy/[slug]/page.tsx
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnPageContent } from "@/lib/mdx";

export default async function CognitiveEconomyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await params;
  const slug = p.slug;

  const lang = await getLangFromRequest();

  // ✅ 直接复用通用读取器（不用 getLearnCognitiveEconomyContent）
  const content = await getLearnPageContent(lang, ["cognitive-economy", slug]);

  return (
    <ContentLayout
      title={content.meta.title ?? "Cognitive Economy"}
      subtitle={content.meta.subtitle ?? slug.replaceAll("-", " ")}
      lang={lang}
      html={content.html}
      backHref="/learn/cognitive-economy"
      backLabel="Cognitive Economy"
    />
  );
}

