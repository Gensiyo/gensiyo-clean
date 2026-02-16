// app/learn/cognitive-hygiene/metacognition/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnCognitiveHygieneContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function MetacognitionPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnCognitiveHygieneContent("metacognition", lang);

  return (
    <div>
      <MDXPage title="Metacognition" subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />
      <div className="mx-auto max-w-3xl px-6 pb-10 flex gap-4 text-sm opacity-80">
        <Link className="underline underline-offset-4" href="/learn/cognitive-hygiene/attention">← Attention</Link>
        <Link className="underline underline-offset-4" href="/learn/cognitive-hygiene/decision">Next: Decision →</Link>
      </div>
    </div>
  );
}

