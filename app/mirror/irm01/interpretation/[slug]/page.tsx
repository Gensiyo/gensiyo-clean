import { notFound } from "next/navigation";
import { getLangFromRequest } from "@/lib/lang";
import { getIRM01InterpretationContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

const allowed = ["pace", "alignment", "reversibility", "polarization", "gate"] as const;
type Slug = (typeof allowed)[number];

export default async function IRM01InterpretationSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!allowed.includes(slug as Slug)) return notFound();

  const lang = await getLangFromRequest();
  const content = await getIRM01InterpretationContent(slug as Slug, lang);

  return <MDXPage title={`IRM-01 · ${slug}`} subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />;
}

