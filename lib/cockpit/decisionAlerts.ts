// src/lib/cockpit/decisionAlerts.ts

import type { CockpitEngineInput, DecisionAlert } from "./types";

export function getDecisionAlerts(input: CockpitEngineInput): DecisionAlert[] {
  const alerts: DecisionAlert[] = [];
  const current = input.decisionCurrent;
  const history = input.decisionHistory ?? [];

  if (current && current.lockInRisk >= 7 && current.futureFreedom <= 5) {
    alerts.push({
      id: `decision-review-${current.decisionId}`,
      kind: "decision",
      source: "irm09",
      decisionId: current.decisionId,
      title: "This decision deserves a second look",
      message:
        "High lock-in combined with limited future freedom suggests this is a structurally important choice.",
      severity: "high",
    });
  }

  if (history.length >= 3) {
    const recent = history.slice(-3);
    const avgFreedom =
      recent.reduce((sum, item) => sum + item.futureFreedom, 0) / recent.length;

    if (avgFreedom < 5) {
      alerts.push({
        id: "decision-pattern-low-freedom",
        kind: "decision",
        source: "history",
        title: "Recent decisions trend toward lower flexibility",
        message:
          "Your recent decision pattern appears to reduce future option space.",
        severity: "medium",
      });
    }
  }

  return alerts.slice(0, 3);
}

