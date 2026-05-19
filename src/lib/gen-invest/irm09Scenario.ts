// src/lib/gen-invest/irm09Scenario.ts

import { scoreIRM09 } from "./irm09Scoring";
import type {
  IRM09ScoringInput,
  IRM09ScoringResult,
  IRM09TemplateId,
  IRM09VariableValues,
} from "./irm09Types";

export interface IRM09ScenarioInput {
  id: string;
  title: string;
  titleZh?: string;
  templateId: IRM09TemplateId;
  values: IRM09VariableValues;
}

export interface IRM09ScenarioResult {
  id: string;
  title: string;
  titleZh?: string;
  result: IRM09ScoringResult;
}

export interface IRM09ScenarioDifference {
  futureFreedomDelta: number;
  lockInRiskDelta: number;
  fragilityDelta: number;
}

export interface IRM09ScenarioComparisonSummary {
  title: string;
  message: string;
}

export interface IRM09ScenarioComparisonResult {
  scenarios: IRM09ScenarioResult[];
  pairwiseDifferences: Array<{
    fromScenarioId: string;
    toScenarioId: string;
    difference: IRM09ScenarioDifference;
    summary: IRM09ScenarioComparisonSummary;
  }>;
  bestFutureFreedom?: string;
  lowestLockInRisk?: string;
  lowestFragility?: string;
}

function round(value: number): number {
  return Number(value.toFixed(2));
}

function compareTwoScenarios(
  from: IRM09ScenarioResult,
  to: IRM09ScenarioResult,
) {
  const difference = {
    futureFreedomDelta: round(
      to.result.futureFreedom.score - from.result.futureFreedom.score,
    ),
    lockInRiskDelta: round(
      to.result.lockInRisk.score - from.result.lockInRisk.score,
    ),
    fragilityDelta: round(
      to.result.fragility.score - from.result.fragility.score,
    ),
  };

  let title = "Structural Difference";
  let message = "These scenarios create different future trajectories.";

  if (difference.futureFreedomDelta > 1 && difference.lockInRiskDelta < 0) {
    title = "Higher strategic freedom";
    message =
      `${to.title} preserves more future flexibility while reducing structural lock-in compared with ${from.title}.`;
  } else if (difference.lockInRiskDelta > 1 && difference.futureFreedomDelta < 0) {
    title = "Higher strategic commitment";
    message =
      `${to.title} introduces more long-term commitment and compresses future flexibility compared with ${from.title}.`;
  } else if (difference.fragilityDelta > 1) {
    title = "Higher fragility";
    message =
      `${to.title} appears more vulnerable to external shocks and changing conditions than ${from.title}.`;
  } else if (difference.futureFreedomDelta > 0) {
    title = "More future optionality";
    message =
      `${to.title} expands future option space somewhat more than ${from.title}.`;
  }

  return {
    fromScenarioId: from.id,
    toScenarioId: to.id,
    difference,
    summary: { title, message },
  };
}

export function scoreIRM09Scenarios(
  scenarios: IRM09ScenarioInput[],
): IRM09ScenarioComparisonResult {
  const scored: IRM09ScenarioResult[] = scenarios.map((scenario) => ({
    id: scenario.id,
    title: scenario.title,
    titleZh: scenario.titleZh,
    result: scoreIRM09({
      templateId: scenario.templateId,
      values: scenario.values,
    }),
  }));

  const pairwiseDifferences: IRM09ScenarioComparisonResult["pairwiseDifferences"] = [];

  for (let i = 0; i < scored.length; i++) {
    for (let j = i + 1; j < scored.length; j++) {
      pairwiseDifferences.push(compareTwoScenarios(scored[i], scored[j]));
    }
  }

  const bestFutureFreedom = [...scored].sort(
    (a, b) => b.result.futureFreedom.score - a.result.futureFreedom.score,
  )[0]?.id;

  const lowestLockInRisk = [...scored].sort(
    (a, b) => a.result.lockInRisk.score - b.result.lockInRisk.score,
  )[0]?.id;

  const lowestFragility = [...scored].sort(
    (a, b) => a.result.fragility.score - b.result.fragility.score,
  )[0]?.id;

  return {
    scenarios: scored,
    pairwiseDifferences,
    bestFutureFreedom,
    lowestLockInRisk,
    lowestFragility,
  };
}

