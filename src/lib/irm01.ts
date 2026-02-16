// src/lib/irm01.ts
export type Lang = "en" | "de" | "zh";

export type TriState = "yes" | "no" | "unsure";

export type PaceStatus = "stable" | "accelerating" | "high_acceleration";
export type AlignmentStatus = "aligned" | "partial_mismatch" | "significant_mismatch";
export type ReversibilityStatus = "reversible" | "costly_reversible" | "practically_irreversible";
export type PolarizationStatus = "normal" | "warming" | "escalation_risk";
export type GateStatus = "proceedable" | "cooling_recommended" | "safeguards_required";

export type DecisionAuthority = "board_executive" | "management" | "committee" | "unclear";
export type ConsequenceBearer =
  | "decision_makers"
  | "employees"
  | "users_clients"
  | "third_parties"
  | "society_external"
  | "unclear";

export interface IRM01Inputs {
  acceleration_flags: {
    urgent_framing: boolean;
    now_or_never: boolean;
    uncertainty_stigmatized: boolean;
    emotional_language_dominant: boolean;
    pressure_before_info: boolean;
  };

  responsibility_alignment: {
    decision_authority: DecisionAuthority;
    direct_consequence_bearer: ConsequenceBearer;
    long_term_consequence_bearer: ConsequenceBearer;
  };

  exit_reversibility: {
    reversible_within_6_12m: TriState;
    reversal_threatens_livelihood_or_survival: TriState;
    exit_punished_morally_or_politically: TriState;
  };

  polarization_signals: {
    emotional_tone_intensified: boolean;
    language_simplified_binary: boolean;
    responsibility_abstracted: boolean;
    neutrality_stigmatized: boolean;
    speed_over_deliberation: boolean;
  };
}

export interface IRM01Derived {
  pace_status: PaceStatus;
  alignment_status: AlignmentStatus;
  reversibility_status: ReversibilityStatus;
  polarization_status: PolarizationStatus;
  gate_status: GateStatus;
  triggered_rules?: string[]; // 可选：审计/解释用（默认不展示）
}

export interface IRM01Session {
  session_id: string;
  created_at_iso: string;
  locale: Lang;
  version: "IRM-01.v1";
  inputs: IRM01Inputs;
  derived: IRM01Derived;
}

export const emptyInputs = (): IRM01Inputs => ({
  acceleration_flags: {
    urgent_framing: false,
    now_or_never: false,
    uncertainty_stigmatized: false,
    emotional_language_dominant: false,
    pressure_before_info: false,
  },
  responsibility_alignment: {
    decision_authority: "unclear",
    direct_consequence_bearer: "unclear",
    long_term_consequence_bearer: "unclear",
  },
  exit_reversibility: {
    reversible_within_6_12m: "unsure",
    reversal_threatens_livelihood_or_survival: "unsure",
    exit_punished_morally_or_politically: "unsure",
  },
  polarization_signals: {
    emotional_tone_intensified: false,
    language_simplified_binary: false,
    responsibility_abstracted: false,
    neutrality_stigmatized: false,
    speed_over_deliberation: false,
  },
});

const countTrue = (obj: Record<string, boolean>) => Object.values(obj).filter(Boolean).length;

export function derivePaceStatus(flags: IRM01Inputs["acceleration_flags"]): PaceStatus {
  const n = countTrue(flags);
  if (n <= 1) return "stable";
  if (n <= 3) return "accelerating";
  return "high_acceleration";
}

export function derivePolarizationStatus(
  signals: IRM01Inputs["polarization_signals"]
): PolarizationStatus {
  const n = countTrue(signals);
  if (n <= 1) return "normal";
  if (n <= 3) return "warming";
  return "escalation_risk";
}

export function deriveAlignmentStatus(
  a: IRM01Inputs["responsibility_alignment"]
): AlignmentStatus {
  const { decision_authority, direct_consequence_bearer, long_term_consequence_bearer } = a;

  const anyUnclear =
    decision_authority === "unclear" ||
    direct_consequence_bearer === "unclear" ||
    long_term_consequence_bearer === "unclear";

  const aligned =
    decision_authority !== "unclear" &&
    direct_consequence_bearer === "decision_makers" &&
    long_term_consequence_bearer === "decision_makers";

  if (aligned && !anyUnclear) return "aligned";

  const heavyExternal =
    direct_consequence_bearer !== "decision_makers" ||
    long_term_consequence_bearer !== "decision_makers";

  if (heavyExternal && !anyUnclear) return "significant_mismatch";

  return "partial_mismatch";
}

export function deriveReversibilityStatus(
  r: IRM01Inputs["exit_reversibility"]
): ReversibilityStatus {
  const q1 = r.reversible_within_6_12m;
  const q2 = r.reversal_threatens_livelihood_or_survival;
  const q3 = r.exit_punished_morally_or_politically;

  if (q1 !== "yes") return "practically_irreversible";
  if (q2 === "yes" || q3 === "yes") return "practically_irreversible";

  const anyUnsure = q2 === "unsure" || q3 === "unsure";
  if (anyUnsure) return "costly_reversible";

  return "reversible";
}

export function deriveGateStatus(d: {
  pace_status: PaceStatus;
  alignment_status: AlignmentStatus;
  reversibility_status: ReversibilityStatus;
  polarization_status: PolarizationStatus;
}): GateStatus {
  const { pace_status, alignment_status, reversibility_status, polarization_status } = d;

  const safeguards =
    pace_status === "high_acceleration" ||
    polarization_status === "escalation_risk" ||
    reversibility_status === "practically_irreversible" ||
    (alignment_status === "significant_mismatch" &&
      (pace_status !== "stable" || polarization_status !== "normal"));

  if (safeguards) return "safeguards_required";

  const cooling =
    pace_status === "accelerating" ||
    polarization_status === "warming" ||
    reversibility_status === "costly_reversible" ||
    alignment_status === "partial_mismatch";

  if (cooling) return "cooling_recommended";
  return "proceedable";
}

export function deriveAll(inputs: IRM01Inputs): IRM01Derived {
  const pace_status = derivePaceStatus(inputs.acceleration_flags);
  const polarization_status = derivePolarizationStatus(inputs.polarization_signals);
  const alignment_status = deriveAlignmentStatus(inputs.responsibility_alignment);
  const reversibility_status = deriveReversibilityStatus(inputs.exit_reversibility);
  const gate_status = deriveGateStatus({
    pace_status,
    alignment_status,
    reversibility_status,
    polarization_status,
  });

  return {
    pace_status,
    polarization_status,
    alignment_status,
    reversibility_status,
    gate_status,
  };
}

