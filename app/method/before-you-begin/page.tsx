// app/method/before-you-begin/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Before You Begin | GENSIYO Method",
  description:
    "A short setup page for the GENSIYO Method: expectations, what you need, and how to get the best results.",
};

export default function BeforeYouBeginPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm text-gray-500 dark:text-gray-400">GENSIYO · Method</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Before You Begin
        </h1>
        <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
          This is a lightweight entry page to help you start with the Method
          calmly and consistently.
        </p>
      </header>

      <section className="space-y-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            What you need
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>10–15 minutes of uninterrupted time</li>
            <li>Willingness to slow down before big decisions</li>
            <li>A place to note conclusions (journal / notes app)</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            What to expect
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li>No hype — the goal is clarity, not excitement.</li>
            <li>Small steps — you can stop anytime and resume later.</li>
            <li>Accountability — decisions include owning consequences.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
            Start here
          </h2>
          <p className="mt-3 text-gray-700 dark:text-gray-300">
            If you’re preparing for an important choice, begin with a short
            checkpoint to reduce impulsive risk.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/method"
              className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Go to Method
            </Link>
            <Link
              href="/learn"
              className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Go to Learn
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-900"
            >
              Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

