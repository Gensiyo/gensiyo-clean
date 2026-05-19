type GrowthTrendPanelProps = {
  timeline: Array<{
    timestamp: string;
    metrics: {
      decisionQuality: number;
      cognitiveStability: number;
      capabilityScore: number;
      antiFragility: number;
    };
  }>;
};

export function GrowthTrendPanel({
  timeline,
}: GrowthTrendPanelProps) {
  if (!timeline.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No growth data yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {timeline.map((point) => (
        <div
          key={point.timestamp}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="text-xs text-white/35">
            {new Date(point.timestamp).toLocaleDateString()}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
            <Metric label="Decision" value={point.metrics.decisionQuality} />
            <Metric label="Stability" value={point.metrics.cognitiveStability} />
            <Metric label="Capability" value={point.metrics.capabilityScore} />
            <Metric label="Anti-Fragility" value={point.metrics.antiFragility} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="text-white/40">{label}</div>
      <div className="mt-1 text-white">{value.toFixed(0)}</div>
    </div>
  );
}

