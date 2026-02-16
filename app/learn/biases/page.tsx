// app/learn/biases/page.tsx
import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnBiasesIndexContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";

export default async function BiasesPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnBiasesIndexContent(lang);

  return (
    <div>
      <MDXPage title="Biases" subtitle={`Language: ${lang.toUpperCase()}`} html={content.html} />

      <div className="mx-auto max-w-3xl px-6 pb-10 space-y-6">
        <section className="rounded-xl border p-5 space-y-3">
          <h2 className="text-base font-semibold">Survivorship Bias</h2>
          <p className="text-sm opacity-80">
            A 3-layer walkthrough (frozen). Read in order.
          </p>

          <div className="grid gap-2 sm:grid-cols-3">
            <Link
              href="/learn/biases/survivorship/layer-1"
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Layer 1 →
            </Link>
            <Link
              href="/learn/biases/survivorship/layer-2"
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Layer 2 →
            </Link>
            <Link
              href="/learn/biases/survivorship/layer-3"
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Layer 3 →
            </Link>
          </div>
        </section>

        <div className="text-sm opacity-75">
          <Link className="underline underline-offset-4" href="/learn">
            ← Back to Learn
          </Link>
        </div>
      </div>
    </div>
  );
}

