export function computeInternalizationScore(input: {
  muHistory: number[];
  omegaHistory: number[];
  coherenceHistory: number[];
  advisorShownCount: number;
}) {

  const avg = (arr: number[]) =>
    arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : 0;

  const muTrend =
    input.muHistory.at(-1)! - input.muHistory[0];

  const omegaTrend =
    input.omegaHistory.at(-1)! - input.omegaHistory[0];

  const cohTrend =
    input.coherenceHistory.at(-1)! - input.coherenceHistory[0];

  let score = 0;

  // μ naturally decreasing
  if (muTrend < -0.08) score += 0.35;

  // Ω expanding
  if (omegaTrend > 0.08) score += 0.35;

  // coherence improving
  if (cohTrend > 0.05) score += 0.2;

  // fewer advisor interventions
  if (input.advisorShownCount < 3) score += 0.1;

  return Math.min(1, score);
}

