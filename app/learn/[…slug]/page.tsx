// app/learn/[...slug]/page.tsx
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnPageContent } from "@/lib/mdx";

function humanize(seg: string) {
  return seg
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());
}

export default async function LearnSlugPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const lang = await getLangFromRequest();
  const { slug = [] } = await params;

  const content = await getLearnPageContent(lang, slug);

  // Title fallback (因为你 mdx.ts 目前 meta 为空)
  const title =
    slug.length === 0 ? "Learn" : humanize(slug[slug.length - 1] ?? "Learn");

  const subtitle =
    slug.length === 0
      ? "Build cognitive foundations."
      : humanize(slug[0] ?? "Learn");

  // back: 若在深层页面，回到 /learn/<section>
  const backHref =
    slug.length >= 2 ? `/learn/${slug[0]}` : "/learn";
  const backLabel =
    slug.length >= 2 ? humanize(slug[0] ?? "Learn") : "Learn";

  return (
    <ContentLayout
      title={title}
      subtitle={subtitle}
      lang={lang}
      html={content.html}
      backHref={backHref}
      backLabel={backLabel}
    />
  );
}

