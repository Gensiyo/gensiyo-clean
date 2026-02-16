// app/for-organizations/[...slug]/page.tsx

import { notFound } from "next/navigation";
import ContentLayout from "@/components/ContentLayout";
import { getLangFromRequest } from "@/lib/lang";
import { getForOrganizationsPageContent } from "@/lib/mdx";

export default async function ForOrganizationsSlugPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const p = await params;
  const slug = p.slug ?? [];

  if (slug.length === 0) {
    return notFound();
  }

  const lang = await getLangFromRequest();

  const content = await getForOrganizationsPageContent(lang, slug);

  return (
    <ContentLayout
      title={content.meta.title ?? slug[slug.length - 1]}
      subtitle={content.meta.subtitle ?? null}
      lang={lang}
      html={content.html}
      backHref="/for-organizations"
      backLabel="For Organizations"
    />
  );
}

