import { getCurrentUserId } from "@/server/auth/getCurrentUserId";
import {
  getLatestMirrorAssessmentByUserId,
  getMirrorAssessmentById,
} from "@/server/repositories/mirrorRepository";
import { buildMirrorPageContract } from "@/lib/contracts/mirrorPage";

function emptyMirrorPageData() {
  return buildMirrorPageContract({
    scoring: {
      vector: {
        urgencyBias: 0,
        narrativeInfluence: 0,
        riskSensitivity: 0,
        controlOrientation: 0,
        identityCommitment: 0,
        externalValidation: 0,
      },
      topDrivers: [],
      breakdownByDriver: {
        urgencyBias: { score: 0, breakdown: [] },
        narrativeInfluence: { score: 0, breakdown: [] },
        riskSensitivity: { score: 0, breakdown: [] },
        controlOrientation: { score: 0, breakdown: [] },
        identityCommitment: { score: 0, breakdown: [] },
        externalValidation: { score: 0, breakdown: [] },
      },
    },
    signals: [],
  });
}

export async function buildMirrorPageData({
  resultId,
}: {
  resultId?: string;
} = {}) {
  const userId = await getCurrentUserId();

  let record = null;

  if (resultId) {
    record = await getMirrorAssessmentById(resultId);
  }

  if (!record) {
    record = await getLatestMirrorAssessmentByUserId(userId);
  }

  if (!record) {
    return emptyMirrorPageData();
  }

  const vector = record.vectorJson as {
    urgencyBias: number;
    narrativeInfluence: number;
    riskSensitivity: number;
    controlOrientation: number;
    identityCommitment: number;
    externalValidation: number;
  };

  const topDrivers = (record.topDriversJson as string[]) ?? [];
  const signals = (record.signalsJson as any[]) ?? [];

  return buildMirrorPageContract({
    scoring: {
      vector,
      topDrivers,
      breakdownByDriver: {
        urgencyBias: { score: vector.urgencyBias, breakdown: [] },
        narrativeInfluence: { score: vector.narrativeInfluence, breakdown: [] },
        riskSensitivity: { score: vector.riskSensitivity, breakdown: [] },
        controlOrientation: { score: vector.controlOrientation, breakdown: [] },
        identityCommitment: { score: vector.identityCommitment, breakdown: [] },
        externalValidation: { score: vector.externalValidation, breakdown: [] },
      },
    },
    signals: signals as any,
  });
}

