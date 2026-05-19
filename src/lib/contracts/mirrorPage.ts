// src/lib/contracts/mirrorPage.ts

import type { MirrorDriverKey, MirrorDriverVector } from "@/lib/mirror/driverTypes";
import type { MirrorScoringResult } from "@/lib/mirror/driverTypes";
import type { MirrorDriverSignal } from "@/lib/mirror/driverSignals";

export interface MirrorDriverCard {
  key: MirrorDriverKey;
  label: string;
  labelZh: string;
  score: number;
  description: string;
}

export interface MirrorPageContract {
  header: {
    title: string;
    subtitle: string;
  };
  topDrivers: MirrorDriverKey[];
  driverCards: MirrorDriverCard[];
  signals: MirrorDriverSignal[];
  recommendedActions: Array<{
    id: string;
    title: string;
    message: string;
    target?: string;
  }>;
}

function driverLabel(key: MirrorDriverKey) {
  switch (key) {
    case "urgencyBias":
      return { label: "Urgency Bias", labelZh: "紧迫驱动" };
    case "narrativeInfluence":
      return { label: "Narrative Influence", labelZh: "叙事影响" };
    case "riskSensitivity":
      return { label: "Risk Sensitivity", labelZh: "风险敏感性" };
    case "controlOrientation":
      return { label: "Control Orientation", labelZh: "控制导向" };
    case "identityCommitment":
      return { label: "Identity Commitment", labelZh: "身份绑定" };
    case "externalValidation":
      return { label: "External Validation", labelZh: "外部认可驱动" };
  }
}

export function buildMirrorPageContract(args: {
  scoring: MirrorScoringResult;
  signals: MirrorDriverSignal[];
}): MirrorPageContract {
  const { scoring, signals } = args;

  const driverCards = (Object.entries(scoring.vector) as [MirrorDriverKey, number][])
    .map(([key, score]) => {
      const names = driverLabel(key);
      return {
        key,
        label: names.label,
        labelZh: names.labelZh,
        score,
        description: `Current influence level for ${names.label}.`,
      };
    })
    .sort((a, b) => b.score - a.score);

  return {
    header: {
      title: "Decision Drivers",
      subtitle: "Understand what may be shaping your current decision state.",
    },
    topDrivers: scoring.topDrivers,
    driverCards,
    signals,
    recommendedActions: [
      {
        id: "mirror-review-irm",
        title: "Review a real decision in IRM-09",
        message: "Apply these driver patterns to a current decision structure.",
        target: "/gen-invest/irm09",
      },
      {
        id: "mirror-train-sandbox",
        title: "Train with Sandbox",
        message: "Use targeted challenges to reduce driver distortion and strengthen reasoning.",
        target: "/sandbox",
      },
    ],
  };
}

