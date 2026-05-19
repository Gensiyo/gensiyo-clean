// src/lib/gen-invest/irm04Org.ts
export type OrgIRM04Input = {
  // 0..1 (sliders)
  commitmentDepth: number;    // sunk cost / committed resources
  exitComplexity: number;     // legal/ops exit difficulty
  dependencyLevel: number;    // coupling to external parties/systems
  timeLock: number;           // duration lock (contract / roadmap)
  reputationExposure: number; // public commitments / brand exposure
};

export type OrgIRM04Output = {
  I: number;   // structural irreversibility intensity (0..1)
  B: number;   // fallback capacity (0..1)  (higher = better)
  CG: number;  // institutional gravity (0..1) (harder to exit)
  tags: string[];
};

function clamp01(x: number) {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

function wsum(parts: Array<[number, number]>) {
  const s = parts.reduce((a, [w, v]) => a + w * v, 0);
  const w = parts.reduce((a, [w]) => a + w, 0);
  return w > 0 ? s / w : 0;
}

/**
 * Gen-Invest IRM-04 (Org) — Structural Irreversibility Modeling
 * - I: “how irreversible the commitment is”
 * - B: “fallback & maneuver capacity”
 * - CG: “institutional gravity / path dependence”
 */
export function computeOrgIRM04(input: OrgIRM04Input): OrgIRM04Output {
  const cd = clamp01(input.commitmentDepth);
  const ex = clamp01(input.exitComplexity);
  const dep = clamp01(input.dependencyLevel);
  const tl = clamp01(input.timeLock);
  const rep = clamp01(input.reputationExposure);

  // Irreversibility intensity: weighted structural lock-in
  const I = clamp01(
    wsum([
      [0.28, cd],
      [0.22, ex],
      [0.20, dep],
      [0.18, tl],
      [0.12, rep],
    ])
  );

  // Institutional gravity: “self-reinforcing pull” (path dependence proxy)
  // More gravity when (cd/ex/dep/tl high) AND reputation is also high.
  const CG = clamp01(
    0.62 * wsum([
      [0.35, cd],
      [0.25, ex],
      [0.20, dep],
      [0.20, tl],
    ]) +
      0.38 * rep
  );

  // Fallback capacity: inverse of key locks + a small “reputation penalty”
  const B = clamp01(
    1 -
      wsum([
        [0.40, cd],
        [0.30, ex],
        [0.20, dep],
        [0.10, tl],
      ]) -
      0.10 * rep
  );

  const tags: string[] = [];
  if (cd >= 0.7) tags.push("sunk:high");
  if (ex >= 0.7) tags.push("exit:hard");
  if (dep >= 0.7) tags.push("dependency:high");
  if (tl >= 0.7) tags.push("timeLock:long");
  if (rep >= 0.7) tags.push("reputation:exposed");

  if (I <= 0.33) tags.push("I:low");
  else if (I <= 0.66) tags.push("I:mid");
  else tags.push("I:high");

  if (B >= 0.66) tags.push("fallback:good");
  else if (B >= 0.35) tags.push("fallback:limited");
  else tags.push("fallback:poor");

  return { I, B, CG, tags };
}

