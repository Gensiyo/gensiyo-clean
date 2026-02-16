"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { IRM03Dict } from "@/lib/i18n/mirror-irm03";

function format(tpl: string, vars: Record<string, string | number>) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

type Props = { t: IRM03Dict };

type B1 = "yes_easy" | "maybe_cost" | "no_locked";
type B2 = "no_pressure" | "some_expectation" | "strong_pressure";
type B3 = "keeps_options" | "reduces_some" | "closes_paths";

export default function IRM03Client({ t }: Props) {
  const router = useRouter();

  const totalSteps = 3;

  const [step, setStep] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const [b1, setB1] = React.useState<B1 | null>(null);
  const [b2, setB2] = React.useState<B2 | null>(null);
  const [b3, setB3] = React.useState<B3 | null>(null);

  function next() {
    if (step < totalSteps - 1) setStep((x) => x + 1);
    else setDone(true);
  }

  function back() {
    if (done) setDone(false);
    else setStep((x) => Math.max(0, x - 1));
  }

  // ✅ boundary heuristic (status only)
  const boundaryOk = React.useMemo(() => {
    if (b1 === "no_locked") return false;
    if (b2 === "strong_pressure") return false;
    if (b3 === "closes_paths") return false;

    // if any unanswered at result time, treat as cautious
    if (b1 === null || b2 === null || b3 === null) return false;

    return true;
  }, [b1, b2, b3]);

  const methodHref = React.useMemo(() => {
    const qs = new URLSearchParams({
      from: "irm-03",
      boundary: boundaryOk ? "1" : "0",
    }).toString();
    return `${t.hrefMethod}?${qs}`;
  }, [t.hrefMethod, boundaryOk]);

  const learnPrimaryHref = React.useMemo(() => {
    return boundaryOk
      ? "/learn/cognitive-economy/optionality"
      : "/learn/foundations/irreversible-harm";
  }, [boundaryOk]);

  const StepShell = ({
    title,
    prompt,
    children,
  }: {
    title: string;
    prompt: string;
    children: React.ReactNode;
  }) => (
    <section className="rounded-2xl border p-6 space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold leading-snug">{title}</h2>
        <p className="text-sm opacity-80">{prompt}</p>
      </div>

      {children}

      <div className="flex items-center justify-between pt-2">
        <button
          className="text-sm opacity-70 hover:opacity-100 transition disabled:opacity-40"
          onClick={back}
          disabled={step === 0 && !done}
        >
          ← {t.back}
        </button>

        <button
          className="text-sm opacity-70 hover:opacity-100 transition"
          onClick={() => setPaused(true)}
        >
          {t.pause}
        </button>
      </div>
    </section>
  );

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        <p className="text-sm opacity-80">{t.subtitle}</p>
        <p className="text-xs opacity-70">{t.statusOnly}</p>
      </header>

      {/* Progress */}
      <section className="rounded-2xl border p-5 flex items-center justify-between gap-4">
        <div className="text-sm opacity-80">
          {format(t.stepLabel, { cur: Math.min(step + 1, totalSteps), total: totalSteps })}
        </div>
        <div className="text-sm opacity-70">
          <Link className="underline underline-offset-4" href={t.hrefMirror}>
            {t.exit}
          </Link>
        </div>
      </section>

      {/* Pause panel */}
      {paused && (
        <section className="rounded-2xl border p-5 space-y-2">
          <p className="text-sm opacity-80">{t.boundaryNote}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => setPaused(false)}
            >
              {t.back}
            </button>
            <Link
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              href={t.hrefMirror}
            >
              {t.backToMirror}
            </Link>
          </div>
        </section>
      )}

      {/* Steps */}
      {!paused && !done && step === 0 && (
        <StepShell title={t.b1Title} prompt={t.b1Prompt}>
          <div className="flex flex-col gap-2">
            {t.b1Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setB1(c.id as B1);
                  next();
                }}
              >
                {c.text}
              </button>
            ))}
          </div>
        </StepShell>
      )}

      {!paused && !done && step === 1 && (
        <StepShell title={t.b2Title} prompt={t.b2Prompt}>
          <div className="flex flex-col gap-2">
            {t.b2Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setB2(c.id as B2);
                  next();
                }}
              >
                {c.text}
              </button>
            ))}
          </div>
        </StepShell>
      )}

      {!paused && !done && step === 2 && (
        <StepShell title={t.b3Title} prompt={t.b3Prompt}>
          <div className="flex flex-col gap-2">
            {t.b3Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setB3(c.id as B3);
                  setDone(true);
                }}
              >
                {c.text}
              </button>
            ))}
          </div>
        </StepShell>
      )}

      {/* Result */}
      {!paused && done && (
        <section className="rounded-2xl border p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{t.resultTitle}</h2>
            <p className="text-sm opacity-80">{t.resultSubtitle}</p>
          </div>

          <div className="rounded-xl border p-4 space-y-2">
            <div className="text-sm font-semibold">
              {boundaryOk ? t.boundaryOkLine : t.boundaryNotOkLine}
            </div>
            <div className="text-sm opacity-80">{t.boundaryNote}</div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={back}
            >
              ← {t.back}
            </button>

            <Link
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              href={methodHref}
            >
              {t.goMethod}
            </Link>

            <Link
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              href={t.hrefMirror}
            >
              {t.backToMirror}
            </Link>

            <button
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => router.push(learnPrimaryHref)}
            >
              {t.learnRecTitle} →
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

