// src/components/mirror/irm01/types.ts
export type TriState = "yes" | "no" | "unsure";
export type PaceStatus = "stable" | "accelerating" | "high_acceleration";
export type AlignmentStatus = "aligned" | "partial_mismatch" | "significant_mismatch";
export type ReversibilityStatus = "reversible" | "costly_reversible" | "practically_irreversible";
export type PolarizationStatus = "normal" | "warming" | "escalation_risk";
export type GateStatus = "proceedable" | "cooling_recommended" | "safeguards_required";

export interface IRM01Inputs {
  acceleration_flags: Record<string, boolean>;
  responsibility_alignment: Record<string, string>;
  exit_reversibility: Record<string, TriState>;
  polarization_signals: Record<string, boolean>;
}

export interface IRM01Derived {
  pace_status: PaceStatus;
  alignment_status: AlignmentStatus;
  reversibility_status: ReversibilityStatus;
  polarization_status: PolarizationStatus;
  gate_status: GateStatus;
  triggered_rules?: string[];
}

export interface IRM01Session {
  session_id: string;
  created_at_iso: string;
  locale: "en" | "de" | "zh";
  version: "IRM-01.v1";
  inputs: IRM01Inputs;
  derived: IRM01Derived;
}

