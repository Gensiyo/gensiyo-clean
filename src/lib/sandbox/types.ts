// src/lib/sandbox/types.ts

export type CapabilityKey =
  | "philosophicalReasoning"
  | "structuredThinking"
  | "decisionLogic"
  | "evidenceInterpretation"
  | "problemDecomposition"
  | "strategicForesight"
  | "counterfactualThinking"
  | "collaboration"
  | "execution";

export interface CapabilityVector {
  philosophicalReasoning: number;
  structuredThinking: number;
  decisionLogic: number;
  evidenceInterpretation: number;
  problemDecomposition: number;
  strategicForesight: number;
  counterfactualThinking: number;
  collaboration: number;
  execution: number;
}

export type ChallengeDifficulty =
  | "explorer"
  | "analyst"
  | "strategist"
  | "systemArchitect";

export interface StepRubric {
  a: number; // 0-2
  b: number; // 0-2
  c: number; // 0-2
  d: number; // 0-2
}

export interface ChallengeRubricInput {
  context: StepRubric;
  problemFraming: StepRubric;
  systemAnalysis: StepRubric;
  conceptDesign: StepRubric;
  reflection: StepRubric;
}

export interface ExecutionInput {
  completion: number;   // 0-2
  engagement: number;   // 0-2
  consistency: number;  // 0-2
}

export interface ChallengeAttemptInput {
  challengeId: string;
  challengeSlug: string;
  difficulty: ChallengeDifficulty;
  rubric: ChallengeRubricInput;
  execution: ExecutionInput;
  isCollaborative?: boolean;
}

export interface StepScores {
  s1Context: number;         // 0-8
  s2ProblemFraming: number;  // 0-8
  s3SystemAnalysis: number;  // 0-8
  s4ConceptDesign: number;   // 0-8
  s5Reflection: number;      // 0-8
  executionRaw: number;      // 0-6
}

export interface CapabilityScores extends CapabilityVector {}

export type CapabilityLevel =
  | "emerging"
  | "developing"
  | "practicing"
  | "strong"
  | "advanced";

export interface ChallengeScoreResult {
  challengeId: string;
  challengeSlug: string;
  difficulty: ChallengeDifficulty;
  challengeWeight: number;
  stepScores: StepScores;
  reflectionBonus: number;
  capabilityScores: CapabilityScores;
  weightedContribution: CapabilityScores;
}

export interface CapabilityUpdateResult {
  previous: CapabilityVector;
  current: CapabilityVector;
  deltas: CapabilityVector;
  cognitiveCapitalScore: number;
  levelLabels: Record<CapabilityKey, CapabilityLevel>;
}

export interface FullChallengeScoringResult {
  challengeResult: ChallengeScoreResult;
  updateResult: CapabilityUpdateResult;
}

