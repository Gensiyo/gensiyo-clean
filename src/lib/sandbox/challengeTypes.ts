// src/lib/sandbox/challengeTypes.ts

import type { CapabilityKey, ChallengeDifficulty } from "./types";

export type SandboxLabMode =
  | "cognitiveGym"
  | "strategyLab"
  | "futureLab";

export type SandboxStage =
  | "explorer"
  | "analyst"
  | "strategist"
  | "systemArchitect";

export interface ChallengeCapabilityProfile {
  primary: CapabilityKey[];
  secondary: CapabilityKey[];
}

export interface SandboxChallengeMeta {
  id: string;
  slug: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  labMode: SandboxLabMode;
  difficulty: ChallengeDifficulty;
  stage: SandboxStage;
  estimatedMinutes: number;
  tags: string[];
  capabilityProfile: ChallengeCapabilityProfile;
  recommendedAfter?: string[];
  relatedIRMTemplates?: string[];
  isFeatured?: boolean;
}

