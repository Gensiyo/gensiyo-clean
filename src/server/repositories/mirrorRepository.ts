import { prisma } from "@/server/db/prisma";
import type { MirrorScoringResult } from "@/lib/mirror/driverTypes";
import type { MirrorDriverSignal } from "@/lib/mirror/driverSignals";

export async function createMirrorAssessment(input: {
  userId: string;
  answers: Record<string, number>;
  scoring: MirrorScoringResult;
  signals: MirrorDriverSignal[];
}) {
  return prisma.mirrorAssessment.create({
    data: {
      userId: input.userId,
      answersJson: input.answers,
      vectorJson: input.scoring.vector as any,
      topDriversJson: input.scoring.topDrivers as any,
      signalsJson: input.signals as any,
    },
  });
}

export async function getMirrorAssessmentById(id: string) {
  return prisma.mirrorAssessment.findUnique({
    where: { id },
  });
}

export async function getLatestMirrorAssessmentByUserId(userId: string) {
  return prisma.mirrorAssessment.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function listMirrorAssessmentsByUserId(userId: string, take = 10) {
  return prisma.mirrorAssessment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

