// app/learn/cognitive-hygiene/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnCognitiveHygieneIndexContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function CognitiveHygieneIndexPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnCognitiveHygieneIndexContent(lang);

  return (
    <div>
      <MDXPage
        title="Cognitive Hygiene"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      <div className="mx-auto max-w-3xl px-6 pb-10">
        <div className="grid gap-3 sm:grid-cols-3">
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition" href="/learn/cognitive-hygiene/attention">
            Attention →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition" href="/learn/cognitive-hygiene/metacognition">
            Metacognition →
          </Link>
          <Link className="rounded-lg border p-4 hover:bg-black/5 dark:hover:bg-white/10 transition" href="/learn/cognitive-hygiene/decision">
            Decision →
          </Link>
        </div>

        <div className="mt-6 text-sm opacity-75">
          <Link className="underline underline-offset-4" href="/learn">Back to Learn</Link>
        </div>
      </div>
    </div>
  );
}

