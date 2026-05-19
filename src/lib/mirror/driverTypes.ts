// src/lib/mirror/driverTypes.ts

export type MirrorDriverKey =
  | "urgencyBias"
  | "narrativeInfluence"
  | "riskSensitivity"
  | "controlOrientation"
  | "identityCommitment"
  | "externalValidation";

export interface MirrorDriverVector {
  urgencyBias: number;
  narrativeInfluence: number;
  riskSensitivity: number;
  controlOrientation: number;
  identityCommitment: number;
  externalValidation: number;
}

export interface MirrorQuestionOption {
  value: number; // 1-5
  label: string;
  labelZh: string;
}

export interface MirrorQuestion {
  id: string;
  prompt: string;
  promptZh: string;
  driverWeights: Partial<Record<MirrorDriverKey, number>>;
  reverseScored?: boolean;
}

export interface MirrorAssessmentInput {
  answers: Record<string, number>; // questionId -> 1-5
}

export interface MirrorDriverBreakdownItem {
  questionId: string;
  rawValue: number;
  adjustedValue: number;
  weight: number;
  contribution: number;
}

export interface MirrorDriverScore {
  score: number; // 0-10
  breakdown: MirrorDriverBreakdownItem[];
}

export interface MirrorScoringResult {
  vector: MirrorDriverVector;
  topDrivers: MirrorDriverKey[];
  breakdownByDriver: Record<MirrorDriverKey, MirrorDriverScore>;
}

