// src/components/cockpit/CockpitUnified.tsx
"use client";

import { useEffect, useState } from "react";
import type { CockpitView, CockpitScale } from "@/lib/decision/cockpitCore";
import { individualCockpit } from "@/lib/mirror/cockpitIndividual";
import { organizationalCockpit } from "@/lib/gen-invest/cockpitOrganizational";

interface Props {
  scale: CockpitScale;
}

export default function CockpitUnified({ scale }: Props) {
  const [view, setView] = useState<CockpitView | null>(null);

  useEffect(() => {
    const cockpit = scale === "individual" ? individualCockpit : organizationalCockpit;
    setView(cockpit.getView());
  }, [scale]);

  if (!view) return null;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Scale Indicator */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-light text-white mb-2">
          {scale === "individual" ? "Mirror Cockpit" : "Org Cockpit"}
        </h1>
        <p className="text-sm text-slate-400">
          {scale === "individual" 
            ? "Personal Decision OS" 
            : "Institutional Early Warning System"}
        </p>
      </div>

      {/* System Clock */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs text-slate-400 mb-2">System Clock</div>
        <div className="text-sm text-white">
          Next trajectory update: {Math.ceil((view.nextUpdate - Date.now()) / (1000 * 60 * 60 * 24))} days
        </div>
      </div>

      {/* Trajectory Status */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs text-slate-400 mb-2">Trajectory</div>
        <div className="text-sm text-white mb-1">
          {view.trajectory.current.direction}
        </div>
        <div className="text-xs text-slate-500">
          Risk: {(view.trajectory.current.risk * 100).toFixed(0)}%
        </div>
      </div>

      {/* Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {view.modules.map((module) => (
          <div
            key={module.id}
            className={`rounded-2xl border p-4 ${
              module.warning
                ? "border-amber-500/30 bg-amber-500/5"
                : "border-white/10 bg-white/5"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{module.symbol}</span>
              <span className="text-sm text-slate-300">{module.label}</span>
            </div>
            <div className="text-xl text-white">
              {module.value}{module.unit}
            </div>
            {module.detail && (
              <div className="text-xs text-slate-400 mt-1">{module.detail}</div>
            )}
          </div>
        ))}
      </div>

      {/* Advisor */}
      {view.advisor.active && view.advisor.voice && (
        <div className="mt-6 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-4">
          <div className="text-sm text-cyan-300">{view.advisor.voice}</div>
        </div>
      )}
    </div>
  );
}

