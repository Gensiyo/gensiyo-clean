// app/learn/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn | GENSIYO",
  description:
    "GENSIYO Learn — bite-sized modules for cognitive clarity, decision hygiene, and skill growth.",
};

type Card = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

const cards: Card[] = [
  {
    title: "Cognitive Hygiene",
    desc: "Small habits that keep attention and judgment clean under noise and pressure.",
    href: "/learn/cognitive-hygiene",
    badge: "Starter",
  },
  {
    title: "Biases",
    desc: "A practical map of common thinking traps and how to counter them.",
    href: "/learn/biases",
  },
  {
    title: "Decision Discipline",
    desc: "Make irreversible decisions slower, clearer, and more accountable.",
    href: "/learn/decision-discipline",
  },
];

export default function LearnPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm text-gray-500 dark:text-gray-400">GENSIYO</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Learn
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-700 dark:text-gray-300">
          Structured learning for cognitive clarity: reduce noise, spot bias,
          and build decision stability.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
                {c.title}
              </h2>
              {c.badge ? (
                <span className="rounded-full border border-gray-200 px-2 py-0.5 text-xs text-gray-600 dark:border-gray-800 dark:text-gray-300">
                  {c.badge}
                </span>
              ) : null}
            </div>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{c.desc}</p>
            <p className="mt-5 text-sm text-gray-600 group-hover:underline dark:text-gray-400">
              Open →
            </p>
          </Link>
        ))}
      </section>

      <footer className="mt-12 border-t border-gray-200 pt-6 text-sm dark:border-gray-800">
        <Link
          href="/"
          className="text-gray-700 hover:underline dark:text-gray-300"
        >
          ← Back to Home
        </Link>
      </footer>
    </main>
  );
}

