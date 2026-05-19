import { prisma } from "@/server/db/prisma";
import type { IRM09ScoringResult } from "@/lib/gen-invest/irm09Types";
import type { CombinedInsightResult } from "@/lib/insights/types";
import type { IRM09ScenarioComparisonResult } from "@/lib/gen-invest/irm09Scenario";

export async function createIRMDecision(input: {
  userId: string;
  templateId: string;
  templateSlug: string;
  title?: string;
  inputValues: Record<string, number>;
  scoring: IRM09ScoringResult;
  combinedInsight: CombinedInsightResult;
  scenario?: IRM09ScenarioComparisonResult | null;
}) {
  return prisma.irmDecision.create({
    data: {
      userId: input.userId,
      templateId: input.templateId,
      templateSlug: input.templateSlug,
      title: input.title,
      inputValuesJson: input.inputValues,
      scoringJson: input.scoring as any,
      combinedInsightJson: input.combinedInsight as any,
      scenarioJson: input.scenario as any,
    },
  });
}

export async function getIRMDecisionById(id: string) {
  return prisma.irmDecision.findUnique({
    where: { id },
  });
}

export async function getLatestIRMDecisionByUserId(userId: string) {
  return prisma.irmDecision.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function listIRMDecisionsByUserId(userId: string, take = 10) {
  return prisma.irmDecision.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

