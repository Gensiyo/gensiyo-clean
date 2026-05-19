// src/lib/insights/combinedInsight.ts

import type { IRM09ScoringResult } from "@/lib/gen-invest/irm09Types";
import type { MirrorDriverVector } from "@/lib/mirror/driverTypes";
import type { CombinedTensionInsight } from "./types";

export function generateCombinedTensionInsight(
  irm: IRM09ScoringResult,
  mirror: MirrorDriverVector,
): CombinedTensionInsight {
  const ff = irm.futureFreedom.score;
  const lock = irm.lockInRisk.score;
  const fragility = irm.fragility.score;

  if (lock >= 7 && mirror.urgencyBias >= 7) {
    return {
      title: "Urgency may be amplifying commitment",
      message:
        "This decision already carries high structural lock-in, and a strong sense of urgency may make that commitment feel more necessary than it is.",
      pattern: "urgency-vs-lockin",
    };
  }

  if (lock >= 6 && mirror.narrativeInfluence >= 7) {
    return {
      title: "Narrative may be outweighing structure",
      message:
        "This path appears structurally restrictive, yet strong external narratives may be making it feel more legitimate or inevitable.",
      pattern: "narrative-vs-structure",
    };
  }

  if (ff <= 5 && mirror.identityCommitment >= 7) {
    return {
      title: "Identity may be reducing flexibility",
      message:
        "Part of the difficulty here may come from how strongly this path has become tied to who you believe you are.",
      pattern: "identity-vs-flexibility",
    };
  }

  if (fragility >= 6.5 && mirror.controlOrientation >= 7) {
    return {
      title: "Control preference may conceal fragility",
      message:
        "This path may feel attractive because it seems understandable and manageable, but structurally it remains vulnerable to external change.",
      pattern: "control-vs-adaptability",
    };
  }

  if (ff >= 6.5 && mirror.riskSensitivity >= 7) {
    return {
      title: "Risk sensitivity may be narrowing optionality",
      message:
        "This decision may actually preserve useful future flexibility, but a strong focus on downside risk could make the path feel less viable than it structurally is.",
      pattern: "risk-vs-optionality",
    };
  }

  return {
    title: "No major structural-driver tension detected",
    message:
      "Your current driver pattern does not appear to be strongly distorting the visible structure of this decision.",
    pattern: "none",
  };
}

