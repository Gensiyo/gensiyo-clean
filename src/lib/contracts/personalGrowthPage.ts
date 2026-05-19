import type {
  PersonalCapabilityVector,
  PersonalGrowthMetrics,
} from "./growth";

export type PersonalGrowthPageContract = {
  header: {
    title: string;
    subtitle: string;
    userDisplayName?: string | null;
  };

  latest: {
    timestamp: string;
    metrics: PersonalGrowthMetrics;
    capabilityVector: PersonalCapabilityVector;
  } | null;

  timeline: Array<{
    timestamp: string;
    metrics: PersonalGrowthMetrics;
  }>;

  recentEvents: Array<{
    type: string;
    summary: string;
    timestamp: string;
    sourceType?: string;
  sourceId?: string;
  sourceHref?: string;
  sourceLabel?: string;
  }>;

  milestones: Array<{
    id: string;
    title: string;
    description: string;
    timestamp: string;
    kind: "capability" | "stability" | "decision" | "replay";
  }>;

  learnings: Array<{
    id: string;
    title: string;
    message: string;
    timestamp: string;
    kind: "bias" | "signal" | "capability" | "pattern";
  }>;
};

