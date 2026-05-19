import type {
  OrgCapabilityVector,
  OrgGrowthMetrics,
  OrgHealth,
} from "./growth";

export type OrgGrowthPageContract = {
  header: {
    title: string;
    subtitle: string;
    organizationName: string;
  };

  latest: {
    timestamp: string;
    metrics: OrgGrowthMetrics;
    capabilityVector: OrgCapabilityVector;
    orgHealth: OrgHealth;
  } | null;

  timeline: Array<{
    timestamp: string;
    metrics: OrgGrowthMetrics;
    orgHealth: OrgHealth;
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

  structuralErrors: Array<{
    id: string;
    label: string;
    count: number;
    severity: "low" | "medium" | "high";
  }>;

  milestones: Array<{
    id: string;
    title: string;
    description: string;
    timestamp: string;
    kind: "alignment" | "decision" | "capability" | "replay";
  }>;

  learnings: Array<{
    id: string;
    title: string;
    message: string;
    timestamp: string;
    kind: "risk" | "alignment" | "capability" | "pattern";
  }>;
};

