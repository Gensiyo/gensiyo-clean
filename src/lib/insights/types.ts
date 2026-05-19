// src/lib/insights/types.ts

import type { IRM09ScoringResult } from "@/lib/gen-invest/irm09Types";
import type { MirrorDriverKey, MirrorDriverVector } from "@/lib/mirror/driverTypes";
import type { CapabilityKey, CapabilityVector } from "@/lib/sandbox/types";

export interface StructuralInsight {
  title: string;
  message: string;
  emphasis:
    | "future-freedom"
    | "lock-in"
    | "fragility"
    | "balanced";
}

export interface DriverInsight {
  topDrivers: MirrorDriverKey[];
  title: string;
  message: string;
}

export interface CombinedTensionInsight {
  title: string;
  message: string;
  pattern:
    | "urgency-vs-lockin"
    | "narrative-vs-structure"
    | "risk-vs-optionality"
    | "identity-vs-flexibility"
    | "control-vs-adaptability"
    | "none";
}

export interface RecommendedAction {
  id: string;
  title: string;
  message: string;
  actionType:
    | "review-mirror"
    | "run-sandbox"
    | "compare-scenarios"
    | "slow-down"
    | "review-history"
    | "clarify-assumptions";
  target?: string;
}

export interface CombinedInsightInput {
  irm: IRM09ScoringResult;
  mirror: {
    vector: MirrorDriverVector;
    topDrivers: MirrorDriverKey[];
  };
  capability?: CapabilityVector;
}

export interface CombinedInsightResult {
  structuralInsight: StructuralInsight;
  driverInsight: DriverInsight;
  combinedTension: CombinedTensionInsight;
  riskMessage: string;
  recommendedActions: RecommendedAction[];
}

