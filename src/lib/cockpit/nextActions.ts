// src/lib/cockpit/nextActions.ts

import type { CapabilityKey } from "@/lib/sandbox/types";
import type { CockpitEngineInput, NextAction } from "./types";

function getLowestCapability(input: CockpitEngineInput): CapabilityKey {
  const entries = Object.entries(input.capabilityCurrent) as Array<[CapabilityKey, number]>;
  entries.sort((a, b) => a[1] - b[1]);
  return entries[0][0];
}

const CHALLENGE_RECOMMENDATIONS: Record<string, string> = {
  evidenceInterpretation: "evidence-analysis-basics",
  problemDecomposition: "supply-chain-fragility-map",
  strategicForesight: "energy-transition-scenarios",
  counterfactualThinking: "ai-regulation-second-order-effects",
  decisionLogic: "startup-vs-job-tradeoffs",
  structuredThinking: "first-principles-foundation",
  philosophicalReasoning: "what-is-progress",
  collaboration: "collective-governance-simulation",
  execution: "daily-mini-challenge",
};

export function getNextActions(input: CockpitEngineInput): NextAction[] {
  const actions: NextAction[] = [];
  const currentDecision = input.decisionCurrent;
  const weakest = getLowestCapability(input);

  if (currentDecision && currentDecision.lockInRisk >= 7) {
    actions.push({
      id: "action-run-mirror",
      kind: "action",
      actionType: "run_mirror",
      title: "Review decision drivers",
      message:
        "Before committing further, check which internal drivers may be shaping this decision.",
      severity: "medium",
      target: "/mirror",
    });
  }

  actions.push({
    id: "action-train-weakest-capability",
    kind: "action",
    actionType: "start_challenge",
    title: "Train your next capability",
    message: `Your weakest current capability is ${weakest}. A targeted Sandbox challenge can strengthen it.`,
    severity: "low",
    target: `/sandbox/homework/${CHALLENGE_RECOMMENDATIONS[weakest]}`,
  });

  if ((input.decisionHistory ?? []).length >= 3) {
    actions.push({
      id: "action-review-history",
      kind: "action",
      actionType: "review_history",
      title: "Review decision history",
      message:
        "Looking at your recent decision pattern may reveal structural trends in your trajectory.",
      severity: "low",
      target: "/cockpit",
    });
  }

  if (!currentDecision) {
    actions.push({
      id: "action-analyze-decision",
      kind: "action",
      actionType: "analyze_decision",
      title: "Analyze a real decision",
      message:
        "Use IRM-09 to map a current decision into strategic space.",
      severity: "low",
      target: "/gen-invest/irm/irm-09",
    });
  }

  return actions.slice(0, 4);
}

