// src/lib/mirror/driverSignals.ts

import type { MirrorDriverKey, MirrorDriverVector } from "./driverTypes";

export interface MirrorDriverSignal {
  key: MirrorDriverKey;
  title: string;
  message: string;
  severity: "low" | "medium" | "high";
}

function severity(score: number): "low" | "medium" | "high" {
  if (score >= 8) return "high";
  if (score >= 5.5) return "medium";
  return "low";
}

export function generateMirrorSignals(
  vector: MirrorDriverVector,
): MirrorDriverSignal[] {
  const signals: MirrorDriverSignal[] = [];

  if (vector.urgencyBias >= 6) {
    signals.push({
      key: "urgencyBias",
      title: "Urgency may narrow long-term visibility",
      message:
        "A strong need to decide quickly can make trade-offs and future consequences harder to see clearly.",
      severity: severity(vector.urgencyBias),
    });
  }

  if (vector.narrativeInfluence >= 6) {
    signals.push({
      key: "narrativeInfluence",
      title: "Narrative influence is elevated",
      message:
        "This decision may be shaped by powerful external stories or expectations, not only by structural fit.",
      severity: severity(vector.narrativeInfluence),
    });
  }

  if (vector.riskSensitivity >= 6) {
    signals.push({
      key: "riskSensitivity",
      title: "Risk sensitivity is strong",
      message:
        "You may be prioritizing downside protection, which can be wise—but may also compress future experimentation.",
      severity: severity(vector.riskSensitivity),
    });
  }

  if (vector.controlOrientation >= 6) {
    signals.push({
      key: "controlOrientation",
      title: "Control orientation is shaping preference",
      message:
        "You may be drawn toward decisions that feel understandable and directly manageable.",
      severity: severity(vector.controlOrientation),
    });
  }

  if (vector.identityCommitment >= 6) {
    signals.push({
      key: "identityCommitment",
      title: "Identity attachment may affect flexibility",
      message:
        "Part of this decision may be about preserving a version of yourself, not just choosing the best structure.",
      severity: severity(vector.identityCommitment),
    });
  }

  if (vector.externalValidation >= 6) {
    signals.push({
      key: "externalValidation",
      title: "External validation may be influencing judgment",
      message:
        "How this choice will be perceived may be playing a larger role than expected.",
      severity: severity(vector.externalValidation),
    });
  }

  return signals;
}

