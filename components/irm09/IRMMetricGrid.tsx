// src/components/irm09/IRMMetricGrid.tsx
import { MetricCard } from "@/components/shared/MetricCard";
import type { IRMPageContract } from "@/lib/contracts";

export function IRMMetricGrid({
  metrics,
}: {
  metrics: IRMPageContract["metrics"];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.key}
          label={metric.label}
          score={metric.score}
          summary={metric.summary}
          tone={metric.tone}
        />
      ))}
    </div>
  );
}

