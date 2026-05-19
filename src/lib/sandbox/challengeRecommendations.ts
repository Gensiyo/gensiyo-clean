// src/lib/sandbox/challengeRecommendations.ts

import type { CapabilityKey, CapabilityVector } from "./types";
import type { SandboxChallengeMeta } from "./challengeTypes";
import { SANDBOX_CHALLENGES } from "./challengeCatalog";
import { getChallengeBySlug, getChallengesByCapability } from "./challengeMaps";

export interface ChallengeRecommendation {
  reason: string;
  challenge: SandboxChallengeMeta;
}

export function getWeakestCapabilities(
  vector: CapabilityVector,
  count = 2,
): CapabilityKey[] {
  return (Object.entries(vector) as [CapabilityKey, number][])
    .sort((a, b) => a[1] - b[1])
    .slice(0, count)
    .map(([key]) => key);
}

export function recommendChallengesForVector(
  vector: CapabilityVector,
  count = 3,
): ChallengeRecommendation[] {
  const weakest = getWeakestCapabilities(vector, 2);

  const pool = new Map<string, ChallengeRecommendation>();

  weakest.forEach((capability) => {
    const matches = getChallengesByCapability(capability);
    matches.slice(0, 5).forEach((challenge) => {
      if (!pool.has(challenge.id)) {
        pool.set(challenge.id, {
          reason: `Recommended to strengthen ${capability}`,
          challenge,
        });
      }
    });
  });

  return Array.from(pool.values()).slice(0, count);
}

export function recommendNextFromChallenge(
  challengeSlug: string,
): SandboxChallengeMeta[] {
  const current = getChallengeBySlug(challengeSlug);
  if (!current?.recommendedAfter?.length) return [];

  return current.recommendedAfter
    .map((slugOrId) =>
      SANDBOX_CHALLENGES.find(
        (item) => item.slug === slugOrId || item.id === slugOrId,
      ),
    )
    .filter(Boolean) as SandboxChallengeMeta[];
}

