// src/lib/gen-invest/irm09Scoring.ts

import { getIRM09TemplateById } from "./irm09TemplateMaps";
import type {
  IRM09MetricBreakdownItem,
  IRM09MetricResult,
  IRM09ScoringInput,
  IRM09ScoringResult,
  IRM09TemplateMeta,
  IRM09VariableKey,
  IRM09VariableValues,
} from "./irm09Types";

function clamp(value: number, min = 0, max = 10): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeFivePoint(value: number): number {
  return clamp(((value - 1) / 4) * 10, 0, 10);
}

function invertNormalized(value: number): number {
  return clamp(10 - value, 0, 10);
}

function getLabelFromTemplate(
  template: IRM09TemplateMeta,
  key: IRM09VariableKey,
): string {
  const all = [...template.primaryVariables, ...(template.secondaryVariables ?? [])];
  const found = all.find((v) => v.key === key);
  return found?.label ?? key;
}

type MetricMode = "positive" | "inverse";

interface WeightedMetricConfig {
  key: IRM09VariableKey;
  weight: number;
  mode: MetricMode;
}

function buildMetric(
  template: IRM09TemplateMeta,
  values: IRM09VariableValues,
  config: WeightedMetricConfig[],
): IRM09MetricResult {
  const used = config.filter((item) => typeof values[item.key] === "number");

  if (used.length === 0) {
    return { score: 0, breakdown: [] };
  }

  const breakdown: IRM09MetricBreakdownItem[] = [];
  let weightedSum = 0;
  let totalWeight = 0;

  for (const item of used) {
    const raw = values[item.key] as number;
    const normalized = normalizeFivePoint(raw);
    const adjusted =
      item.mode === "positive" ? normalized : invertNormalized(normalized);
    const contribution = adjusted * item.weight;

    weightedSum += contribution;
    totalWeight += item.weight;

    breakdown.push({
      key: item.key,
      label: getLabelFromTemplate(template, item.key),
      value: raw,
      weight: item.weight,
      contribution: Number(contribution.toFixed(3)),
    });
  }

  const score = totalWeight > 0 ? weightedSum / totalWeight : 0;

  return {
    score: Number(clamp(score).toFixed(2)),
    breakdown,
  };
}

function getFutureFreedomConfig(): WeightedMetricConfig[] {
  return [
    { key: "reversibility", weight: 0.22, mode: "positive" },
    { key: "skillTransferability", weight: 0.22, mode: "positive" },
    { key: "dependency", weight: 0.16, mode: "inverse" },
    { key: "resourceCommitment", weight: 0.12, mode: "inverse" },
    { key: "geographicLockIn", weight: 0.10, mode: "inverse" },
    { key: "identityCommitment", weight: 0.08, mode: "inverse" },
    { key: "liquidityRisk", weight: 0.10, mode: "inverse" },
  ];
}

function getLockInConfig(): WeightedMetricConfig[] {
  return [
    { key: "timeHorizon", weight: 0.12, mode: "positive" },
    { key: "dependency", weight: 0.18, mode: "positive" },
    { key: "resourceCommitment", weight: 0.18, mode: "positive" },
    { key: "geographicLockIn", weight: 0.14, mode: "positive" },
    { key: "identityCommitment", weight: 0.12, mode: "positive" },
    { key: "liquidityRisk", weight: 0.14, mode: "positive" },
    { key: "reversibility", weight: 0.12, mode: "inverse" },
  ];
}

function getFragilityConfig(): WeightedMetricConfig[] {
  return [
    { key: "dependency", weight: 0.22, mode: "positive" },
    { key: "environmentalUncertainty", weight: 0.28, mode: "positive" },
    { key: "regulatoryExposure", weight: 0.16, mode: "positive" },
    { key: "liquidityRisk", weight: 0.18, mode: "positive" },
    { key: "resourceCommitment", weight: 0.16, mode: "positive" },
  ];
}

function getStrategicQuadrant(
  futureFreedom: number,
  lockInRisk: number,
): IRM09ScoringResult["strategicQuadrant"] {
  const highFreedom = futureFreedom >= 6;
  const highLock = lockInRisk >= 6;

  if (highFreedom && !highLock) return "strategic-freedom";
  if (highFreedom && highLock) return "conditional-strategy";
  if (!highFreedom && !highLock) return "stable-but-limited";
  return "strategic-trap";
}

function getSummary(
  quadrant: IRM09ScoringResult["strategicQuadrant"],
  ff: number,
  lock: number,
  fragility: number,
): { title: string; message: string } {
  switch (quadrant) {
    case "strategic-freedom":
      return {
        title: "Strategic Freedom",
        message:
          "This decision preserves relatively strong future optionality while keeping lock-in at a manageable level.",
      };
    case "conditional-strategy":
      return {
        title: "Conditional Strategy",
        message:
          "This decision may create meaningful upside, but it also introduces significant commitment and structural lock-in.",
      };
    case "stable-but-limited":
      return {
        title: "Stable but Limited",
        message:
          "This decision appears relatively contained in risk, but it may not expand your future option space substantially.",
      };
    case "strategic-trap":
      return {
        title: "Strategic Trap",
        message:
          "This decision compresses future flexibility while increasing commitment. Review the structure carefully before proceeding.",
      };
    default:
      return {
        title: "Decision Structure",
        message: `Future Freedom ${ff}, Lock-in Risk ${lock}, Fragility ${fragility}.`,
      };
  }
}

export function scoreIRM09(input: IRM09ScoringInput): IRM09ScoringResult {
  const template = getIRM09TemplateById(input.templateId);

  if (!template) {
    throw new Error(`IRM-09 template not found: ${input.templateId}`);
  }

  const futureFreedom = buildMetric(
    template,
    input.values,
    getFutureFreedomConfig(),
  );

  const lockInRisk = buildMetric(
    template,
    input.values,
    getLockInConfig(),
  );

  const fragility = buildMetric(
    template,
    input.values,
    getFragilityConfig(),
  );

  const strategicQuadrant = getStrategicQuadrant(
    futureFreedom.score,
    lockInRisk.score,
  );

  const summary = getSummary(
    strategicQuadrant,
    futureFreedom.score,
    lockInRisk.score,
    fragility.score,
  );

  return {
    templateId: input.templateId,
    futureFreedom,
    lockInRisk,
    fragility,
    strategicQuadrant,
    summary,
  };
}

