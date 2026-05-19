import type { CapabilityVector } from "@/lib/sandbox/types";
import type { CockpitSignalsResult, IRMDecisionSnapshot } from "@/lib/cockpit/types";

export interface CockpitRecentActivityItem {
  id: string;
  type: "irm" | "mirror" | "sandbox" | "capability";
  title: string;
  subtitle?: string;
  createdAt: string;
  href?: string;
}

export interface CockpitLatestGrowthItem {
  capability: string;
  delta: number;
}

export interface CockpitPageContract {
  header: {
    title: string;
    subtitle: string;
  };
  capability: {
    vector: CapabilityVector;
    cognitiveCapitalScore: number;
  };
  currentDecision?: {
    id?: string;
    title: string;
    futureFreedom: number;
    lockInRisk: number;
    fragility: number;
  };
  latestGrowth?: {
    title: string;
    items: CockpitLatestGrowthItem[];
  };
  latestMirror?: {
    topDrivers: string[];
    summary: string;
    href?: string;
  };
  signals: CockpitSignalsResult;
  decisionHistory: Array<IRMDecisionSnapshot>;
  recentActivity: CockpitRecentActivityItem[];
}

export function buildCockpitPageContract(args: {
  capability: CapabilityVector;
  cognitiveCapitalScore: number;
  signals: CockpitSignalsResult;
  currentDecision?: {
    id?: string;
    title: string;
    futureFreedom: number;
    lockInRisk: number;
    fragility: number;
  };
  latestGrowth?: {
    title: string;
    items: CockpitLatestGrowthItem[];
  };
  latestMirror?: {
    topDrivers: string[];
    summary: string;
    href?: string;
  };
  decisionHistory?: Array<IRMDecisionSnapshot>;
  recentActivity?: CockpitRecentActivityItem[];
}): CockpitPageContract {
  return {
    header: {
      title: "GENSIYO Cockpit",
      subtitle: "Track capability, decisions, and trajectory in one place.",
    },
    capability: {
      vector: args.capability,
      cognitiveCapitalScore: args.cognitiveCapitalScore,
    },
    currentDecision: args.currentDecision,
    latestGrowth: args.latestGrowth,
    latestMirror: args.latestMirror,
    signals: args.signals,
    decisionHistory: args.decisionHistory ?? [],
    recentActivity: args.recentActivity ?? [],
  };
}

