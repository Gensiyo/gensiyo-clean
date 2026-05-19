// src/lib/contracts/sandboxResultPage.ts

import type { FullChallengeScoringResult } from "@/lib/sandbox/types";
import type { SandboxChallengeMeta } from "@/lib/sandbox/challengeTypes";

export interface SandboxResultPageContract {
  header: {
    challengeTitle: string;
    challengeTitleZh: string;
    mode: string;
    difficulty: string;
  };
  stepScores: Array<{
    key: string;
    label: string;
    score: number;
    max: number;
  }>;
  growthSignals: Array<{
    capability: string;
    delta: number;
  }>;
  capabilityCurrent: Record<string, number>;
  cognitiveCapitalScore: number;
  recommendations: Array<{
    title: string;
    reason: string;
    target?: string;
  }>;
}

export function buildSandboxResultPageContract(args: {
  challenge: SandboxChallengeMeta;
  result: FullChallengeScoringResult;
  nextChallenges?: SandboxChallengeMeta[];
}): SandboxResultPageContract {
  const { challenge, result, nextChallenges = [] } = args;

  const deltas = result.updateResult.deltas;
  const growthSignals = Object.entries(deltas)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([capability, delta]) => ({
      capability,
      delta: Number(delta.toFixed(2)),
    }));

  return {
    header: {
      challengeTitle: challenge.title,
      challengeTitleZh: challenge.titleZh,
      mode: challenge.labMode,
      difficulty: challenge.difficulty,
    },
    stepScores: [
      {
        key: "context",
        label: "Context",
        score: result.challengeResult.stepScores.s1Context,
        max: 8,
      },
      {
        key: "problemFraming",
        label: "Problem Framing",
        score: result.challengeResult.stepScores.s2ProblemFraming,
        max: 8,
      },
      {
        key: "systemAnalysis",
        label: "System Analysis",
        score: result.challengeResult.stepScores.s3SystemAnalysis,
        max: 8,
      },
      {
        key: "conceptDesign",
        label: "Concept Design",
        score: result.challengeResult.stepScores.s4ConceptDesign,
        max: 8,
      },
      {
        key: "reflection",
        label: "Reflection",
        score: result.challengeResult.stepScores.s5Reflection,
        max: 8,
      },
    ],
    growthSignals,
    capabilityCurrent: result.updateResult.current,
    cognitiveCapitalScore: result.updateResult.cognitiveCapitalScore,
    recommendations: [
      ...nextChallenges.map((item) => ({
        title: item.title,
        reason: "Recommended next challenge",
        target: `/sandbox/challenges/${item.slug}`,
      })),
      {
        title: "Apply this to a real decision",
        reason: "Transfer your training into a real-world structure analysis.",
        target: "/gen-invest/irm09",
      },
    ],
  };
}

