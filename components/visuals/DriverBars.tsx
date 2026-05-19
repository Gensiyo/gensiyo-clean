// src/components/visuals/DriverBars.tsx
"use client";

import type { MirrorDriverKey, MirrorDriverVector } from "@/lib/mirror/driverTypes";

type DriverBarsProps = {
  vector: MirrorDriverVector;
};

const DRIVER_LABELS: Record<MirrorDriverKey, string> = {
  urgencyBias: "Urgency Bias",
  narrativeInfluence: "Narrative Influence",
  riskSensitivity: "Risk Sensitivity",
  controlOrientation: "Control Orientation",
  identityCommitment: "Identity Commitment",
  externalValidation: "External Validation",
};

function getTone(score: number) {
  if (score >= 8) return "bg-rose-400";
  if (score >= 5.5) return "bg-amber-400";
  return "bg-cyan-400";
}

export function DriverBars({ vector }: DriverBarsProps) {
  const items = (Object.entries(vector) as [MirrorDriverKey, number][])
    .sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0B1220] p-5">
      {items.map(([key, score]) => (
        <div key={key}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="text-white/75">{DRIVER_LABELS[key]}</span>
            <span className="text-white">{score.toFixed(1)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10">
            <div
              className={`h-2 rounded-full ${getTone(score)}`}
              style={{ width: `${score * 10}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

