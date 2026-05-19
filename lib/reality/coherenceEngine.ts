export type ExpectationVector = {
  omega?: number;
  lockRisk?: number;
};

export type RealitySignal = {
  muDown?: number;     // μ 是否下降
  omegaUp?: number;    // Ω 是否扩大
  weather?: string;
};

export type CoherenceResult = {
  coherence: number; // 0..1
  realityWeather: "clear" | "fog" | "storm" | "drought";
  tags: string[];
};

function clamp01(x: any) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

export function computeRealityCoherence(
  expect: ExpectationVector,
  reality: RealitySignal
): CoherenceResult {

  const tags: string[] = [];

  const omega = clamp01(expect.omega);
  const lockRisk = clamp01(expect.lockRisk);

  const muDown = clamp01(reality.muDown);
  const omegaUp = clamp01(reality.omegaUp);

  // -----------------------
  // Direction agreement
  // -----------------------

  // 期望：Ω高 + lock低
  const expectedPositive = omega * (1 - lockRisk);

  // 现实：μ下降 + Ω上升
  const realityPositive = (muDown * 0.6 + omegaUp * 0.4);

  const coherence = clamp01(
    1 - Math.abs(expectedPositive - realityPositive)
  );

  // -----------------------
  // Reality Weather mapping
  // -----------------------

  let realityWeather: CoherenceResult["realityWeather"] = "clear";

  if (coherence >= 0.7) {
    realityWeather = "clear";
    tags.push("alignment:high");
  }
  else if (coherence >= 0.45) {
    realityWeather = "fog";
    tags.push("alignment:uncertain");
  }
  else if (muDown < 0.3 && lockRisk > 0.6) {
    realityWeather = "storm";
    tags.push("misalignment:stress");
  }
  else {
    realityWeather = "drought";
    tags.push("misalignment:stagnation");
  }

  return {
    coherence,
    realityWeather,
    tags,
  };
}

