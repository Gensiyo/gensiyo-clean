// src/lib/sandbox/constants.ts

import type { CapabilityVector, ChallengeDifficulty } from "./types";

export const CHALLENGE_WEIGHT: Record<ChallengeDifficulty, number> = {
  explorer: 1.0,
  analyst: 1.1,
  strategist: 1.25,
  systemArchitect: 1.4,
};

export const DEFAULT_CAPABILITY_VECTOR: CapabilityVector = {
  philosophicalReasoning: 2,
  structuredThinking: 2,
  decisionLogic: 2,
  evidenceInterpretation: 2,
  problemDecomposition: 2,
  strategicForesight: 2,
  counterfactualThinking: 2,
  collaboration: 2,
  execution: 2,
};

export const DEFAULT_ALPHA = 0.22;

export const COGNITIVE_CAPITAL_WEIGHTS = {
  philosophicalReasoning: 0.10,
  structuredThinking: 0.12,
  decisionLogic: 0.14,
  evidenceInterpretation: 0.10,
  problemDecomposition: 0.14,
  strategicForesight: 0.14,
  counterfactualThinking: 0.10,
  collaboration: 0.06,
  execution: 0.10,
} as const;

