type OrgHealthCardsProps = {
  metrics?: {
    decisionQuality: number;
    collectiveStability: number;
    capabilityScore: number;
    antiFragility: number;
  } | null;
  orgHealth?: {
    alignment: number;
    decisionClarity: number;
    distortionRisk: number;
    responsibilityIntegrity: number;
  } | null;
};

export function OrgHealthCards({
  metrics,
  orgHealth,
}: OrgHealthCardsProps) {
  const items = [
    { label: "Decision Quality", value: metrics?.decisionQuality },
    { label: "Collective Stability", value: metrics?.collectiveStability },
    { label: "Capability Score", value: metrics?.capabilityScore },
    { label: "Anti-Fragility", value: metrics?.antiFragility },
    { label: "Alignment", value: orgHealth?.alignment },
    { label: "Decision Clarity", value: orgHealth?.decisionClarity },
    { label: "Distortion Risk", value: orgHealth?.distortionRisk },
    { label: "Responsibility Integrity", value: orgHealth?.responsibilityIntegrity },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <div className="text-sm text-white/45">{item.label}</div>
          <div className="mt-2 text-2xl font-semibold text-white">
            {typeof item.value === "number" ? item.value.toFixed(0) : "—"}
          </div>
        </div>
      ))}
    </div>
  );
}

