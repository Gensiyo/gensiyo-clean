// app/learn/[...slug]/page.tsx
import { notFound } from "next/navigation";
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnPageContent } from "@/lib/mdx";
import LearnContextBanner from "@/components/learn/LearnContextBanner";

export default async function LearnSlugPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const p = await params;
  const slug = p.slug ?? [];
  if (slug.length === 0) return notFound();

  const lang = await getLangFromRequest();
  const content = await getLearnPageContent(lang, slug);

return (
  <ContentLayout
    title={content.meta.title ?? slug[slug.length - 1]}
    subtitle={content.meta.subtitle ?? null}
    lang={lang}
    html={content.html}
    backHref="/learn"
    backLabel="Learn"
  >
    <LearnContextBanner />
  </ContentLayout>
);
}

