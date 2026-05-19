// src/lib/gen-invest/season.ts
// Temporal Weather → Time Viscosity μ(t) helpers
// ✅ must be pure + browser-safe (no window usage)

import type { ClimateSnapshot, ClimateWeatherKind } from "@/lib/gen-invest/climateStorage";

/**
 * μ ∈ [0..1]
 * - higher μ means “harder to correct / higher time viscosity”
 * - driven by weather kind + allocation imbalance
 */

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function imbalance(a: { world: number; motion: number; kernel: number }) {
  // deviation from ~33/33/34 baseline
  const dw = Math.abs(a.world - 34) / 66;
  const dm = Math.abs(a.motion - 33) / 67;
  const dk = Math.abs(a.kernel - 33) / 67;
  return clamp01((dw + dm + dk) / 3);
}

function weatherBase(kind: ClimateWeatherKind) {
  // baseline viscosity by weather
  switch (kind) {
    case "clear":
      return 0.38;
    case "fog":
      return 0.54;
    case "drought":
      return 0.68;
    case "storm":
      return 0.78;
    default:
      return 0.50;
  }
}

function kernelPenalty(kernel: number) {
  // low kernel => less corrigible
  // kernel 0..100
  if (kernel >= 40) return 0;
  if (kernel <= 20) return 0.22;
  // linear between 20..40
  return ((40 - kernel) / 20) * 0.22;
}

function motionPenalty(motion: number) {
  // very high motion can reduce correction window
  if (motion <= 55) return 0;
  if (motion >= 80) return 0.14;
  return ((motion - 55) / 25) * 0.14;
}

export function muFromAllocation(a: { world: number; motion: number; kernel: number }, kind: ClimateWeatherKind) {
  const base = weatherBase(kind);
  const ib = imbalance(a) * 0.16;
  const kP = kernelPenalty(a.kernel);
  const mP = motionPenalty(a.motion);

  return clamp01(base + ib + kP + mP);
}

/**
 * ✅ the function AttentionField imports
 * converts snapshot → μ
 */
export function muFromSnapshot(s: ClimateSnapshot): number {
  return muFromAllocation(s.allocation, s.weather);
}

/**
 * Optional helper: map μ to a qualitative “season”
 */
export type TimeSeason = "spring" | "summer" | "autumn" | "winter";

export function seasonFromMu(mu: number): TimeSeason {
  const x = clamp01(mu);
  if (x < 0.48) return "spring";
  if (x < 0.62) return "summer";
  if (x < 0.74) return "autumn";
  return "winter";
}

