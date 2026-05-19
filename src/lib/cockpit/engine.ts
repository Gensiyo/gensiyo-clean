// src/lib/cockpit/engine.ts

import type { CockpitEngineInput, CockpitSignalsResult } from "./types";
import { getRiskSignals } from "./riskSignals";
import { getGrowthSignals } from "./growthSignals";
import { getDecisionAlerts } from "./decisionAlerts";
import { getNextActions } from "./nextActions";

export function generateCockpitSignals(
  input: CockpitEngineInput,
): CockpitSignalsResult {
  return {
    riskSignals: getRiskSignals(input),
    growthSignals: getGrowthSignals(input),
    decisionAlerts: getDecisionAlerts(input),
    nextActions: getNextActions(input),
  };
}

