export type TrajectorySample = {
  ts: number;
  mu: number;        // 当前压力
  omega: number;     // 自由度
  coherence: number; // 现实一致性
};

export type DecisionTrajectory =
  | "stabilizing"
  | "drift"
  | "lockin";

function avg(arr: number[]) {
  return arr.reduce((s, x) => s + x, 0) / arr.length;
}

function slope(values: number[]) {
  if (values.length < 2) return 0;
  return values[values.length - 1] - values[0];
}

export function computeTrajectory(
  history: TrajectorySample[]
): DecisionTrajectory {

  if (history.length < 3) return "drift";

  const recent = history.slice(-6);

  const muTrend = slope(recent.map(x => x.mu));
  const omegaTrend = slope(recent.map(x => x.omega));
  const cohTrend = slope(recent.map(x => x.coherence));

  // --------------------
  // classification
  // --------------------

  if (muTrend < -0.08 && omegaTrend > 0.08 && cohTrend > 0) {
    return "stabilizing";
  }

  if (muTrend > 0.08 && omegaTrend < -0.08) {
    return "lockin";
  }

  return "drift";
}

