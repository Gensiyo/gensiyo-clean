// src/lib/gen-invest/deliberation.ts
export type DeliberationMode = "normal" | "deliberation";

export type DeliberationInput = {
  omega: number; // Ω 0..1 from predictionWindow
  inertia?: number; // I 0..1 (optional, later IRM-05)
  coordCost?: number; // G 0..1 (optional, later org/macro)
  weather?: "clear" | "fog" | "storm" | "drought";
};

export type DeliberationDecision = {
  mode: DeliberationMode;
  reasons: string[]; // machine-readable-ish reasons
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/**
 * Minimal trigger:
 * - Ω < 0.32 => deliberation
 * - inertia > 0.60 => deliberation (if provided)
 * - coordCost > 0.60 => deliberation (if provided)
 * - weather in storm/drought => deliberation
 */
export function computeDeliberation(input: DeliberationInput): DeliberationDecision {
  const reasons: string[] = [];

  const omega = clamp01(input.omega);
  if (omega < 0.32) reasons.push("omega_low");

  const I = input.inertia;
  if (typeof I === "number" && clamp01(I) > 0.6) reasons.push("inertia_high");

  const G = input.coordCost;
  if (typeof G === "number" && clamp01(G) > 0.6) reasons.push("coord_high");

  const w = input.weather;
  if (w === "storm" || w === "drought") reasons.push(`weather_${w}`);

  return {
    mode: reasons.length ? "deliberation" : "normal",
    reasons,
  };
}

