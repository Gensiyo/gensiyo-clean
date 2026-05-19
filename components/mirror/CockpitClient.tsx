// src/components/mirror/CockpitClient.tsx
"use client";

import { useCockpit } from "./useCockpit";
import { getCompleteness } from "@/lib/decision/cockpitBus";
import { getTrajectoryStatus } from "@/lib/decision/trajectoryEngine";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CockpitClient() {
  const { state, hydrated } = useCockpit();
  const completeness = getCompleteness();
  const trajectory = getTrajectoryStatus();

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400">Loading cockpit...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link 
            href="/mirror"
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Mirror</span>
          </Link>
        </div>

        <h1 className="text-3xl font-light mb-2">Cockpit</h1>
        <p className="text-slate-400 mb-8">
          {completeness.completed}/{completeness.total} modules completed
        </p>

        {/* System Clock */}
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-slate-400 mb-2">System Clock</div>
          <div className="text-sm text-white">
            Trajectory updates every 7 days
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* IRM-01 */}
          {state.modules?.irm01?.locked && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">○</span>
                <span className="text-sm text-slate-300">Decision Driver</span>
              </div>
              <div className="text-xl text-white">
                {state.modules.irm01.payload?.driverScore || 0}%
              </div>
            </div>
          )}

          {/* IRM-02 */}
          {state.modules?.irm02?.locked && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⟳</span>
                <span className="text-sm text-slate-300">Environment</span>
              </div>
              <div className="text-xl text-white">
                {state.modules.irm02.payload?.sigmaScore || 0}%
              </div>
            </div>
          )}

          {/* IRM-03 */}
          {state.modules?.irm03?.locked && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">●</span>
                <span className="text-sm text-slate-300">Stability</span>
              </div>
              <div className="text-xl text-white">
                {state.modules.irm03.payload?.stabilityIndex || 0}%
              </div>
            </div>
          )}

          {/* IRM-04 */}
          {state.modules?.irm04?.locked && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🎯</span>
                <span className="text-sm text-slate-300">Cognitive Gravity</span>
              </div>
              <div className="text-xl text-white">
                {(state.modules.irm04.payload?.CG || 0).toFixed(2)}
              </div>
              {(state.modules.irm04.payload?.CG || 0) > 0.65 && (
                <div className="mt-2 text-xs text-amber-400">
                  Presence suggested
                </div>
              )}
            </div>
          )}
        </div>

        {/* Empty State */}
        {completeness.completed === 0 && (
          <div className="mt-12 text-center">
            <div className="text-4xl mb-4">○ ⟳ ● 🎯</div>
            <p className="text-slate-400 mb-6">
              Complete IRM modules to see your cognitive state
            </p>
            <Link
              href="/mirror"
              className="inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white transition-colors"
            >
              Start First Module
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

