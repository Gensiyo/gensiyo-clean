// app/learn/cognitive-hygiene/attention/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnCognitiveHygieneContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function AttentionPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnCognitiveHygieneContent("attention", lang);

  return (
    <div>
      <MDXPage title="Attention" subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />
      <div className="mx-auto max-w-3xl px-6 pb-10 flex gap-4 text-sm opacity-80">
        <Link className="underline underline-offset-4" href="/learn/cognitive-hygiene">← Cognitive Hygiene</Link>
        <Link className="underline underline-offset-4" href="/learn/cognitive-hygiene/metacognition">Next: Metacognition →</Link>
      </div>
    </div>
  );
}

