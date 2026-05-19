type IRMScenarioComparisonProps = {
  scenarioComparison: any;
  labels: {
    currentPath: string;
    alternativePath: string;
    freedom: string;
    lockIn: string;
    fragility: string;
  };
};

export function IRMScenarioComparison({
  scenarioComparison,
  labels,
}: IRMScenarioComparisonProps) {
  const scenarios = scenarioComparison?.scenarios ?? [];

  if (!scenarios.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        No scenario comparison yet.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {scenarios.map((scenario: any, index: number) => (
        <div
          key={scenario.id ?? index}
          className="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <div className="text-sm text-white/45">
            {index === 0 ? labels.currentPath : labels.alternativePath}
          </div>
          <div className="mt-2 text-lg font-medium text-white">
            {scenario.title}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <div className="text-white/40">{labels.freedom}</div>
              <div className="mt-1 text-white">
                {scenario.futureFreedom?.score?.toFixed?.(1) ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-white/40">{labels.lockIn}</div>
              <div className="mt-1 text-white">
                {scenario.lockInRisk?.score?.toFixed?.(1) ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-white/40">{labels.fragility}</div>
              <div className="mt-1 text-white">
                {scenario.fragility?.score?.toFixed?.(1) ?? "—"}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

