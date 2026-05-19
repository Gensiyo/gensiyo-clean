// src/components/irm09/IRMScenarioComparison.tsx
import type { IRM09ScenarioComparisonResult } from "@/lib/gen-invest/irm09Scenario";
import { ScenarioComparisonChart } from "@/components/visuals/ScenarioComparisonChart";

export function IRMScenarioComparison({
  comparison,
}: {
  comparison: IRM09ScenarioComparisonResult;
}) {
  const scenarios = comparison.scenarios.map((item) => ({
    id: item.id,
    title: item.title,
    futureFreedom: item.result.futureFreedom.score,
    lockInRisk: item.result.lockInRisk.score,
    fragility: item.result.fragility.score,
  }));

  return (
    <div className="space-y-6">
      <ScenarioComparisonChart scenarios={scenarios} />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Highest Future Freedom</div>
          <div className="mt-2 font-medium text-white">
            {comparison.scenarios.find((s) => s.id === comparison.bestFutureFreedom)?.title ?? "—"}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Lowest Lock-in Risk</div>
          <div className="mt-2 font-medium text-white">
            {comparison.scenarios.find((s) => s.id === comparison.lowestLockInRisk)?.title ?? "—"}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-white/60">Lowest Fragility</div>
          <div className="mt-2 font-medium text-white">
            {comparison.scenarios.find((s) => s.id === comparison.lowestFragility)?.title ?? "—"}
          </div>
        </div>
      </div>
    </div>
  );
}

