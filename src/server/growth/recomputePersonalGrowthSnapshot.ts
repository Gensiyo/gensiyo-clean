import type {
  PersonalCapabilityVector,
  PersonalGrowthMetrics,
  PersonalGrowthEventPayload,
} from "@/lib/contracts/growth";

type PersonalGrowthEventRecord = {
  timestamp: Date;
  payloadJson: PersonalGrowthEventPayload;
};

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function emptyCapabilityVector(): PersonalCapabilityVector {
  return {
    philosophicalReasoning: 0,
    structuredThinking: 0,
    decisionLogic: 0,
    evidenceInterpretation: 0,
    problemDecomposition: 0,
    strategicForesight: 0,
    counterfactualThinking: 0,
    collaboration: 0,
    execution: 0,
  };
}

export function recomputePersonalGrowthSnapshotFromEvents(
  events: PersonalGrowthEventRecord[],
) {
  let metrics: PersonalGrowthMetrics = {
    decisionQuality: 50,
    cognitiveStability: 50,
    capabilityScore: 50,
    antiFragility: 50,
  };

  const capability = emptyCapabilityVector();

  for (const event of events) {
    const payload = event.payloadJson;

    if (payload.kind === "mirror_completed" && payload.metrics) {
      metrics.cognitiveStability = clamp(
        Math.round(
          (metrics.cognitiveStability + (payload.metrics.cognitiveStability ?? metrics.cognitiveStability)) / 2
        ),
      );
    }

    if (payload.kind === "irm_completed" && payload.metrics) {
      metrics.decisionQuality = clamp(
        Math.round(
          (metrics.decisionQuality + (payload.metrics.decisionQuality ?? metrics.decisionQuality)) / 2
        ),
      );
      metrics.antiFragility = clamp(
        Math.round(
          (metrics.antiFragility + (payload.metrics.antiFragility ?? metrics.antiFragility)) / 2
        ),
      );
    }

    if (payload.kind === "sandbox_completed" && payload.capabilityDelta) {
      for (const [key, delta] of Object.entries(payload.capabilityDelta)) {
        const typedKey = key as keyof PersonalCapabilityVector;
        capability[typedKey] = clamp(capability[typedKey] + (delta ?? 0), 0, 100);
      }
    }

    if (payload.kind === "replay_completed" && payload.capabilityDelta) {
      for (const [key, delta] of Object.entries(payload.capabilityDelta)) {
        const typedKey = key as keyof PersonalCapabilityVector;
        capability[typedKey] = clamp(capability[typedKey] + (delta ?? 0), 0, 100);
      }

      metrics.decisionQuality = clamp(metrics.decisionQuality + 2, 0, 100);
      metrics.antiFragility = clamp(metrics.antiFragility + 3, 0, 100);
    }
  }

  metrics.capabilityScore = Math.round(
    Object.values(capability).reduce((sum, value) => sum + value, 0) /
      Object.keys(capability).length,
  );

  return {
    metrics,
    capabilityVector: capability,
  };
}

