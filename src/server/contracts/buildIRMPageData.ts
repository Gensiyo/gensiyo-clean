import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getIRMDecisionById } from "@/server/repositories/irmRepository";
import { getIRM09TemplateBySlug } from "@/lib/gen-invest/irm09Index";
import { buildIRMPageContract } from "@/lib/contracts/irmPage";
import { scoreIRM09, scoreIRM09Scenarios } from "@/lib/gen-invest/irm09Index";
import { generateCombinedInsight } from "@/lib/insights/engine";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { mergeIRM09TemplateContent } from "@/lib/gen-invest/mergeIRM09TemplateContent";

export async function buildIRMPageData({
  templateSlug,
  resultId,
}: {
  templateSlug: string;
  resultId?: string;
}) {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const { locale } = await getCurrentDictionary();

  const rawTemplate = getIRM09TemplateBySlug(templateSlug);

  if (!rawTemplate) {
    throw new Error(`Template not found: ${templateSlug}`);
  }

  const template = mergeIRM09TemplateContent(locale, rawTemplate);

  if (resultId) {
    const record = await getIRMDecisionById(resultId);

    if (record) {
      const scoring = record.scoringJson as any;
      const combinedInsight = record.combinedInsightJson as any;
      const scenarioComparison = (record.scenarioJson as any) ?? undefined;

      return buildIRMPageContract({
        template,
        scoring,
        combinedInsight,
        scenarioComparison,
      });
    }
  }

  const defaultValues = Object.fromEntries(
    template.primaryVariables.map((v) => [v.key, v.defaultValue]),
  );

  const scoring = scoreIRM09({
    templateId: template.id,
    values: defaultValues,
  });

  const combinedInsight = generateCombinedInsight({
    irm: scoring,
    mirror: {
      vector: {
        urgencyBias: 6.8,
        narrativeInfluence: 5.7,
        riskSensitivity: 6.2,
        controlOrientation: 5.5,
        identityCommitment: 4.8,
        externalValidation: 4.2,
      },
      topDrivers: ["urgencyBias", "riskSensitivity", "narrativeInfluence"],
    },
    capability: {
      philosophicalReasoning: 4.2,
      structuredThinking: 5.1,
      decisionLogic: 4.9,
      evidenceInterpretation: 4.1,
      problemDecomposition: 5.3,
      strategicForesight: 4.5,
      counterfactualThinking: 4.0,
      collaboration: 3.8,
      execution: 4.7,
    },
  });

  const scenarioComparison = scoreIRM09Scenarios([
    {
      id: "a",
      title: "Current path",
      templateId: template.id,
      values: defaultValues,
    },
    {
      id: "b",
      title: "Alternative path",
      templateId: template.id,
      values: Object.fromEntries(
        Object.entries(defaultValues).map(([key, value]) => [
          key,
          Math.max(1, Number(value) - 1),
        ]),
      ),
    },
  ]);

  return buildIRMPageContract({
    template,
    scoring,
    combinedInsight,
    scenarioComparison,
  });
}

