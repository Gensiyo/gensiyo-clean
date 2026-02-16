// src/components/mirror/IRM02Client.tsx
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { IRM02Dict } from "@/lib/i18n/mirror-irm02";

function format(tpl: string, vars: Record<string, string | number>) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

type Props = { t: IRM02Dict };

type S1 = "no_change" | "some_doubt" | "feels_different";
type S2 = "yes_speed" | "unsure" | "no_slow";
type S3 =
  | "reputation"
  | "relationship"
  | "legal"
  | "options"
  | "financial"
  | "unknown";
type S4 = "pause" | "proceed" | "return";

export default function IRM02Client({ t }: Props) {
  const router = useRouter();

  const totalSteps = 4;

  const [step, setStep] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const [s1, setS1] = React.useState<S1 | null>(null);
  const [s2, setS2] = React.useState<S2 | null>(null);
  const [s3, setS3] = React.useState<Set<S3>>(new Set());
  const [s4, setS4] = React.useState<S4 | null>(null);

  function next() {
    if (step < totalSteps - 1) setStep((x) => x + 1);
    else setDone(true);
  }

  function back() {
    if (done) setDone(false);
    else setStep((x) => Math.max(0, x - 1));
  }

  function toggleS3(id: S3) {
    setS3((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  // Cooling heuristic (status only)
  const coolingSignals = React.useMemo(() => {
    const timeRestored = s1 !== null && s1 !== "no_change";
    const distanceRestored = s2 !== null && s2 !== "yes_speed";
    const surfaceNamed = s3.size > 0;
    return { timeRestored, distanceRestored, surfaceNamed };
  }, [s1, s2, s3]);

  const cooled = React.useMemo(() => {
    const n =
      Number(coolingSignals.timeRestored) +
      Number(coolingSignals.distanceRestored) +
      Number(coolingSignals.surfaceNamed);
    return n >= 2;
  }, [coolingSignals]);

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
          {format(t.stepLabel, {
            cur: Math.min(step + 1, totalSteps),
            total: totalSteps,
          })}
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
        <StepShell title={t.s1Title} prompt={t.s1Prompt}>
          <div className="flex flex-col gap-2">
            {t.s1Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setS1(c.id as S1);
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
        <StepShell title={t.s2Title} prompt={t.s2Prompt}>
          <div className="flex flex-col gap-2">
            {t.s2Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setS2(c.id as S2);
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
        <StepShell title={t.s3Title} prompt={t.s3Prompt}>
          <p className="text-xs opacity-70">{t.s3Hint}</p>

          <div className="flex flex-col gap-2">
            {t.s3Choices.map((c) => {
              const checked = s3.has(c.id as S3);
              return (
                <button
                  key={c.id}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${
                    checked ? "opacity-100" : "opacity-90"
                  }`}
                  onClick={() => toggleS3(c.id as S3)}
                >
                  <span className="mr-2 opacity-70">{checked ? "✓" : "○"}</span>
                  {c.text}
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={next}
            >
              {t.next} →
            </button>
          </div>
        </StepShell>
      )}

      {!paused && !done && step === 3 && (
        <StepShell title={t.s4Title} prompt={t.s4Prompt}>
          <div className="flex flex-col gap-2">
            {t.s4Choices.map((c) => (
              <button
                key={c.id}
                className="rounded-xl border px-4 py-3 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                onClick={() => {
                  setS4(c.id as S4);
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
            <div className="text-sm font-semibold">{cooled ? t.cooledYes : t.cooledNo}</div>
            <div className="text-sm opacity-80">{t.statusLine1}</div>
            <div className="text-sm opacity-80">{t.statusLine2}</div>
          </div>

          <div className="text-sm opacity-75">{t.boundaryNote}</div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={back}
            >
              ← {t.back}
            </button>

            {s4 === "pause" && (
              <>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href={t.hrefMirror}
                >
                  {t.backToMirror} →
                </Link>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href={t.hrefLearn}
                >
                  {t.goLearn}
                </Link>
              </>
            )}

            {s4 === "proceed" && (
              <>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href={t.hrefMethod}
                >
                  {t.goMethod}
                </Link>
                <Link
                  className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
                  href={t.hrefLearn}
                >
                  {t.goLearn}
                </Link>
              </>
            )}

            {(s4 === "return" || s4 === null) && (
              <Link
                className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                href={t.hrefMirror}
              >
                {t.backToMirror} →
              </Link>
            )}

            <button
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => router.push(t.hrefLearn)}
            >
              {t.goLearn}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

