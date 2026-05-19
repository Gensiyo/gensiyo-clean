// src/lib/cockpit/growthSignals.ts

import type {
  CapabilityKey,
  CapabilityVector,
} from "@/lib/sandbox/types";
import type { CockpitEngineInput, GrowthSignal } from "./types";

function getDeltas(
  current: CapabilityVector,
  previous?: CapabilityVector,
): Array<{ key: CapabilityKey; delta: number }> {
  if (!previous) return [];

  return (Object.keys(current) as CapabilityKey[])
    .map((key) => ({
      key,
      delta: current[key] - previous[key],
    }))
    .sort((a, b) => b.delta - a.delta);
}

export function getGrowthSignals(input: CockpitEngineInput): GrowthSignal[] {
  const deltas = getDeltas(input.capabilityCurrent, input.capabilityPrevious);

  return deltas
    .filter((item) => item.delta > 0.15)
    .slice(0, 3)
    .map((item) => ({
      id: `growth-${item.key}`,
      kind: "growth",
      title: `${item.key} improved`,
      message: `You showed measurable growth in ${item.key} recently.`,
      severity: item.delta > 0.4 ? "high" : "medium",
      capability: item.key,
      delta: item.delta,
    }));
}

