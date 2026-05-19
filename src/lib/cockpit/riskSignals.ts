// src/lib/cockpit/riskSignals.ts

import type {
  CockpitEngineInput,
  RiskSignal,
  SignalSeverity,
} from "./types";

function severityFromValue(value: number): SignalSeverity {
  if (value >= 8) return "high";
  if (value >= 5.5) return "medium";
  return "low";
}

export function getRiskSignals(input: CockpitEngineInput): RiskSignal[] {
  const signals: RiskSignal[] = [];
  const decision = input.decisionCurrent;
  const mirror = input.mirror;

  if (decision) {
    if (decision.lockInRisk >= 7) {
      signals.push({
        id: `risk-lockin-${decision.decisionId}`,
        kind: "risk",
        source: "irm09",
        title: "High lock-in detected",
        message:
          "This decision creates a strong long-term commitment and may reduce future flexibility.",
        severity: severityFromValue(decision.lockInRisk),
        metric: "lockInRisk",
        value: decision.lockInRisk,
      });
    }

    if (decision.fragility >= 7) {
      signals.push({
        id: `risk-fragility-${decision.decisionId}`,
        kind: "risk",
        source: "irm09",
        title: "Fragility is elevated",
        message:
          "This decision appears vulnerable to external shocks or changing conditions.",
        severity: severityFromValue(decision.fragility),
        metric: "fragility",
        value: decision.fragility,
      });
    }

    if (decision.futureFreedom <= 4) {
      signals.push({
        id: `risk-freedom-${decision.decisionId}`,
        kind: "risk",
        source: "irm09",
        title: "Future option space is narrowing",
        message:
          "This decision may compress future possibilities more than expected.",
        severity: "medium",
        metric: "futureFreedom",
        value: decision.futureFreedom,
      });
    }
  }

  if (mirror) {
    if ((mirror.urgencyBias ?? 0) >= 7) {
      signals.push({
        id: "risk-urgency-bias",
        kind: "risk",
        source: "mirror",
        title: "Urgency may be shaping this decision",
        message:
          "A high sense of pressure can make long-term trade-offs harder to see clearly.",
        severity: "medium",
        metric: "urgencyBias",
        value: mirror.urgencyBias,
      });
    }

    if ((mirror.narrativeInfluence ?? 0) >= 7) {
      signals.push({
        id: "risk-narrative-influence",
        kind: "risk",
        source: "mirror",
        title: "Narrative influence is elevated",
        message:
          "This decision may be strongly influenced by external stories, expectations, or social pressure.",
        severity: "medium",
        metric: "narrativeInfluence",
        value: mirror.narrativeInfluence,
      });
    }
  }

  return signals.slice(0, 4);
}

