import type {
  OrgCapabilityVector,
  OrgGrowthEventPayload,
  OrgGrowthMetrics,
  OrgHealth,
} from "@/lib/contracts/growth";

type OrgGrowthEventRecord = {
  timestamp: Date;
  payloadJson: OrgGrowthEventPayload;
};

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function emptyOrgCapabilityVector(): OrgCapabilityVector {
  return {
    decisionLogic: 0,
    problemDecomposition: 0,
    forecasting: 0,
    counterfactualThinking: 0,
    collaboration: 0,
    execution: 0,
  };
}

export function recomputeOrgGrowthSnapshotFromEvents(
  events: OrgGrowthEventRecord[],
) {
  let metrics: OrgGrowthMetrics = {
    decisionQuality: 50,
    collectiveStability: 50,
    capabilityScore: 50,
    antiFragility: 50,
  };

  let orgHealth: OrgHealth = {
    alignment: 50,
    decisionClarity: 50,
    distortionRisk: 50,
    responsibilityIntegrity: 50,
  };

  const capability = emptyOrgCapabilityVector();

  for (const event of events) {
    const payload = event.payloadJson;

    if (payload.kind === "org_irm_completed") {
      metrics.decisionQuality = clamp(metrics.decisionQuality + 2);
    }

    if (payload.kind === "org_mirror_completed") {
      metrics.collectiveStability = clamp(metrics.collectiveStability + 2);
      orgHealth.decisionClarity = clamp(orgHealth.decisionClarity + 2);
    }

    if (payload.kind === "org_workshop_completed") {
      orgHealth.alignment = clamp(
        orgHealth.alignment + (payload.alignmentDelta ?? 3),
      );
    }

    if (payload.kind === "org_replay_completed" && payload.capabilityDelta) {
      for (const [key, delta] of Object.entries(payload.capabilityDelta)) {
        const typedKey = key as keyof OrgCapabilityVector;
        capability[typedKey] = clamp(capability[typedKey] + (delta ?? 0), 0, 100);
      }

      metrics.antiFragility = clamp(metrics.antiFragility + 4);
      orgHealth.decisionClarity = clamp(orgHealth.decisionClarity + 3);
    }
  }

  metrics.capabilityScore = Math.round(
    Object.values(capability).reduce((sum, value) => sum + value, 0) /
      Object.keys(capability).length,
  );

  return {
    metrics,
    capabilityVector: capability,
    orgHealth,
  };
}

