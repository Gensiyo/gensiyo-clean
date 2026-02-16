import { getLangFromRequest } from "@/lib/lang";
import { getLearnCognitiveEconomyContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function ThinkingGDPPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnCognitiveEconomyContent("thinking-gdp", lang);

  return (
    <MDXPage
      title="Thinking GDP"
      subtitle={`Cognitive Economy · Language: ${lang.toUpperCase()}`}
      html={content.html}
    />
  );
}

