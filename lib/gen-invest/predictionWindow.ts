export type PredictionWindowInput = {
  omega: number;     // 0..1
  mu: number;        // 0..1
  cognitiveGravity: number; // 0..1
  trendOmega?: number; // ΔΩ
  trendMu?: number;    // Δμ
};

export type PredictionWindowResult = {
  windowOpen: boolean;
  confidence: number;
  windowType:
    | "WAIT"
    | "PREPARE"
    | "ACTION"
    | "LOCK_RISK";
};

export function computePredictionWindow(
  x: PredictionWindowInput
): PredictionWindowResult {

  const score =
    0.5 * x.omega +
    0.2 * (x.trendOmega ?? 0) -
    0.4 * x.mu -
    0.3 * x.cognitiveGravity;

  if (x.cognitiveGravity > 0.8)
    return { windowOpen:false, confidence:0.2, windowType:"LOCK_RISK" };

  if (score > 0.35)
    return { windowOpen:true, confidence:score, windowType:"ACTION" };

  if (score > 0.1)
    return { windowOpen:false, confidence:score, windowType:"PREPARE" };

  return { windowOpen:false, confidence:0.5-score, windowType:"WAIT" };
}

