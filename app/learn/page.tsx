// app/learn/page.tsx

import Link from "next/link";
import { getLangFromRequest } from "@/lib/lang";
import { getLearnIndexContent } from "@/lib/mdx";
import MDXPage from "@/components/MDXPage";
import LearnContextBanner from "@/components/learn/LearnContextBanner";

type Tile = {
  title: string;
  desc: string;
  href: string;
};

/* -----------------------------
   Clickable tile (NO nested links)
------------------------------ */
function TileCard({ title, desc, href }: Tile) {
  return (
    <Link
      href={href}
      className="block rounded-xl border p-5 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
        </div>
        <span className="text-sm opacity-60">→</span>
      </div>
    </Link>
  );
}

/* =============================
   Learn Page
============================= */

export default async function LearnPage() {
  const lang = await getLangFromRequest();
  const content = await getLearnIndexContent(lang);

  const tiles: Tile[] = [
    {
      title: "Biases",
      desc: "How systematic distortions survive intelligence and good intentions.",
      href: "/learn/biases",
    },
    {
      title: "Cognitive Hygiene",
      desc: "Protect attention and awareness before decisions are made.",
      href: "/learn/cognitive-hygiene",
    },
    {
      title: "Cognitive Economy",
      desc: "A navigation map for stability, insight, and decision freedom — not a course.",
      href: "/learn/cognitive-economy",
    },
    <ContentLayout ...>
  <LearnContextBanner />
</ContentLayout>  
  {
      title: "Decision-Making Basics",
      desc: "Minimum viable structure before irreversible choices.",
      href: "/learn/decision-making-basics",
    },
    {
      title: "Becoming Yourself",
      desc: "Stability, boundary, and capability as preconditions of autonomy.",
      href: "/learn/become-yours",
    },
  ];

  return (
    <div>
      {/* Intro MDX */}
      <MDXPage
        title="Learn"
        subtitle={`Language: ${lang.toUpperCase()}`}
        html={content.html}
      />

      <main className="mx-auto max-w-3xl px-6 pb-10 space-y-6">

        {/* =====================
           Core Learning Paths
        ====================== */}
        <section className="grid gap-3 sm:grid-cols-2">
          {tiles.map((t) => (
            <TileCard key={t.href} {...t} />
          ))}
        </section>

        {/* =====================
           FOUNDATION (NEW)
        ====================== */}
        <section className="rounded-xl border p-5 space-y-3">
          <h2 className="text-base font-semibold">
            Foundation · Irreversible Harm
          </h2>

          <p className="text-sm opacity-80">
            Before improving decisions, understand what must never be destroyed.
            Some losses cannot be repaired by effort, apology, or time.
          </p>

          <Link
            href="/learn/foundations/irreversible-harm"
            className="inline-block rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            What Is Irreversible Harm →
          </Link>
        </section>

        {/* =====================
           Cognitive Hygiene Loop
        ====================== */}
        <section className="rounded-xl border p-5 space-y-3">
          <h2 className="text-base font-semibold">
            Cognitive Hygiene · Loop
          </h2>

          <p className="text-sm opacity-80">
            Protect attention and awareness before decisions happen.
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/learn/cognitive-hygiene/attention"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Attention →
            </Link>

            <Link
              href="/learn/cognitive-hygiene/metacognition"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Metacognition →
            </Link>

            <Link
              href="/learn/cognitive-hygiene/decision"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Decision →
            </Link>
          </div>
        </section>

        {/* =====================
           Becoming Yourself
        ====================== */}
        <section className="rounded-xl border p-5 space-y-3">
          <h2 className="text-base font-semibold">
            Becoming Yourself
          </h2>

          <p className="text-sm opacity-80">
            Identity follows stability. Boundary and capability enable autonomy.
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/learn/become-yours/identity"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Identity →
            </Link>

            <Link
              href="/learn/become-yours/boundary"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Boundary →
            </Link>

            <Link
              href="/learn/become-yours/capability"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Capability →
            </Link>

            <Link
              href="/learn/become-yours/metrics"
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              CSI · II · DFL →
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}

