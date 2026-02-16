// src/components/mirror/IRM01CheckClient.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import type { IRM01Dict } from "@/lib/i18n/mirror-irm01";

type Answer = 0 | 1;

export default function IRM01CheckClient({ t }: { t: IRM01Dict }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const total = t.questions.length;
  const current = t.questions[step];
  const answeredCount = Object.keys(answers).length;

function format(tpl: string, vars: Record<string, string | number>) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
  function setAnswer(a: Answer) {
    const next = { ...answers, [current.id]: a };
    setAnswers(next);

    if (step < total - 1) {
      setStep(step + 1);
      return;
    }

    const payload = encodeURIComponent(JSON.stringify(next));
    window.location.href = `/mirror/irm-01/result?a=${payload}`;
  }

  function back() {
    setStep(Math.max(0, step - 1));
  }

  function pause() {
    window.location.href = "/mirror";
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-xl font-semibold">{t.title}</h1>
        <p className="text-sm opacity-70">{t.statusOnly}</p>

        <div className="flex items-center justify-between text-xs opacity-60">
          <span>{t.step(step + 1, total)}</span>
          <span>{t.answered(answeredCount)}</span>
        </div>

        <div className="h-1.5 rounded-full border overflow-hidden">
          <div
            className="h-full bg-black/10 dark:bg-white/10"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          />
        </div>
      </header>

      <section className="rounded-2xl border p-6 space-y-6">
        <p className="text-base">{current.text}</p>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setAnswer(1)}
            className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t.yes}
          </button>

          <button
            onClick={() => setAnswer(0)}
            className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t.no}
          </button>

          <button
            onClick={pause}
            className="rounded-md border px-4 py-2 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            {t.pause}
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={back}
            disabled={step === 0}
            className="text-sm opacity-70 disabled:opacity-30 underline underline-offset-4"
          >
            {t.back}
          </button>

          <Link
            href="/learn/foundations/irreversible-harm"
            className="text-sm opacity-70 underline underline-offset-4"
          >
            {t.whatIsIrreversible}
          </Link>
        </div>
      </section>

      <Link href="/mirror" className="text-sm opacity-70 underline underline-offset-4">
        {t.exit}
      </Link>
    </main>
  );
}

