"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { IRM01Dict, IRM01DriverKey } from "@/lib/i18n/mirror-irm01";

function format(tpl: string, vars: Record<string, string | number>) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

type Props = { t: IRM01Dict };
type Answer = "yes" | "no";

// ✅ 9 questions → 3 clusters
const CLUSTERS: Record<IRM01DriverKey, string[]> = {
  pressure: ["pressure", "urgency", "fear"],
  attention: ["attention", "narrative", "certainty", "info_gap"],
  reversibility: ["reversibility", "responsibility"],
};

const DRIVER_ORDER: IRM01DriverKey[] = ["pressure", "attention", "reversibility"];

export default function IRM01Client({ t }: Props) {
  const router = useRouter();

  const total = t.questions.length;

  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, Answer | undefined>>(
    {}
  );
  const [paused, setPaused] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const q = t.questions[step];

  const answeredCount = React.useMemo(
    () => Object.values(answers).filter(Boolean).length,
    [answers]
  );

  const yesCount = React.useMemo(
    () => Object.values(answers).filter((v) => v === "yes").length,
    [answers]
  );

  // ✅ risk thresholds
  const risk = React.useMemo<"green" | "amber" | "red">(() => {
    if (yesCount >= 4) return "red";
    if (yesCount >= 2) return "amber";
    return "green";
  }, [yesCount]);

  const riskText =
    risk === "green"
      ? t.riskFlagGreen
      : risk === "amber"
      ? t.riskFlagAmber
      : t.riskFlagRed;

  const nextText =
    risk === "green" ? t.nextGreen : risk === "amber" ? t.nextAmber : t.nextRed;

  function setAnswer(id: string, a: Answer) {
    setAnswers((prev) => ({ ...prev, [id]: a }));
  }

  function next() {
    if (step < total - 1) setStep((s) => s + 1);
    else setDone(true);
  }

  function back() {
    // ✅ allow re-run routing if user backs
    setAutoRouted(false);

    if (done) setDone(false);
    else setStep((s) => Math.max(0, s - 1));
  }

  // ✅ cluster counts
  const driverCounts = React.useMemo(() => {
    const getYes = (id: string) => answers[id] === "yes";
    return {
      pressure: CLUSTERS.pressure.filter(getYes).length,
      attention: CLUSTERS.attention.filter(getYes).length,
      reversibility: CLUSTERS.reversibility.filter(getYes).length,
    } as Record<IRM01DriverKey, number>;
  }, [answers]);

  // ✅ primary driver (tie -> order)
  const primaryDriver = React.useMemo<IRM01DriverKey>(() => {
    let best: IRM01DriverKey = "pressure";
    let bestVal = -1;
    for (const k of DRIVER_ORDER) {
      const v = driverCounts[k];
      if (v > bestVal) {
        best = k;
        bestVal = v;
      }
    }
    return best;
  }, [driverCounts]);

  const primaryDriverLabel = t.drivers[primaryDriver].label;

  const maxCluster = React.useMemo(() => {
    return Math.max(
      driverCounts.pressure,
      driverCounts.attention,
      driverCounts.reversibility
    );
  }, [driverCounts]);

  const driverReason = React.useMemo(() => {
    return format(t.driverReasonTpl, {
      driver: primaryDriverLabel,
      n: driverCounts[primaryDriver],
      max: maxCluster,
    });
  }, [t.driverReasonTpl, primaryDriverLabel, driverCounts, primaryDriver, maxCluster]);

  // ✅ what we'd recommend (kept for buttons + diagnostics)
  const nextHref = React.useMemo(() => {
    if (risk === "green") return t.nextHrefGreen;
    return t.drivers[primaryDriver].href;
  }, [risk, t, primaryDriver]);

  const nextCta = React.useMemo(() => {
    if (risk === "green") return t.nextCtaGreen;
    return t.drivers[primaryDriver].cta;
  }, [risk, t, primaryDriver]);

  /* =========================================================
     ✅ IRM-01 → IRM-02 Auto Flow (minimal, non-breaking)
     - Green  -> Learn Optionality
     - Amber/Red -> IRM-02 (Cooling Layer)
  ========================================================= */

  const [autoRouted, setAutoRouted] = React.useState(false);

  const autoTarget = React.useMemo(() => {
    const query = {
      from: "irm-01",
      risk,
      driver: primaryDriver,
      p: String(driverCounts.pressure),
      a: String(driverCounts.attention),
      r: String(driverCounts.reversibility),
      yes: String(yesCount),
      total: String(total),
    };

    if (risk === "green") {
      return { pathname: t.nextHrefGreen, query };
    }
    return { pathname: "/mirror/irm-02", query };
  }, [
    risk,
    primaryDriver,
    driverCounts.pressure,
    driverCounts.attention,
    driverCounts.reversibility,
    yesCount,
    total,
    t.nextHrefGreen,
  ]);

  React.useEffect(() => {
    if (!done) return;
    if (paused) return;
    if (autoRouted) return;

    setAutoRouted(true);
    const qs = new URLSearchParams(autoTarget.query).toString();
    router.push(`${autoTarget.pathname}?${qs}`);
  }, [done, paused, autoRouted, router, autoTarget]);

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
          {format(t.stepLabel, { cur: Math.min(step + 1, total), total })}
        </div>
        <div className="text-sm opacity-70">
          {format(t.answeredLabel, { n: answeredCount })} · Yes {yesCount}/{total}
        </div>
      </section>

      {/* Pause note */}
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
              href="/mirror"
            >
              {t.backToMirror}
            </Link>
          </div>
        </section>
      )}

      {/* Main question */}
      {!paused && !done && q && (
        <section className="rounded-2xl border p-6 space-y-4">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wide opacity-60">{q.id}</div>
            <h2 className="text-lg font-semibold leading-snug">{q.text}</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => {
                setAnswer(q.id, "yes");
                next();
              }}
            >
              {t.yes}
            </button>

            <button
              className="rounded-md border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => {
                setAnswer(q.id, "no");
                next();
              }}
            >
              {t.no}
            </button>

            <button
              className="rounded-md border px-3 py-2 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => setPaused(true)}
            >
              {t.pause}
            </button>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              className="text-sm opacity-70 hover:opacity-100 transition disabled:opacity-40"
              onClick={back}
              disabled={step === 0}
            >
              ← {t.back}
            </button>

            <Link className="text-sm opacity-70 hover:opacity-100 transition" href="/mirror">
              {t.exit} →
            </Link>
          </div>
        </section>
      )}

      {/* Result (optional; hidden once auto route triggers) */}
      {!paused && done && !autoRouted && (
        <section className="rounded-2xl border p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{t.resultTitle}</h2>
            <p className="text-sm opacity-80">{t.resultSubtitle}</p>
          </div>

          <div className="rounded-xl border p-4 space-y-2">
            <div className="text-sm font-semibold">{riskText}</div>
            <div className="text-sm opacity-80">{nextText}</div>

            <div className="text-sm opacity-80">
              <span className="font-semibold">{t.drivers.pressure.label}</span>{" "}
              {driverCounts.pressure}
              <span className="opacity-50"> · </span>
              <span className="font-semibold">{t.drivers.attention.label}</span>{" "}
              {driverCounts.attention}
              <span className="opacity-50"> · </span>
              <span className="font-semibold">{t.drivers.reversibility.label}</span>{" "}
              {driverCounts.reversibility}
            </div>

            <div className="text-sm opacity-80">
              <span className="opacity-70">{t.primaryDriverTitle}:</span>{" "}
              <span className="font-semibold">{primaryDriverLabel}</span>
            </div>

            <div className="text-sm opacity-80">
              <span className="opacity-70">{t.driverReasonTitle}:</span> {driverReason}
            </div>

            <div className="text-xs opacity-60 pt-1">
              Yes {yesCount}/{total} · {format(t.answeredLabel, { n: answeredCount })}
            </div>
          </div>

          <div className="text-sm opacity-75">{t.boundaryNote}</div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={back}
            >
              ← {t.back}
            </button>

            <button
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => router.push(nextHref)}
            >
              {nextCta}
            </button>

            <button
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition"
              onClick={() => router.push(t.nextHrefGreen)}
            >
              {t.nextCtaGreen}
            </button>

            <Link
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              href="/mirror"
            >
              {t.backToMirror}
            </Link>

            <Link
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              href="/learn/foundations/irreversible-harm"
            >
              {t.irreversibleHarmLink}
            </Link>

            <Link
              className="rounded-md border px-3 py-1.5 text-sm opacity-80 hover:bg-black/5 dark:hover:bg-white/10 transition"
              href="/learn/cognitive-economy"
            >
              {t.openMapHint}
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}

