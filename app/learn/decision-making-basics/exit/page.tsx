import { getLangFromRequest } from "@/lib/lang";
import { getLearnDecisionBasicsContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function ExitPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnDecisionBasicsContent("exit", lang);

  return (
    <MDXPage
      title="Exit"
      subtitle={`Decision-Making Basics · Language: ${lang.toUpperCase()}`}
      html={content.html}
    />
  );
}

