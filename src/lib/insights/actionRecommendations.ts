// src/lib/insights/actionRecommendations.ts

import type { CapabilityVector } from "@/lib/sandbox/types";
import type { CombinedInsightInput, RecommendedAction } from "./types";

function getWeakestCapability(vector?: CapabilityVector) {
  if (!vector) return null;

  return Object.entries(vector).sort((a, b) => a[1] - b[1])[0]?.[0] ?? null;
}

export function generateRecommendedActions(
  input: CombinedInsightInput,
): RecommendedAction[] {
  const actions: RecommendedAction[] = [];
  const ff = input.irm.futureFreedom.score;
  const lock = input.irm.lockInRisk.score;
  const fragility = input.irm.fragility.score;
  const mirror = input.mirror.vector;
  const weakest = getWeakestCapability(input.capability);

  if (lock >= 7 || fragility >= 7) {
    actions.push({
      id: "compare-scenarios",
      title: "Compare alternative scenarios",
      message:
        "Before committing, compare this option against at least one lower-lock-in path.",
      actionType: "compare-scenarios",
      target: "/gen-invest/irm09?mode=scenario",
    });
  }

  if (mirror.urgencyBias >= 7) {
    actions.push({
      id: "slow-down",
      title: "Slow the decision process",
      message:
        "Strong urgency is present. Creating time distance may improve structural clarity.",
      actionType: "slow-down",
    });
  }

  if (mirror.narrativeInfluence >= 7 || mirror.externalValidation >= 7) {
    actions.push({
      id: "review-mirror",
      title: "Review decision drivers",
      message:
        "External narratives may be playing a larger role than expected. Re-check what is structurally true for you.",
      actionType: "review-mirror",
      target: "/mirror",
    });
  }

  if (weakest) {
    actions.push({
      id: "run-sandbox",
      title: "Train the weakest capability",
      message:
        `Your current weakest capability appears to be ${weakest}. A targeted Sandbox challenge may improve decision quality.`,
      actionType: "run-sandbox",
      target: "/sandbox",
    });
  }

  if (ff <= 5) {
    actions.push({
      id: "clarify-assumptions",
      title: "Clarify hidden assumptions",
      message:
        "When future flexibility is low, hidden assumptions become more costly. Revisit what must remain true for this path to work.",
      actionType: "clarify-assumptions",
    });
  }

  return actions.slice(0, 4);
}

