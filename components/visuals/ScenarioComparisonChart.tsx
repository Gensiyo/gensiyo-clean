// src/components/visuals/ScenarioComparisonChart.tsx
"use client";

type ScenarioItem = {
  id: string;
  title: string;
  futureFreedom: number;
  lockInRisk: number;
  fragility: number;
};

type ScenarioComparisonChartProps = {
  scenarios: ScenarioItem[];
};

function Bar({
  value,
  tone,
}: {
  value: number;
  tone: "cyan" | "amber" | "rose";
}) {
  const toneClass =
    tone === "cyan"
      ? "bg-cyan-400"
      : tone === "amber"
      ? "bg-amber-400"
      : "bg-rose-400";

  return (
    <div className="h-2 w-full rounded-full bg-white/10">
      <div
        className={`h-2 rounded-full ${toneClass}`}
        style={{ width: `${value * 10}%` }}
      />
    </div>
  );
}

export function ScenarioComparisonChart({
  scenarios,
}: ScenarioComparisonChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {scenarios.map((scenario) => (
        <div
          key={scenario.id}
          className="rounded-2xl border border-white/10 bg-[#0B1220] p-4"
        >
          <div className="mb-4 font-medium text-white">{scenario.title}</div>

          <div className="space-y-4">
            <div>
              <div className="mb-1 flex items-center justify-between text-sm text-white/70">
                <span>Future Freedom</span>
                <span>{scenario.futureFreedom.toFixed(1)}</span>
              </div>
              <Bar value={scenario.futureFreedom} tone="cyan" />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-sm text-white/70">
                <span>Lock-in Risk</span>
                <span>{scenario.lockInRisk.toFixed(1)}</span>
              </div>
              <Bar value={scenario.lockInRisk} tone="amber" />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-sm text-white/70">
                <span>Fragility</span>
                <span>{scenario.fragility.toFixed(1)}</span>
              </div>
              <Bar value={scenario.fragility} tone="rose" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

