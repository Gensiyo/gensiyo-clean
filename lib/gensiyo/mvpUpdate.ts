import type { MVPCheckin, MVPStateVector, UpdateParams, UpdateResult } from "./mvpTypes";

const clamp010 = (x: number) => Math.max(0, Math.min(10, x));

/**
 * Default weights (MVP):
 * Keep simple, calibrate later with personal history.
 */
const W_U = {
  u_learning: 0.30,
  u_dialogue: 0.25,
  u_protocol: 0.25,
  u_recovery: 0.20
};

const W_Sigma = {
  s_tasks: 0.25,
  s_info: 0.25,
  s_deadline: 0.30,
  s_event: 0.20
};

/**
 * How U / G / Sigma affect each axis.
 * Positive for U, negative for G and Sigma.
 * (This is intentionally conservative.)
 */
const EFFECTS = {
  S: { U: 0.55, G: 0.35, Sigma: 0.45 },
  I: { U: 0.45, G: 0.45, Sigma: 0.25 },
  DFL: { U: 0.35, G: 0.55, Sigma: 0.35 }
};

function dot<T extends Record<string, number>>(w: T, x: Record<string, number>) {
  let s = 0;
  for (const k of Object.keys(w)) s += (w as any)[k] * (x as any)[k];
  return s;
}

/**
 * Gradient proxy G:
 * - lower V2/V4 => higher G
 * - low DFL makes lock-in easier => adds penalty
 */
function computeG(input: MVPCheckin) {
  const invV2 = 10 - input.V2; // 0..10
  const invV4 = 10 - input.V4; // 0..10

  // Base: narrative lock-in and feedback collapse
  const base = 0.55 * invV2 + 0.45 * invV4;

  // Low DFL penalty (soft): if DFL < 4, add up to +2
  const dflPenalty = input.DFL < 4 ? (4 - input.DFL) * 0.5 : 0;

  return clamp010(base + dflPenalty);
}

export function updateMVP(
  currentX: MVPStateVector,
  input: MVPCheckin,
  params: UpdateParams = {}
): UpdateResult {
  const dt = params.dt ?? 1;
  const alpha = params.alpha ?? 0.12; // small daily drift
  const beta  = params.beta  ?? 0.10;
  const gamma = params.gamma ?? 0.11;

  const U = clamp010(dot(W_U, input));
  const Sigma = clamp010(dot(W_Sigma, input));
  const G = computeG(input);

  // dX = dt * ( alpha*U - beta*G - gamma*Sigma ) distributed by axis effects
  const dCommon = dt * (alpha * U - beta * G - gamma * Sigma);

  const dS   = dCommon * (EFFECTS.S.U   + EFFECTS.S.G   + EFFECTS.S.Sigma) * 0.33;
  const dI   = dCommon * (EFFECTS.I.U   + EFFECTS.I.G   + EFFECTS.I.Sigma) * 0.33;
  const dDFL = dCommon * (EFFECTS.DFL.U + EFFECTS.DFL.G + EFFECTS.DFL.Sigma) * 0.33;

  // Note: This is an MVP drift model. Calibrate later per user.
  const nextX: MVPStateVector = {
    S: clamp010(currentX.S + dS),
    I: clamp010(currentX.I + dI),
    DFL: clamp010(currentX.DFL + dDFL)
  };

  // Risk approx (MVP): external load vs stability
  const Risk = clamp010(Sigma - currentX.S + 5); // shift to keep positive-ish 0..10

  const warnings: UpdateResult["warnings"] = [];

  if (Risk >= 7) {
    warnings.push({
      code: "HIGH_RISK",
      severity: "danger",
      messageKey: "mvp.warnings.HIGH_RISK"
    });
  } else if (Risk >= 5) {
    warnings.push({
      code: "HIGH_RISK",
      severity: "warn",
      messageKey: "mvp.warnings.MED_RISK"
    });
  }

  if (G >= 7) {
    warnings.push({
      code: "LOCKIN_RISK",
      severity: "warn",
      messageKey: "mvp.warnings.LOCKIN_RISK"
    });
  }

  if (currentX.DFL <= 3) {
    warnings.push({
      code: "LOW_DFL",
      severity: "warn",
      messageKey: "mvp.warnings.LOW_DFL"
    });
  }

  // Fast decision condition proxy: low V2 + low decision latency implied
  if (input.V2 <= 3 && input.s_deadline >= 7) {
    warnings.push({
      code: "FAST_DECISION",
      severity: "warn",
      messageKey: "mvp.warnings.FAST_DECISION"
    });
  }

  return {
    nextX,
    dX: { S: dS, I: dI, DFL: dDFL },
    aggregates: { U, G, Sigma, Risk },
    warnings
  };
}

