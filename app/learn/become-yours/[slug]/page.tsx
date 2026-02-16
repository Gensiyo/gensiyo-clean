import { notFound } from "next/navigation";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnBecomeYoursContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function BecomeYoursSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== "identity" && slug !== "boundary" && slug !== "capability") return notFound();

  const lang = await getLangFromRequest();
  const content = await getLearnBecomeYoursContent(slug, lang);

  return (
    <MDXPage
      title={`Becoming Yourself · ${slug}`}
      subtitle={`Language: ${lang.toUpperCase()}`}
      html={content.html}
    />
  );
}

