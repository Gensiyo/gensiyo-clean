// src/lib/sandbox/recommendations.ts

import type { CapabilityKey, CapabilityVector } from "./types";

export function getLowestCapabilities(
  vector: CapabilityVector,
  count = 2,
): CapabilityKey[] {
  return (Object.entries(vector) as [CapabilityKey, number][])
    .sort((a, b) => a[1] - b[1])
    .slice(0, count)
    .map(([key]) => key);
}

export function getTopGrowthSignals(
  deltas: CapabilityVector,
  count = 3,
): Array<{ key: CapabilityKey; delta: number }> {
  return (Object.entries(deltas) as [CapabilityKey, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([key, delta]) => ({ key, delta }));
}

export function getDevelopingAreas(
  vector: CapabilityVector,
  threshold = 5,
): Array<{ key: CapabilityKey; score: number }> {
  return (Object.entries(vector) as [CapabilityKey, number][])
    .filter(([, value]) => value < threshold)
    .sort((a, b) => a[1] - b[1])
    .map(([key, score]) => ({ key, score }));
}

