// src/components/irm09/IRMInsightPanel.tsx
import { ActionCard } from "@/components/shared/ActionCard";
import type { IRMPageContract } from "@/lib/contracts";

export function IRMInsightPanel({
  insights,
  actions,
}: {
  insights: IRMPageContract["insights"];
  actions: IRMPageContract["recommendedActions"];
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="font-medium text-white">{insights.structural.title}</div>
          <p className="mt-2 text-sm text-white/65">{insights.structural.message}</p>
        </div>

        {insights.driver ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="font-medium text-white">{insights.driver.title}</div>
            <p className="mt-2 text-sm text-white/65">{insights.driver.message}</p>
          </div>
        ) : null}

        {insights.combined ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="font-medium text-white">{insights.combined.title}</div>
            <p className="mt-2 text-sm text-white/65">{insights.combined.message}</p>
          </div>
        ) : null}
      </div>

      <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-white/80">
        {insights.riskMessage}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {actions.map((item) => (
          <ActionCard
            key={item.id}
            title={item.title}
            message={item.message}
            target={item.target}
          />
        ))}
      </div>
    </div>
  );
}

