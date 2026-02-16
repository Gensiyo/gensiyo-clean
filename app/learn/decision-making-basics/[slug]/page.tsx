import { getLangFromRequest } from "@/lib/lang";
import { getLearnDecisionBasicsContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function DecisionBasicsDetail({
  params,
}: {
  params: { slug: "triage" | "exit" };
}) {
  const lang = await getLangFromRequest();
  const content = await getLearnDecisionBasicsContent(params.slug, lang);

  return (
    <MDXPage
      title="Decision-Making Basics"
      subtitle={params.slug}
      html={content.html}
    />
  );
}

