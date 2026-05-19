// src/lib/gen-invest/irmRuntime/compute.ts
import type { Allocation, Scale, PredictionLabel, CockpitMode } from "@/lib/decision/cockpitBus";
import type { IRM06_2Out } from "./types";

function clamp01(x: number) {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

function clampInt(x: number, a: number, b: number) {
  const n = Number(x);
  if (!Number.isFinite(n)) return a;
  return Math.max(a, Math.min(b, Math.round(n)));
}

function safeAlloc(a: any): Allocation {
  const world = Number(a?.world);
  const motion = Number(a?.motion);
  const kernel = Number(a?.kernel);
  return {
    world: Number.isFinite(world) ? world : 0,
    motion: Number.isFinite(motion) ? motion : 0,
    kernel: Number.isFinite(kernel) ? kernel : 0,
  };
}

/**
 * IRM-06.2 (v0) — Prediction Window
 * Minimal, interpretable, stable. Keep deterministic.
 */
export function computeIRM06_2(input: {
  scale: Scale;
  alloc: Allocation;
  muNow: number;
  muSustain: number;
  presenceActive: boolean;
  weather?: string;
}): IRM06_2Out {
  const scale = input.scale;
  const alloc = safeAlloc(input.alloc);
  const muNow = clamp01(Number(input.muNow));
  const muSustain = clamp01(Number(input.muSustain));
  const presenceActive = !!input.presenceActive;
  const weather = String(input.weather ?? "");

  const K = clamp01((alloc.kernel ?? 0) / 100);

  // Corrigibility proxy: kernel high + μ low (+ tiny presence boost)
  const presBoost = presenceActive ? 0.06 : 0;
  const corrigibility = clamp01(K * 0.65 + (1 - muNow) * 0.35 + presBoost);

  // Freedom decay proxy: μ + sustained μ
  const decay = clamp01(muNow * 0.55 + muSustain * 0.45);

  // Ω: “future still exists” proxy
  const omega = clamp01(corrigibility * 0.55 + (1 - decay) * 0.45);

  // max window differs by scale (error-cost function)
  const maxDays = scale === "micro" ? 28 : scale === "meso" ? 18 : 10;
  const windowDays = clampInt(maxDays * omega, 0, maxDays);

  // label bands
  const predLabel: PredictionLabel =
    windowDays >= Math.round(maxDays * 0.6)
      ? "open"
      : windowDays >= Math.round(maxDays * 0.35)
      ? "narrow"
      : "closing";

  const mode: CockpitMode = predLabel === "closing" ? "deliberation" : "normal";

  const reasons: string[] = [];
  if (weather === "storm" || weather === "drought") reasons.push(`weather:${weather}`);

  if (muNow >= 0.66) reasons.push("muNow:high");
  if (muSustain >= 0.55) reasons.push("muSustain:high");

  if (alloc.kernel <= 28) reasons.push("kernel:low");
  if (alloc.world >= 45) reasons.push("world:high");
  if (alloc.motion >= 45) reasons.push("motion:high");

  if (presenceActive) reasons.push("presence:on");

  return { omega, windowDays, predLabel, mode, reasons };
}

