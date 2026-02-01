// app/method/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Method | GENSIYO",
  description:
    "GENSIYO Method: a calm, structured way to think before you act — clarity, responsibility, and reversibility checks.",
};

type Step = {
  title: string;
  desc: string;
  href?: string;
  badge?: string;
};

const steps: Step[] = [
  {
    title: "Before You Begin",
    desc: "Set expectations, prepare time and attention, and avoid impulsive starts.",
    href: "/method/before-you-begin",
    badge: "Start here",
  },
  {
    title: "Decision Checkpoint",
    desc: "Quick triage: urgency, emotional load, reversibility, and cost of being wrong.",
    href: "/mirror",
  },
  {
    title: "Anti-Polarization",
    desc: "Reduce escalation: define boundaries, separate facts from identity, and slow narratives down.",
    href: "/connect",
  },
  {
    title: "Learning Loop",
    desc: "Turn outcomes into improvements: post-action review, bias checks, and skill upgrades.",
    href: "/learn",
  },
];

export default function MethodPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm text-gray-500 dark:text-gray-400">GENSIYO · Method</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          The Method
        </h1>
        <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
          A calm decision framework: fewer impulsive mistakes, less projection, more
          responsibility — and better long-term outcomes.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/method/before-you-begin"
            className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-gray-100 dark:text-gray-900"
          >
            Begin
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            Home
          </Link>
        </div>
      </header>

      <section className="grid gap-4">
        {steps.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50">
                  {s.title}
                </h2>
                <p className="mt-2 text-gray-700 dark:text-gray-300">{s.desc}</p>
              </div>

              {s.badge ? (
                <span className="shrink-0 rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-700 dark:border-gray-800 dark:text-gray-300">
                  {s.badge}
                </span>
              ) : null}
            </div>

            {s.href ? (
              <div className="mt-4">
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-900"
                >
                  Open <span aria-hidden="true">→</span>
                </Link>
              </div>
            ) : null}
          </div>
        ))}
      </section>

      <footer className="mt-12 text-sm text-gray-500 dark:text-gray-400">
        Tip: If you feel rushed, angry, or euphoric, don’t “push through”. Pause first.
      </footer>
    </main>
  );
}

