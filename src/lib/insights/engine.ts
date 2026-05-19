// src/lib/insights/engine.ts

import { generateStructuralInsight } from "./structuralInsight";
import { generateDriverInsight } from "./driverInsight";
import { generateCombinedTensionInsight } from "./combinedInsight";
import { generateRecommendedActions } from "./actionRecommendations";
import type { CombinedInsightInput, CombinedInsightResult } from "./types";

export function generateCombinedInsight(
  input: CombinedInsightInput,
): CombinedInsightResult {
  const structuralInsight = generateStructuralInsight(input.irm);
  const driverInsight = generateDriverInsight(input.mirror);
  const combinedTension = generateCombinedTensionInsight(
    input.irm,
    input.mirror.vector,
  );

  const riskMessage =
    input.irm.lockInRisk.score >= 7
      ? "This decision carries meaningful structural commitment."
      : input.irm.fragility.score >= 7
      ? "This decision is highly sensitive to changing conditions."
      : input.irm.futureFreedom.score <= 5
      ? "This decision may narrow your future option space."
      : "No dominant structural risk stands out immediately.";

  const recommendedActions = generateRecommendedActions(input);

  return {
    structuralInsight,
    driverInsight,
    combinedTension,
    riskMessage,
    recommendedActions,
  };
}

