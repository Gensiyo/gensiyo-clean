export interface AppHubLatestDecision {
  id: string;
  title: string;
  templateSlug: string;
  futureFreedom: number;
  lockInRisk: number;
  fragility: number;
  href: string;
}

export interface AppHubLatestMirror {
  id: string;
  topDrivers: string[];
  summary: string;
  href: string;
}

export interface AppHubLatestSandbox {
  id: string;
  challengeSlug: string;
  cognitiveCapital?: number;
  href: string;
}

export interface AppHubQuickAction {
  id: string;
  title: string;
  message: string;
  href: string;
}

export interface AppHubContinueItem {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
}

export interface AppHubSignalItem {
  id: string;
  kind: "risk" | "growth" | "decision";
  title: string;
  message: string;
  severity?: string;
}

export interface AppHubRecentActivityItem {
  id: string;
  type: "irm" | "mirror" | "sandbox" | "capability";
  title: string;
  subtitle?: string;
  createdAt: string;
  href?: string;
}

export interface AppHubPageContract {
  header: {
    title: string;
    subtitle: string;
    userDisplayName: string;
  };
  latestDecision?: AppHubLatestDecision;
  latestMirror?: AppHubLatestMirror;
  latestSandbox?: AppHubLatestSandbox;
  latestSignals: AppHubSignalItem[];
  recentActivity: AppHubRecentActivityItem[];
  quickActions: AppHubQuickAction[];
  continueItems: AppHubContinueItem[];
}

