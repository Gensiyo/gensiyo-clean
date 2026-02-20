"use client";

import { useMemo } from "react";
import { useCockpit } from "@/components/mirror/useCockpit";
import { clearCockpit, cockpitCompleteness } from "@/lib/mirror/cockpitStorage";

function timeAgo(ts: number) {
  if (!ts) return "—";
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d`;
}

function ModuleTile(props: {
  title: string;
  subtitle: string;
  present: boolean;
  updatedAt?: number;
  hint: string;
}) {
  const { title, subtitle, present, updatedAt, hint } = props;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-sm font-semibold opacity-90">{title}</div>
        <div className="text-xs opacity-60">
          {present ? `Locked · ${timeAgo(updatedAt ?? 0)} ago` : "Not locked"}
        </div>
      </div>

      <div className="mt-2 text-base font-semibold">{subtitle}</div>
      <div className="mt-3 text-sm opacity-70">{hint}</div>
    </div>
  );
}

export default function CockpitDashboard() {
  const state = useCockpit();
  const c = cockpitCompleteness(state);

  const ringText = useMemo(() => {
    // calm, no “score”
    if (c.doneCount === 0) return "○ world · ⟳ motion · ● kernel";
    if (c.doneCount === 1) return "One signal locked. Keep it gentle.";
    if (c.doneCount === 2) return "Two signals locked. You can see structure now.";
    return "Three signals locked. Navigate, not predict.";
  }, [c.doneCount]);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-2xl font-semibold">Cognitive Cockpit</div>
        <div className="mt-2 text-sm opacity-80">
          Presence, not control. No scoring. No ranking.
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <div className="opacity-70">○ ⟳ ●</div>
            <div className="mt-1 font-semibold">{ringText}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <div className="opacity-70">Locked modules</div>
            <div className="mt-1 font-semibold">{c.doneCount}/3</div>
          </div>

          <button
            type="button"
            onClick={() => clearCockpit()}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold hover:bg-white/10"
          >
            Reset cockpit
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <ModuleTile
          title="IRM-01"
          subtitle="Decision Driver (∇Φ)"
          present={c.has01}
          updatedAt={state.modules.irm01?.updatedAt}
          hint="What is pulling you internally right now."
        />
        <ModuleTile
          title="IRM-02"
          subtitle="Decision Environment (Σ)"
          present={c.has02}
          updatedAt={state.modules.irm02?.updatedAt}
          hint="Complexity, pressure, and external distortions."
        />
        <ModuleTile
          title="IRM-03"
          subtitle="Cognitive Stability (●)"
          present={c.has03}
          updatedAt={state.modules.irm03?.updatedAt}
          hint="Whether your state supports irreversible steps."
        />
      </div>
    </main>
  );
}

