// src/lib/cockpit/types.ts

import type { CapabilityKey, CapabilityVector } from "@/lib/sandbox/types";

export type SignalSeverity = "low" | "medium" | "high";
export type SignalKind = "risk" | "growth" | "decision" | "action";

export interface BaseSignal {
  id: string;
  kind: SignalKind;
  title: string;
  message: string;
  severity: SignalSeverity;
}

export interface RiskSignal extends BaseSignal {
  kind: "risk";
  source: "irm09" | "mirror" | "trajectory";
  metric?: string;
  value?: number;
}

export interface GrowthSignal extends BaseSignal {
  kind: "growth";
  capability?: CapabilityKey;
  delta?: number;
}

export interface DecisionAlert extends BaseSignal {
  kind: "decision";
  source: "irm09" | "history";
  decisionId?: string;
}

export interface NextAction extends BaseSignal {
  kind: "action";
  actionType:
    | "analyze_decision"
    | "run_mirror"
    | "start_challenge"
    | "review_history";
  target?: string;
}

export interface IRMDecisionSnapshot {
  decisionId: string;
  title: string;
  futureFreedom: number; // 0-10
  lockInRisk: number;    // 0-10
  fragility: number;     // 0-10
  createdAt: string;
}

export interface MirrorDriverSnapshot {
  urgencyBias?: number;          // 0-10
  narrativeInfluence?: number;   // 0-10
  riskSensitivity?: number;      // 0-10
  controlOrientation?: number;   // 0-10
}

export interface CockpitEngineInput {
  capabilityCurrent: CapabilityVector;
  capabilityPrevious?: CapabilityVector;
  decisionCurrent?: IRMDecisionSnapshot;
  decisionHistory?: IRMDecisionSnapshot[];
  mirror?: MirrorDriverSnapshot;
}

export interface CockpitSignalsResult {
  riskSignals: RiskSignal[];
  growthSignals: GrowthSignal[];
  decisionAlerts: DecisionAlert[];
  nextActions: NextAction[];
}

