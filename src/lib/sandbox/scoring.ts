// src/lib/sandbox/scoring.ts

import {
  CHALLENGE_WEIGHT,
  COGNITIVE_CAPITAL_WEIGHTS,
  DEFAULT_ALPHA,
  DEFAULT_CAPABILITY_VECTOR,
} from "./constants";
import { getCapabilityLevel } from "./levels";
import {
  clamp,
  computeStepScores,
  normalizeExecutionScore,
  normalizeStepScore,
} from "./rubric";
import type {
  CapabilityScores,
  CapabilityUpdateResult,
  CapabilityVector,
  ChallengeAttemptInput,
  ChallengeDifficulty,
  ChallengeScoreResult,
  FullChallengeScoringResult,
} from "./types";

export function mapStepsToCapabilities(
  stepScores: ReturnType<typeof computeStepScores>,
  isCollaborative = false,
): CapabilityScores {
  const s1 = stepScores.s1Context;
  const s2 = stepScores.s2ProblemFraming;
  const s3 = stepScores.s3SystemAnalysis;
  const s4 = stepScores.s4ConceptDesign;
  const s5 = stepScores.s5Reflection;

  return {
    philosophicalReasoning: normalizeStepScore(
      0.45 * s2 + 0.20 * s1 + 0.15 * s4 + 0.20 * s5,
    ),
    structuredThinking: normalizeStepScore(
      0.20 * s2 + 0.60 * s4 + 0.20 * s5,
    ),
    decisionLogic: normalizeStepScore(
      0.35 * s2 + 0.35 * s3 + 0.30 * s4,
    ),
    evidenceInterpretation: normalizeStepScore(
      0.45 * s1 + 0.55 * s3,
    ),
    problemDecomposition: normalizeStepScore(
      0.35 * s2 + 0.65 * s3,
    ),
    strategicForesight: normalizeStepScore(
      0.30 * s1 + 0.20 * s3 + 0.50 * s4,
    ),
    counterfactualThinking: normalizeStepScore(
      0.25 * s3 + 0.75 * s5,
    ),
    collaboration: isCollaborative
      ? normalizeStepScore(0.50 * s4 + 0.50 * s5)
      : 0,
    execution: normalizeExecutionScore(stepScores.executionRaw),
  };
}

export function getReflectionBonus(reflectionRaw: number): number {
  return reflectionRaw >= 7 ? 0.05 : 0;
}

export function applyChallengeWeight(
  scores: CapabilityScores,
  difficulty: ChallengeDifficulty,
  reflectionBonus: number,
): CapabilityScores {
  const baseWeight = CHALLENGE_WEIGHT[difficulty];
  const finalWeight = baseWeight * (1 + reflectionBonus);

  return {
    philosophicalReasoning: clamp(scores.philosophicalReasoning * finalWeight),
    structuredThinking: clamp(scores.structuredThinking * finalWeight),
    decisionLogic: clamp(scores.decisionLogic * finalWeight),
    evidenceInterpretation: clamp(scores.evidenceInterpretation * finalWeight),
    problemDecomposition: clamp(scores.problemDecomposition * finalWeight),
    strategicForesight: clamp(scores.strategicForesight * finalWeight),
    counterfactualThinking: clamp(scores.counterfactualThinking * finalWeight),
    collaboration: clamp(scores.collaboration * finalWeight),
    execution: clamp(scores.execution * finalWeight),
  };
}

export function updateCapabilityVector(
  previous: CapabilityVector,
  contribution: CapabilityScores,
  alpha = DEFAULT_ALPHA,
): CapabilityVector {
  return {
    philosophicalReasoning: clamp(
      previous.philosophicalReasoning * (1 - alpha) +
        contribution.philosophicalReasoning * alpha,
    ),
    structuredThinking: clamp(
      previous.structuredThinking * (1 - alpha) +
        contribution.structuredThinking * alpha,
    ),
    decisionLogic: clamp(
      previous.decisionLogic * (1 - alpha) +
        contribution.decisionLogic * alpha,
    ),
    evidenceInterpretation: clamp(
      previous.evidenceInterpretation * (1 - alpha) +
        contribution.evidenceInterpretation * alpha,
    ),
    problemDecomposition: clamp(
      previous.problemDecomposition * (1 - alpha) +
        contribution.problemDecomposition * alpha,
    ),
    strategicForesight: clamp(
      previous.strategicForesight * (1 - alpha) +
        contribution.strategicForesight * alpha,
    ),
    counterfactualThinking: clamp(
      previous.counterfactualThinking * (1 - alpha) +
        contribution.counterfactualThinking * alpha,
    ),
    collaboration: clamp(
      previous.collaboration * (1 - alpha) +
        contribution.collaboration * alpha,
    ),
    execution: clamp(
      previous.execution * (1 - alpha) +
        contribution.execution * alpha,
    ),
  };
}

