import { prisma } from "@/server/db/prisma";
import type { FullChallengeScoringResult } from "@/lib/sandbox/types";

export async function createSandboxAttempt(input: {
  userId: string;
  challengeId: string;
  challengeSlug: string;
  difficulty: string;
  answers: Record<string, string>;
  result: FullChallengeScoringResult;
}) {
  return prisma.sandboxAttempt.create({
    data: {
      userId: input.userId,
      challengeId: input.challengeId,
      challengeSlug: input.challengeSlug,
      difficulty: input.difficulty,
      answersJson: input.answers,
      stepScoresJson: input.result.challengeResult.stepScores as any,
      capabilityScoresJson: input.result.challengeResult.capabilityScores as any,
      weightedJson: input.result.challengeResult.weightedContribution as any,
      resultJson: input.result as any,
    },
  });
}

export async function getSandboxAttemptById(id: string) {
  return prisma.sandboxAttempt.findUnique({
    where: { id },
  });
}

export async function getLatestSandboxAttemptByUserId(userId: string) {
  return prisma.sandboxAttempt.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function listSandboxAttemptsByUserId(userId: string, take = 10) {
  return prisma.sandboxAttempt.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

