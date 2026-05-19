// src/lib/sandbox/challengeMaps.ts

import { SANDBOX_CHALLENGES } from "./challengeCatalog";
import type {
  SandboxChallengeMeta,
  SandboxLabMode,
  SandboxStage,
} from "./challengeTypes";
import type { CapabilityKey, ChallengeDifficulty } from "./types";

export function getChallengeBySlug(slug: string): SandboxChallengeMeta | undefined {
  return SANDBOX_CHALLENGES.find((item) => item.slug === slug);
}

export function getChallengesByMode(mode: SandboxLabMode): SandboxChallengeMeta[] {
  return SANDBOX_CHALLENGES.filter((item) => item.labMode === mode);
}

export function getChallengesByStage(stage: SandboxStage): SandboxChallengeMeta[] {
  return SANDBOX_CHALLENGES.filter((item) => item.stage === stage);
}

export function getChallengesByDifficulty(
  difficulty: ChallengeDifficulty,
): SandboxChallengeMeta[] {
  return SANDBOX_CHALLENGES.filter((item) => item.difficulty === difficulty);
}

export function getFeaturedChallenges(): SandboxChallengeMeta[] {
  return SANDBOX_CHALLENGES.filter((item) => item.isFeatured);
}

export function getChallengesByCapability(
  capability: CapabilityKey,
): SandboxChallengeMeta[] {
  return SANDBOX_CHALLENGES.filter(
    (item) =>
      item.capabilityProfile.primary.includes(capability) ||
      item.capabilityProfile.secondary.includes(capability),
  );
}

