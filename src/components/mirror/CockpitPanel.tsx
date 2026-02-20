"use client";

import Link from "next/link";
import { useCockpit } from "@/components/mirror/useCockpit";
import { computeBars } from "@/lib/mirror/cne";
import { resetCockpit, setPresence } from "@/lib/mirror/cockpitStorage";

function BigBar({ label, symbol, value }: { label: string; symbol: string; value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">
          {symbol} {label}
        </div>
        <div className="text-xs opacity-60">{pct}%</div>
      </div>
      <div className="mt-3 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div className="h-full bg-white/40" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function ModuleRow(props: {
  title: string;
  desc: string;
  locked: boolean;
  primary?: string;
  hrefCheck: string;
}) {
  const { title, desc, locked, primary, hrefCheck } = props;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-xs opacity-70">{desc}</div>
          <div className="mt-2 text-[11px] opacity-60">
            {locked ? "Locked" : "Not locked"}
            {locked && primary ? ` · Primary: ${primary}` : ""}
          </div>
        </div>

        <Link
          href={hrefCheck}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:bg-white/10"
        >
          Open →
        </Link>
      </div>
    </div>
  );
}

export default function CockpitPanel() {
  const state = useCockpit();
  const bars = computeBars(state);

  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <BigBar label="world" symbol="○" value={bars.world} />
        <BigBar label="motion" symbol="⟳" value={bars.motion} />
        <BigBar label="kernel" symbol="●" value={bars.kernel} />
      </div>

      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <div className="text-lg font-semibold">Presence Mode</div>
        <div className="mt-2 text-sm opacity-80">
          A quiet runtime: before irreversible steps, see your state to preserve choice.
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/mirror/presence"
            className="rounded-2xl bg-cyan-500/90 px-5 py-3 text-sm font-semibold text-black hover:bg-cyan-400"
            onClick={() => setPresence(true, "manual")}
          >
            Enter Presence Mode
          </Link>

          <button
            type="button"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            onClick={() => setPresence(false)}
          >
            Exit Presence Mode
          </button>

          <button
            type="button"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            onClick={() => resetCockpit()}
          >
            Reset cockpit
          </button>
        </div>

        <div className="mt-3 text-xs opacity-60">
          Presence is not control. It is a pause window.
        </div>
      </div>

      <div>
        <div className="mb-3 text-sm font-semibold opacity-90">Locked modules</div>
        <div className="grid gap-3">
          <ModuleRow
            title="IRM-01 · Decision Driver (∇Φ)"
            desc="What is pulling you internally right now."
            locked={!!state.modules.irm01.locked}
            primary={state.modules.irm01.primary}
            hrefCheck="/mirror/irm-01/check"
          />

          <ModuleRow
            title="IRM-02 · Decision Environment (Σ)"
            desc="Complexity, pressure, and external distortions."
            locked={!!state.modules.irm02.locked}
            primary={state.modules.irm02.primary}
            hrefCheck="/mirror/irm-02/check"
          />

          <ModuleRow
            title="IRM-03 · Cognitive Stability (●)"
            desc="Whether your state supports irreversible steps."
            locked={!!state.modules.irm03.locked}
            primary={state.modules.irm03.primary}
            hrefCheck="/mirror/irm-03/check"
          />
        </div>
      </div>
    </div>
  );
}

