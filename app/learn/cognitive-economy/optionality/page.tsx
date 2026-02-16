import { getLangFromRequest } from "@/lib/lang";
import { getLearnCognitiveEconomyContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function OptionalityPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnCognitiveEconomyContent("optionality", lang);

  return (
    <MDXPage
      title="Optionality"
      subtitle={`Cognitive Economy · Language: ${lang.toUpperCase()}`}
      html={content.html}
    />
  );
}

