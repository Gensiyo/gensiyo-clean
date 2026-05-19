import { prisma } from "@/server/db/prisma";
import type { CapabilityVector } from "@/lib/sandbox/types";

export async function createCapabilitySnapshot(input: {
  userId: string;
  sourceType: string;
  sourceId?: string;
  vector: CapabilityVector;
  cognitiveCapital: number;
}) {
  return prisma.capabilitySnapshot.create({
    data: {
      userId: input.userId,
      sourceType: input.sourceType,
      sourceId: input.sourceId,
      vectorJson: input.vector as any,
      cognitiveCapital: input.cognitiveCapital,
    },
  });
}

export async function getLatestCapabilitySnapshotByUserId(userId: string) {
  return prisma.capabilitySnapshot.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPreviousCapabilitySnapshotByUserId(userId: string) {
  return prisma.capabilitySnapshot.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 2,
  });
}

export async function listCapabilitySnapshotsByUserId(userId: string, take = 10) {
  return prisma.capabilitySnapshot.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

