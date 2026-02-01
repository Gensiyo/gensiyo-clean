// app/learn/cognitive-hygiene/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cognitive Hygiene | GENSIYO Learn",
  description:
    "A practical checklist for keeping attention, judgment, and decision-making clean under noise and pressure.",
};

export default function CognitiveHygienePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm text-gray-500 dark:text-gray-400">GENSIYO Learn</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Cognitive Hygiene
        </h1>
        <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
          Think of it like “mental handwashing”: small habits that reduce bias,
          prevent panic decisions, and keep your judgment stable.
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            1) Attention hygiene
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>Mute high-arousal feeds before important decisions.</li>
            <li>Separate “signal intake” from “decision time”.</li>
            <li>Stop scrolling when you notice urgency or anger.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            2) Information hygiene
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>Ask: What would falsify this claim?</li>
            <li>Prefer primary sources over screenshots and summaries.</li>
            <li>Track incentives: who benefits if you believe this?</li>
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            3) Decision hygiene
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>Delay irreversible actions (24h rule if possible).</li>
            <li>Write down the cost you are willing to pay.</li>
            <li>Check: am I optimizing for truth or for comfort?</li>
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            4) Emotional hygiene
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>Label the emotion precisely (not “bad”, but “threatened”).</li>
            <li>Lower arousal first, then reason.</li>
            <li>Don’t decide to “teach someone a lesson”.</li>
          </ul>
        </div>
      </section>

      <footer className="mt-12 flex items-center justify-between gap-4 border-t border-gray-200 pt-6 text-sm dark:border-gray-800">
        <Link
          href="/learn"
          className="text-gray-700 hover:underline dark:text-gray-300"
        >
          ← Back to Learn
        </Link>
        <Link
          href="/learn/biases/survivorship"
          className="text-gray-700 hover:underline dark:text-gray-300"
        >
          Next: Survivorship bias →
        </Link>
      </footer>
    </main>
  );
}

