"use server";

import { getCurrentUserId } from "@/server/auth/getCurrentUserId";
import { ensureUser } from "@/server/repositories/userRepository";
import { createSandboxAttempt } from "@/server/repositories/sandboxRepository";
import {
  createCapabilitySnapshot,
  getLatestCapabilitySnapshotByUserId,
} from "@/server/repositories/capabilityRepository";
import { createCockpitSnapshot } from "@/server/repositories/cockpitRepository";

import {
  DEFAULT_CAPABILITY_VECTOR,
  scoreChallengeAttempt,
} from "@/lib/sandbox";
import { generateCockpitSignals } from "@/lib/cockpit";

export interface SubmitSandboxActionInput {
  challengeId: string;
  challengeSlug: string;
  difficulty: "explorer" | "analyst" | "strategist" | "systemArchitect";
  answers: {
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
  };
}

export interface SubmitSandboxActionResult {
  ok: boolean;
  attemptId?: string;
  redirectTo?: string;
  error?: string;
}

function mockScoreFromText(text: string): number {
  const len = text.trim().length;
  if (len > 700) return 2;
  if (len > 180) return 1.5;
  if (len > 40) return 1;
  if (len > 0) return 0.5;
  return 0;
}

function toStepRubric(text: string) {
  const score = mockScoreFromText(text);
  return {
    a: Math.min(2, score),
    b: Math.min(2, score),
    c: Math.min(2, score),
    d: Math.min(2, score),
  };
}

export async function submitSandboxAction(
  input: SubmitSandboxActionInput,
): Promise<SubmitSandboxActionResult> {
  try {
    const userId = await getCurrentUserId();
    await ensureUser(userId);

    const latestCapability = await getLatestCapabilitySnapshotByUserId(userId);
    const previousVector =
      (latestCapability?.vectorJson as typeof DEFAULT_CAPABILITY_VECTOR | null) ??
      DEFAULT_CAPABILITY_VECTOR;

    const result = scoreChallengeAttempt(
      {
        challengeId: input.challengeId,
        challengeSlug: input.challengeSlug,
        difficulty: input.difficulty,
        rubric: {
          context: toStepRubric(input.answers.context),
          problemFraming: toStepRubric(input.answers.problemFraming),
          systemAnalysis: toStepRubric(input.answers.systemAnalysis),
          conceptDesign: toStepRubric(input.answers.conceptDesign),
          reflection: toStepRubric(input.answers.reflection),
        },
        execution: {
          completion: 2,
          engagement: 2,
          consistency: 1,
        },
        isCollaborative: false,
      },
      previousVector,
    );

    const attempt = await createSandboxAttempt({
      userId,
      challengeId: input.challengeId,
      challengeSlug: input.challengeSlug,
      difficulty: input.difficulty,
      answers: input.answers,
      result,
    });

    await createCapabilitySnapshot({
      userId,
      sourceType: "sandbox",
      sourceId: attempt.id,
      vector: result.updateResult.current,
      cognitiveCapital: result.updateResult.cognitiveCapitalScore,
    });

    const cockpitSignals = generateCockpitSignals({
      capabilityCurrent: result.updateResult.current,
      capabilityPrevious: result.updateResult.previous,
      decisionHistory: [],
    });

    await createCockpitSnapshot({
      userId,
      capabilityVector: result.updateResult.current,
      cognitiveCapital: result.updateResult.cognitiveCapitalScore,
      signals: cockpitSignals,
      summary: {
        source: "submitSandboxAction",
        challengeSlug: input.challengeSlug,
      },
    });

    return {
      ok: true,
      attemptId: attempt.id,
      redirectTo: `/sandbox/results/${attempt.id}`,
    };
  } catch (error) {
    console.error("submitSandboxAction failed:", error);
    return {
      ok: false,
      error: "Failed to save Sandbox attempt.",
    };
  }
}

