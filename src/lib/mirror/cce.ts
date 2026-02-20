// src/lib/mirror/cce.ts
import type { CockpitState } from "@/lib/mirror/cockpitStorage";

const EPS = 1e-6;

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function climateBand(C: number) {
  if (C < 0.4) return "horizon" as const;
  if (C < 0.8) return "window" as const;
  if (C < 1.2) return "fog" as const;
  return "storm" as const;
}

/**
 * ✅ 从 cockpit modules 计算 CCE + Cockpit bars
 * - 不依赖 server
 * - 纯函数：给 UI / storage 用
 */
export function computeCCE(state: CockpitState) {
  const m = state.modules ?? ({} as any);

  const irm02U = Number(m.irm02?.payload?.U ?? 0);         // 0..1
  const irm03Stability = Number(m.irm03?.payload?.S ?? 0); // 0..1（建议你在 IRM-03 result 写入 S）
  const irm04I = Number(m.irm04?.payload?.I ?? 0);         // 0..1
  const irm04B = Number(m.irm04?.payload?.B ?? 1);         // 0..1
  const irm04CG = Number(m.irm04?.payload?.CG ?? 0);       // 0..1
  const irm04Presence = Boolean(m.irm04?.payload?.presence ?? false);

  // ----- CCE variables (0..1) -----
  const CG = clamp01(irm04CG);
  const U = clamp01(irm02U);

  // Momentum: MVP = irreversibility intensity
  const M = clamp01(irm04I);

  // Correction capacity: stability + backup margin
  const CC = clamp01(0.65 * clamp01(irm03Stability) + 0.35 * clamp01(irm04B));

  // Timescale mismatch: MVP heuristic
  const T = irm04Presence ? 0.85 : 0.55;

  // ----- CCE index -----
  const C = (CG * M * U * T) / (CC + EPS);

  // ----- Cockpit bars -----
  const world = clamp01(U);
  const motion = clamp01(M * T * CG);
  const kernel = clamp01(CC);

  const presence =
    irm04Presence ||
    CG >= 0.6 ||
    (M >= 0.6 && CC <= 0.45) ||
    (U >= 0.7 && CC <= 0.5);

  return {
    CG, CC, M, U, T,
    C,
    climate: climateBand(C),
    world, motion, kernel,
    presence,
    updatedAt: Date.now(),
  };
}

