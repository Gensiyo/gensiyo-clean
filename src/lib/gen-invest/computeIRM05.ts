// src/lib/gen-invest/computeIRM05.ts

import { ReversibilityInput, ReversibilityPlan } from "./irm05Types";

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

export function computeIRM05(input: ReversibilityInput): ReversibilityPlan {

  const I = clamp01(input.irreversibility);
  const B = clamp01(input.backup);
  const CG = clamp01(input.gravity);

  const cost = clamp01(input.commitmentCost);
  const time = clamp01(input.timeLock);
  const identity = clamp01(input.identityBinding);

  // ---- reversibility core ----
  const reversibility =
    (1 - I) * 0.35 +
    B * 0.30 +
    (1 - CG) * 0.20 +
    (1 - cost) * 0.15;

  const reversibilityScore = clamp01(reversibility);

  // ---- risk classification ----
  let riskLevel: "low" | "medium" | "high";

  if (reversibilityScore < 0.35) riskLevel = "high";
  else if (reversibilityScore < 0.65) riskLevel = "medium";
  else riskLevel = "low";

  // ---- engineering suggestions ----
  const redesignActions: string[] = [];
  const engineeringMoves: ReversibilityPlan["engineeringMoves"] = {};

  if (time > 0.6) {
    redesignActions.push("Convert long commitment into staged checkpoints.");
    engineeringMoves.delayCommitment = true;
  }

  if (B < 0.4) {
    redesignActions.push("Design a visible exit path before proceeding.");
    engineeringMoves.createExit = true;
  }

  if (cost > 0.6) {
    redesignActions.push("Reduce irreversible investment exposure.");
    engineeringMoves.reduceExposure = true;
  }

  if (CG > 0.6 || identity > 0.6) {
    redesignActions.push("Create a parallel low-risk alternative path.");
    engineeringMoves.parallelOption = true;
  }

  const explanation =
    riskLevel === "high"
      ? "Decision structure currently locks future optionality."
      : riskLevel === "medium"
      ? "Partial reversibility exists but requires structural redesign."
      : "Decision remains largely reversible.";

  return {
    reversibilityScore,
    riskLevel,
    redesignActions,
    engineeringMoves,
    explanation,
  };
}

