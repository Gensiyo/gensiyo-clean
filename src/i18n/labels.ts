import type { AppDictionary } from "./types";

export function getMetricLabels(dictionary: AppDictionary) {
  return {
    freedom: dictionary.common.freedom,
    lockIn: dictionary.common.lockIn,
    fragility: dictionary.common.fragility,
    cognitiveCapital: dictionary.common.cognitiveCapital,
    capability: dictionary.common.capability,
    risk: dictionary.common.risk,
    growth: dictionary.common.growth,
    decision: dictionary.common.decision,
  };
}

