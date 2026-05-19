// src/components/visuals/CapabilityRadar.tsx
"use client";

import type { CapabilityVector } from "@/lib/sandbox/types";

type CapabilityRadarProps = {
  vector: CapabilityVector;
  size?: number;
};

const LABELS: Array<{ key: keyof CapabilityVector; label: string }> = [
  { key: "philosophicalReasoning", label: "Philosophy" },
  { key: "structuredThinking", label: "Structure" },
  { key: "decisionLogic", label: "Decision" },
  { key: "evidenceInterpretation", label: "Evidence" },
  { key: "problemDecomposition", label: "Decompose" },
  { key: "strategicForesight", label: "Foresight" },
  { key: "counterfactualThinking", label: "Counterfactual" },
  { key: "collaboration", label: "Collab" },
  { key: "execution", label: "Execution" },
];

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
) {
  const angleRad = (angleDeg - 90) * (Math.PI / 180);
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

export function CapabilityRadar({
  vector,
  size = 360,
}: CapabilityRadarProps) {
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = size * 0.32;
  const levels = [2, 4, 6, 8, 10];

  const points = LABELS.map((item, index) => {
    const angle = (360 / LABELS.length) * index;
    const score = vector[item.key];
    const radius = (score / 10) * maxRadius;
    const p = polarToCartesian(cx, cy, radius, angle);
    return `${p.x},${p.y}`;
  }).join(" ");

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-4">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
        {levels.map((level) => {
          const polygon = LABELS.map((_, index) => {
            const angle = (360 / LABELS.length) * index;
            const radius = (level / 10) * maxRadius;
            const p = polarToCartesian(cx, cy, radius, angle);
            return `${p.x},${p.y}`;
          }).join(" ");

          return (
            <polygon
              key={level}
              points={polygon}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          );
        })}

        {LABELS.map((item, index) => {
          const angle = (360 / LABELS.length) * index;
          const p = polarToCartesian(cx, cy, maxRadius, angle);
          const labelP = polarToCartesian(cx, cy, maxRadius + 26, angle);

          return (
            <g key={item.key}>
              <line
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <text
                x={labelP.x}
                y={labelP.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(255,255,255,0.7)"
                fontSize="11"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        <polygon
          points={points}
          fill="rgba(34,211,238,0.20)"
          stroke="rgba(34,211,238,0.95)"
          strokeWidth="2"
        />

        {LABELS.map((item, index) => {
          const angle = (360 / LABELS.length) * index;
          const score = vector[item.key];
          const radius = (score / 10) * maxRadius;
          const p = polarToCartesian(cx, cy, radius, angle);

          return (
            <circle
              key={item.key}
              cx={p.x}
              cy={p.y}
              r="3.5"
              fill="rgba(34,211,238,1)"
            />
          );
        })}
      </svg>
    </div>
  );
}

