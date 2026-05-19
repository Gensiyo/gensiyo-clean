export type GrowthSourceType =
  | "mirror"
  | "irm"
  | "sandbox"
  | "replay"
  | "org-decision"
  | "org-replay"
  | "org-workshop";

export type PersonalGrowthEventPayload =
  | {
      kind: "mirror_completed";
      sourceType: "mirror";
      sourceId: string;
      summary?: string;
      metrics?: Partial<PersonalGrowthMetrics>;
    }
  | {
      kind: "irm_completed";
      sourceType: "irm";
      sourceId: string;
      summary?: string;
      metrics?: Partial<PersonalGrowthMetrics>;
    }
  | {
      kind: "sandbox_completed";
      sourceType: "sandbox";
      sourceId: string;
      summary?: string;
      capabilityDelta?: Partial<PersonalCapabilityVector>;
    }
  | {
      kind: "replay_completed";
      sourceType: "replay";
      sourceId: string;
      summary?: string;
      learningSignals?: string[];
      capabilityDelta?: Partial<PersonalCapabilityVector>;
    };

export type OrgGrowthEventPayload =
  | {
      kind: "org_decision_created";
      sourceType: "org-decision";
      sourceId: string;
      summary?: string;
    }
  | {
      kind: "org_irm_completed";
      sourceType: "org-decision";
      sourceId: string;
      summary?: string;
      structureMetrics?: Record<string, number>;
    }
  | {
      kind: "org_mirror_completed";
      sourceType: "org-decision";
      sourceId: string;
      summary?: string;
      stateMetrics?: Record<string, number>;
    }
  | {
      kind: "org_workshop_completed";
      sourceType: "org-workshop";
      sourceId: string;
      summary?: string;
      alignmentDelta?: number;
    }
  | {
      kind: "org_replay_completed";
      sourceType: "org-replay";
      sourceId: string;
      summary?: string;
      learningSignals?: string[];
      capabilityDelta?: Partial<OrgCapabilityVector>;
    };

