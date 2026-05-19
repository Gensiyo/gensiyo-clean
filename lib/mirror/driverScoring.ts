// src/lib/mirror/driverScoring.ts

import { MIRROR_QUESTIONS } from "./driverCatalog";
import type {
  MirrorAssessmentInput,
  MirrorDriverBreakdownItem,
  MirrorDriverKey,
  MirrorDriverScore,
  MirrorDriverVector,
  MirrorScoringResult,
} from "./driverTypes";

function clamp(value: number, min = 0, max = 10): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeFivePoint(value: number): number {
  return clamp(((value - 1) / 4) * 10, 0, 10);
}

function scoreDriver(
  driver: MirrorDriverKey,
  answers: MirrorAssessmentInput["answers"],
): MirrorDriverScore {
  const relevantQuestions = MIRROR_QUESTIONS.filter(
    (q) => typeof q.driverWeights[driver] === "number",
  );

  const breakdown: MirrorDriverBreakdownItem[] = [];
  let weightedSum = 0;
  let totalWeight = 0;

  for (const question of relevantQuestions) {
    const rawValue = answers[question.id];
    if (typeof rawValue !== "number") continue;

    const normalized = normalizeFivePoint(rawValue);
    const adjustedValue = question.reverseScored ? 10 - normalized : normalized;
    const weight = question.driverWeights[driver] ?? 0;
    const contribution = adjustedValue * weight;

    weightedSum += contribution;
    totalWeight += weight;

    breakdown.push({
      questionId: question.id,
      rawValue,
      adjustedValue: Number(adjustedValue.toFixed(2)),
      weight,
      contribution: Number(contribution.toFixed(2)),
    });
  }

  const score = totalWeight > 0 ? weightedSum / totalWeight : 0;

  return {
    score: Number(clamp(score).toFixed(2)),
    breakdown,
  };
}

export function scoreMirrorDrivers(
  input: MirrorAssessmentInput,
): MirrorScoringResult {
  const drivers: MirrorDriverKey[] = [
    "urgencyBias",
    "narrativeInfluence",
    "riskSensitivity",
    "controlOrientation",
    "identityCommitment",
    "externalValidation",
  ];

  const breakdownByDriver = Object.fromEntries(
    drivers.map((driver) => [driver, scoreDriver(driver, input.answers)]),
  ) as Record<MirrorDriverKey, MirrorDriverScore>;

  const vector: MirrorDriverVector = {
    urgencyBias: breakdownByDriver.urgencyBias.score,
    narrativeInfluence: breakdownByDriver.narrativeInfluence.score,
    riskSensitivity: breakdownByDriver.riskSensitivity.score,
    controlOrientation: breakdownByDriver.controlOrientation.score,
    identityCommitment: breakdownByDriver.identityCommitment.score,
    externalValidation: breakdownByDriver.externalValidation.score,
  };

  const topDrivers = (Object.entries(vector) as [MirrorDriverKey, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key]) => key);

  return {
    vector,
    topDrivers,
    breakdownByDriver,
  };
}

