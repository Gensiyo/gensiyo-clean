import type { CockpitPageContract } from "@/lib/contracts";
import { MetricCard } from "@/components/shared/MetricCard";

export function CockpitDecisionCard({
  decision,
}: {
  decision?: CockpitPageContract["currentDecision"];
}) {
  if (!decision) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/50">
        No active decision snapshot yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm text-white/60">Current Decision</div>
        <div className="mt-2 text-lg font-medium text-white">{decision.title}</div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Future Freedom"
          score={decision.futureFreedom}
          summary="Current openness of future options."
          tone={decision.futureFreedom >= 7 ? "positive" : decision.futureFreedom <= 4.5 ? "warning" : "neutral"}
        />
        <MetricCard
          label="Lock-in Risk"
          score={decision.lockInRisk}
          summary="Degree of structural commitment."
          tone={decision.lockInRisk >= 7 ? "warning" : decision.lockInRisk <= 4.5 ? "positive" : "neutral"}
        />
        <MetricCard
          label="Fragility"
          score={decision.fragility}
          summary="Sensitivity to external shocks."
          tone={decision.fragility >= 7 ? "warning" : decision.fragility <= 4.5 ? "positive" : "neutral"}
        />
      </div>
    </div>
  );
}

