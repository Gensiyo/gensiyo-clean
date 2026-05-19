// src/lib/insights/structuralInsight.ts

import type { IRM09ScoringResult } from "@/lib/gen-invest/irm09Types";
import type { StructuralInsight } from "./types";

export function generateStructuralInsight(
  irm: IRM09ScoringResult,
): StructuralInsight {
  const ff = irm.futureFreedom.score;
  const lock = irm.lockInRisk.score;
  const fragility = irm.fragility.score;

  if (ff >= 7 && lock <= 5) {
    return {
      title: "This decision preserves strategic freedom",
      message:
        "The structure of this decision appears to keep future options relatively open while avoiding excessive lock-in.",
      emphasis: "future-freedom",
    };
  }

  if (lock >= 7 && ff <= 5) {
    return {
      title: "This decision compresses future flexibility",
      message:
        "The structure of this decision introduces meaningful commitment and may reduce your ability to change course later.",
      emphasis: "lock-in",
    };
  }

  if (fragility >= 7) {
    return {
      title: "This decision looks structurally fragile",
      message:
        "Even if the path is attractive, it appears especially sensitive to external shocks, volatility, or changing conditions.",
      emphasis: "fragility",
    };
  }

  return {
    title: "This decision contains mixed structural trade-offs",
    message:
      "The decision does not appear purely open or purely restrictive. It may preserve some opportunity while introducing notable commitments.",
    emphasis: "balanced",
  };
}

