import { prisma } from "@/server/db/prisma";
import type { CapabilityVector } from "@/lib/sandbox/types";
import type { CockpitSignalsResult } from "@/lib/cockpit/types";

export async function createCockpitSnapshot(input: {
  userId: string;
  capabilityVector: CapabilityVector;
  cognitiveCapital: number;
  signals: CockpitSignalsResult;
  currentDecisionId?: string;
  summary?: Record<string, unknown>;
}) {
  return prisma.cockpitSnapshot.create({
    data: {
      userId: input.userId,
      capabilityVectorJson: input.capabilityVector as any,
      cognitiveCapital: input.cognitiveCapital,
      signalsJson: input.signals as any,
      currentDecisionId: input.currentDecisionId,
      summaryJson: input.summary as any,
    },
  });
}

export async function getLatestCockpitSnapshotByUserId(userId: string) {
  return prisma.cockpitSnapshot.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

