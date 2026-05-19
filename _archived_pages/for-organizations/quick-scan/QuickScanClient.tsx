
"use client";

import { useMemo, useState } from "react";

type Group = "CSI" | "II" | "DFL";

type Question = {
  id: string;
  group: Group;
  title: string;
  hint: string;
};

const STORAGE_KEY = "gensiyo.oce.quickscan.v1";

/* ========================================
   9 Questions (Organizational Version)
======================================== */

const QUESTIONS: Question[] = [
  // CSI — Core Stability Index
  {
    id: "csi_1",
    group: "CSI",
    title: "Bad news transmission speed",
    hint: "Can bad news reach decision-makers within 24 hours?",
  },
  {
    id: "csi_2",
    group: "CSI",
    title: "Rhythm under pressure",
    hint: "In crisis, do you pause–review–decide, instead of reacting emotionally?",
  },
  {
    id: "csi_3",
    group: "CSI",
    title: "Boundary clarity",
    hint: "Are there non-negotiable red lines that remain protected under pressure?",
  },

  // II — Insight Index
  {
    id: "ii_1",
    group: "II",
    title: "Structural recognition",
    hint: "Can your team move from events to structural causes and constraints?",
  },
  {
    id: "ii_2",
    group: "II",
    title: "Pattern recognition",
    hint: "Can you distinguish trends from noise and document them?",
  },
  {
    id: "ii_3",
    group: "II",
    title: "Long-term cost awareness",
    hint: "Are secondary damage and irreversible risks explicitly discussed?",
  },

  // DFL — Decision Freedom Level
  {
    id: "dfl_1",
    group: "DFL",
    title: "Plan B availability",
    hint: "In major decisions, can you list ≥2 viable alternatives?",
  },
  {
    id: "dfl_2",
    group: "DFL",
    title: "Exit clarity",
    hint: "Are exit conditions and stop-loss thresholds defined?",
  },
  {
    id: "dfl_3",
    group: "DFL",
    title: "Narrative independence",
    hint: "Is your organization free from 'we have no choice' narratives?",
  },
];

/* ========================================
   Helpers
======================================== */

function clamp(n: number) {
  return Math.max(0, Math.min(3, n));
}

function groupBand(score: number) {
  if (score >= 7) return { label: "Healthy", note: "Mechanismized and resilient" };
  if (score >= 4) return { label: "Warning", note: "Fragility emerging" };
  return { label: "Critical", note: "High irreversible risk" };
}

function totalBand(score: number) {
  if (score >= 20)
    return { label: "Strong Resilience", note: "Capable of long-term strategy" };
  if (score >= 12)
    return { label: "Usable but Fragile", note: "Stabilize before accelerating" };
  return {
    label: "High Irreversible Risk",
    note: "Pause. Repair decision conditions first.",
  };
}

/* ========================================
   Component
======================================== */

export default function QuickScanClient() {
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  function setAnswer(id: string, value: number) {
    const next = { ...answers, [id]: clamp(value) };
    setAnswers(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function reset() {
    setAnswers({});
    localStorage.removeItem(STORAGE_KEY);
  }

  const scores = useMemo(() => {
    const sum = (ids: string[]) =>
      ids.reduce((acc, id) => acc + (answers[id] ?? 0), 0);

    const CSI = sum(["csi_1", "csi_2", "csi_3"]);
    const II = sum(["ii_1", "ii_2", "ii_3"]);
    const DFL = sum(["dfl_1", "dfl_2", "dfl_3"]);
    const total = CSI + II + DFL;

    return { CSI, II, DFL, total };
  }, [answers]);

  return (
    <section className="space-y-8">
      {/* Intro */}
      <div className="rounded-xl border p-5 space-y-2">
        <h2 className="text-base font-semibold">Organizational Scan</h2>
        <p className="text-sm opacity-80">
          Each question: 0–3 points. Higher means more institutionalized protection.
        </p>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {QUESTIONS.map((q, i) => (
          <div key={q.id} className="rounded-xl border p-5 space-y-3">
            <div className="flex justify-between items-start gap-4">
              <div>
                <div className="text-xs opacity-60">
                  {q.group} · Q{i + 1}
                </div>
                <div className="font-medium">{q.title}</div>
                <div className="text-sm opacity-80">{q.hint}</div>
              </div>
              <div className="text-xs opacity-60">
                {answers[q.id] ?? 0}/3
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((v) => (
                <button
                  key={v}
                  onClick={() => setAnswer(q.id, v)}
                  className={
                    "rounded-md border px-3 py-1.5 text-sm transition " +
                    ((answers[q.id] ?? 0) === v
                      ? "font-medium bg-black/5 dark:bg-white/10"
                      : "opacity-80 hover:opacity-100")
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Results */}
      <div className="rounded-xl border p-6 space-y-5">
        <h2 className="text-base font-semibold">Results</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          {(["CSI", "II", "DFL"] as const).map((key) => {
            const s = scores[key];
            const b = groupBand(s);

            return (
              <div key={key} className="rounded-lg border p-4 space-y-1">
                <div className="text-xs opacity-60">{key}</div>
                <div className="text-lg font-semibold">{s}/9</div>
                <div className="text-sm">{b.label}</div>
                <div className="text-xs opacity-70">{b.note}</div>
              </div>
            );
          })}
        </div>

        <div className="rounded-lg border p-4 space-y-1">
          <div className="text-xs opacity-60">Total</div>
          <div className="text-lg font-semibold">{scores.total}/27</div>
          <div className="text-sm">{totalBand(scores.total).label}</div>
          <div className="text-xs opacity-70">
            {totalBand(scores.total).note}
          </div>
        </div>

        <div className="pt-3">
          <button
            onClick={reset}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            Reset
          </button>
        </div>

        <p className="text-xs opacity-70">
          This tool evaluates structural decision health — not individuals.
          Results are stored locally in your browser only.
        </p>
      </div>
    </section>
  );
}

