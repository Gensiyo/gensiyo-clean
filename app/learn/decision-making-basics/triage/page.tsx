import { getLangFromRequest } from "@/lib/lang";
import { getLearnDecisionBasicsContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function TriagePage() {
  const lang = await getLangFromRequest();
  const content = await getLearnDecisionBasicsContent("triage", lang);

  return (
    <MDXPage
      title="Triage"
      subtitle={`Decision-Making Basics · Language: ${lang.toUpperCase()}`}
      html={content.html}
    />
  );
}

