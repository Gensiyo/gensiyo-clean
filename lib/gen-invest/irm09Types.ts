// src/lib/gen-invest/irm09Types.ts

export type IRM09TemplateId =
  | "career-decision"
  | "startup-decision"
  | "house-purchase"
  | "technology-investment"
  | "geographic-relocation"
  | "education-decision"
  | "strategic-investment"
  | "organization-strategy"
  | "policy-decision";

export type IRM09DecisionScope =
  | "personal"
  | "business"
  | "investment"
  | "organization"
  | "policy";

export type IRM09VariableKey =
  | "timeHorizon"
  | "reversibility"
  | "dependency"
  | "resourceCommitment"
  | "skillTransferability"
  | "environmentalUncertainty"
  | "geographicLockIn"
  | "identityCommitment"
  | "liquidityRisk"
  | "regulatoryExposure";

export interface IRM09VariableConfig {
  key: IRM09VariableKey;
  label: string;
  labelZh: string;
  description: string;
  descriptionZh: string;
  min: number;
  max: number;
  defaultValue: number;
  weightHint?: "low" | "medium" | "high";
}

export interface IRM09RiskFocus {
  futureFreedomDrivers: string[];
  lockInDrivers: string[];
  fragilityDrivers: string[];
}

export interface IRM09TemplateMeta {
  id: IRM09TemplateId;
  slug: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  scope: IRM09DecisionScope;
  decisionExamples: string[];
  decisionExamplesZh: string[];
  primaryVariables: IRM09VariableConfig[];
  secondaryVariables?: IRM09VariableConfig[];
  riskFocus: IRM09RiskFocus;
  recommendedSandboxChallenges?: string[];
  recommendedMirrorDrivers?: string[];
  isFeatured?: boolean;
}

export type IRM09VariableValues = Partial<Record<IRM09VariableKey, number>>;

export interface IRM09ScoringInput {
  templateId: IRM09TemplateId;
  values: IRM09VariableValues;
}

export interface IRM09MetricBreakdownItem {
  key: IRM09VariableKey;
  label: string;
  value: number;
  weight: number;
  contribution: number;
}

export interface IRM09MetricResult {
  score: number; // 0-10
  breakdown: IRM09MetricBreakdownItem[];
}

export interface IRM09ScoringResult {
  templateId: IRM09TemplateId;
  futureFreedom: IRM09MetricResult;
  lockInRisk: IRM09MetricResult;
  fragility: IRM09MetricResult;
  strategicQuadrant:
    | "strategic-freedom"
    | "conditional-strategy"
    | "stable-but-limited"
    | "strategic-trap";
  summary: {
    title: string;
    message: string;
  };
}

