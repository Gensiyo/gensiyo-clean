// src/lib/sandbox/rubric.ts

import type {
  ChallengeAttemptInput,
  StepRubric,
  StepScores,
} from "./types";

export function clamp(value: number, min = 0, max = 10): number {
  return Math.max(min, Math.min(max, value));
}

export function validateStepRubric(step: StepRubric): StepRubric {
  return {
    a: clamp(step.a, 0, 2),
    b: clamp(step.b, 0, 2),
    c: clamp(step.c, 0, 2),
    d: clamp(step.d, 0, 2),
  };
}

export function scoreStep(step: StepRubric): number {
  const safe = validateStepRubric(step);
  return safe.a + safe.b + safe.c + safe.d;
}

export function normalizeStepScore(raw: number): number {
  return clamp((raw / 8) * 10, 0, 10);
}

export function normalizeExecutionScore(raw: number): number {
  return clamp((raw / 6) * 10, 0, 10);
}

export function computeStepScores(input: ChallengeAttemptInput): StepScores {
  return {
    s1Context: scoreStep(input.rubric.context),
    s2ProblemFraming: scoreStep(input.rubric.problemFraming),
    s3SystemAnalysis: scoreStep(input.rubric.systemAnalysis),
    s4ConceptDesign: scoreStep(input.rubric.conceptDesign),
    s5Reflection: scoreStep(input.rubric.reflection),
    executionRaw:
      clamp(input.execution.completion, 0, 2) +
      clamp(input.execution.engagement, 0, 2) +
      clamp(input.execution.consistency, 0, 2),
  };
}

