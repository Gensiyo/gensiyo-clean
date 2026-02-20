"use client";

import React, { useMemo } from "react";

type LevelSigma = "low" | "mid" | "high" | null;
type LevelStability = "stable" | "caution" | "unsafe" | null;

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * ○ = World / Complexity (Σ)
 * ⟳ = Motion / Adaptation (trend proxy)
 * ● = Kernel / Stability (S)
 *
 * Visual rules:
 * - Outer ring thickness increases with Σ
 * - Kernel dot radius increases with Stability
 * - Orbit wobble increases with Σ and decreases with Stability
 * - Arc length indicates trend (-1..+1)
 *
 * Uses currentColor so it inherits your GENSIYO cyan text color.
 */
export default function CockpitGlyph({
  sigmaLevel,
  stabilityLevel,
  sigmaScore,
  stabilityScore,
  trend,
  size = 150,
  label,
}: {
  sigmaLevel?: LevelSigma;
  stabilityLevel?: LevelStability;
  sigmaScore?: number | null; // 0..10
  stabilityScore?: number | null; // 0..10
  trend?: number | null; // -1..+1
  size?: number;
  label?: string;
}) {
  const sSigma = useMemo(() => {
    if (typeof sigmaScore === "number") return clamp01(sigmaScore / 10);
    if (sigmaLevel === "high") return 0.85;
    if (sigmaLevel === "mid") return 0.55;
    if (sigmaLevel === "low") return 0.25;
    return 0.45;
  }, [sigmaScore, sigmaLevel]);

  const sStab = useMemo(() => {
    if (typeof stabilityScore === "number") return clamp01(stabilityScore / 10);
    if (stabilityLevel === "stable") return 0.85;
    if (stabilityLevel === "caution") return 0.55;
    if (stabilityLevel === "unsafe") return 0.25;
    return 0.55;
  }, [stabilityScore, stabilityLevel]);

  const t = useMemo(() => {
    if (typeof trend === "number") return Math.max(-1, Math.min(1, trend));
    return 0;
  }, [trend]);

  const cx = size / 2;
  const cy = size / 2;

  const outerR = size * 0.44;
  const ringW = lerp(size * 0.03, size * 0.085, sSigma);

  const kernelR = lerp(size * 0.045, size * 0.10, sStab);

  const wobble = clamp01(0.15 + 0.65 * sSigma - 0.45 * sStab);
  const rx = outerR * (1 - 0.10 * wobble);
  const ry = outerR * (1 - 0.30 * wobble);
  const tiltDeg = lerp(-8, 22, sSigma);

  const arcFrac = clamp01(0.28 + 0.22 * (t + 1) / 2);
  const arcStart = -70;
  const arcEnd = arcStart + arcFrac * 300;

  const arcPath = describeArc(cx, cy, rx, ry, arcStart, arcEnd);

  const kx = cx + lerp(-size * 0.03, size * 0.03, 1 - sStab) * (0.4 + wobble);
  const ky = cy + lerp(size * 0.03, -size * 0.03, 1 - sStab) * (0.4 + wobble);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={label ?? "Cognitive cockpit glyph"}
      >
        {/* ○ outer ring */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.22}
          strokeWidth={ringW}
        />

        {/* ⟳ orbit */}
        <g transform={`rotate(${tiltDeg} ${cx} ${cy})`}>
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.25}
            strokeWidth={Math.max(1, size * 0.012)}
          />
          <path
            d={arcPath}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.85}
            strokeWidth={Math.max(2, size * 0.016)}
            strokeLinecap="round"
          />
          <ArrowHead
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            angleDeg={arcEnd}
            opacity={0.85}
            size={Math.max(4, size * 0.045)}
          />
        </g>

        {/* ● kernel */}
        <circle cx={kx} cy={ky} r={kernelR} fill="currentColor" fillOpacity={0.95} />
        <circle
          cx={kx}
          cy={ky}
          r={kernelR * 1.9}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.18}
          strokeWidth={Math.max(1, size * 0.010)}
        />
      </svg>

      {label ? <div className="text-xs opacity-75">{label}</div> : null}
    </div>
  );
}

function describeArc(cx: number, cy: number, rx: number, ry: number, startDeg: number, endDeg: number) {
  const start = polarToCartesian(cx, cy, rx, ry, endDeg);
  const end = polarToCartesian(cx, cy, rx, ry, startDeg);
  const largeArcFlag = endDeg - startDeg <= 180 ? "0" : "1";
  return ["M", start.x, start.y, "A", rx, ry, 0, largeArcFlag, 0, end.x, end.y].join(" ");
}

function polarToCartesian(cx: number, cy: number, rx: number, ry: number, angleDeg: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180.0);
  return {
    x: cx + rx * Math.cos(rad),
    y: cy + ry * Math.sin(rad),
  };
}

function ArrowHead({
  cx,
  cy,
  rx,
  ry,
  angleDeg,
  size,
  opacity,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  angleDeg: number;
  size: number;
  opacity: number;
}) {
  const p = polarToCartesian(cx, cy, rx, ry, angleDeg);
  const p2 = polarToCartesian(cx, cy, rx, ry, angleDeg - 2.5);
  const dx = p.x - p2.x;
  const dy = p.y - p2.y;
  const len = Math.max(1e-6, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;

  const bx = p.x - ux * size;
  const by = p.y - uy * size;
  const nx = -uy;
  const ny = ux;

  const left = { x: bx + nx * (size * 0.55), y: by + ny * (size * 0.55) };
  const right = { x: bx - nx * (size * 0.55), y: by - ny * (size * 0.55) };

  return (
    <path
      d={`M ${left.x} ${left.y} L ${p.x} ${p.y} L ${right.x} ${right.y}`}
      fill="none"
      stroke="currentColor"
      strokeOpacity={opacity}
      strokeWidth={Math.max(2, size * 0.18)}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