export function computeCognitiveCapitalScore(vector: CapabilityVector): number {
  return clamp(
    vector.philosophicalReasoning * COGNITIVE_CAPITAL_WEIGHTS.philosophicalReasoning +
      vector.structuredThinking * COGNITIVE_CAPITAL_WEIGHTS.structuredThinking +
      vector.decisionLogic * COGNITIVE_CAPITAL_WEIGHTS.decisionLogic +
      vector.evidenceInterpretation * COGNITIVE_CAPITAL_WEIGHTS.evidenceInterpretation +
      vector.problemDecomposition * COGNITIVE_CAPITAL_WEIGHTS.problemDecomposition +
      vector.strategicForesight * COGNITIVE_CAPITAL_WEIGHTS.strategicForesight +
      vector.counterfactualThinking * COGNITIVE_CAPITAL_WEIGHTS.counterfactualThinking +
      vector.collaboration * COGNITIVE_CAPITAL_WEIGHTS.collaboration +
      vector.execution * COGNITIVE_CAPITAL_WEIGHTS.execution,
  );
}

export function scoreChallengeAttempt(
  input: ChallengeAttemptInput,
  previousVector: CapabilityVector = DEFAULT_CAPABILITY_VECTOR,
): FullChallengeScoringResult {
  const stepScores = computeStepScores(input);

  const capabilityScores = mapStepsToCapabilities(
    stepScores,
    input.isCollaborative ?? false,
  );

  const reflectionBonus = getReflectionBonus(stepScores.s5Reflection);

  const weightedContribution = applyChallengeWeight(
    capabilityScores,
    input.difficulty,
    reflectionBonus,
  );

  const current = updateCapabilityVector(previousVector, weightedContribution);

  const deltas: CapabilityVector = {
    philosophicalReasoning:
      current.philosophicalReasoning - previousVector.philosophicalReasoning,
    structuredThinking:
      current.structuredThinking - previousVector.structuredThinking,
    decisionLogic: current.decisionLogic - previousVector.decisionLogic,
    evidenceInterpretation:
      current.evidenceInterpretation - previousVector.evidenceInterpretation,
    problemDecomposition:
      current.problemDecomposition - previousVector.problemDecomposition,
    strategicForesight:
      current.strategicForesight - previousVector.strategicForesight,
    counterfactualThinking:
      current.counterfactualThinking - previousVector.counterfactualThinking,
    collaboration: current.collaboration - previousVector.collaboration,
    execution: current.execution - previousVector.execution,
  };

  const challengeResult: ChallengeScoreResult = {
    challengeId: input.challengeId,
    challengeSlug: input.challengeSlug,
    difficulty: input.difficulty,
    challengeWeight: CHALLENGE_WEIGHT[input.difficulty],
    stepScores,
    reflectionBonus,
    capabilityScores,
    weightedContribution,
  };

  const updateResult: CapabilityUpdateResult = {
    previous: previousVector,
    current,
    deltas,
    cognitiveCapitalScore: computeCognitiveCapitalScore(current),
    levelLabels: {
      philosophicalReasoning: getCapabilityLevel(current.philosophicalReasoning),
      structuredThinking: getCapabilityLevel(current.structuredThinking),
      decisionLogic: getCapabilityLevel(current.decisionLogic),
      evidenceInterpretation: getCapabilityLevel(current.evidenceInterpretation),
      problemDecomposition: getCapabilityLevel(current.problemDecomposition),
      strategicForesight: getCapabilityLevel(current.strategicForesight),
      counterfactualThinking: getCapabilityLevel(current.counterfactualThinking),
      collaboration: getCapabilityLevel(current.collaboration),
      execution: getCapabilityLevel(current.execution),
    },
  };

  return {
    challengeResult,
    updateResult,
  };
}

