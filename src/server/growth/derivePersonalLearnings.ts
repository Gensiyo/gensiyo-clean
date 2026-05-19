import type { PersonalGrowthPageContract } from "@/lib/contracts/personalGrowthPage";

type EventItem = PersonalGrowthPageContract["recentEvents"][number];
type TimelinePoint = PersonalGrowthPageContract["timeline"][number];

export function derivePersonalLearnings({
  events,
  timeline,
}: {
  events: EventItem[];
  timeline: TimelinePoint[];
}): PersonalGrowthPageContract["learnings"] {
  const learnings: PersonalGrowthPageContract["learnings"] = [];

  const latest = timeline[timeline.length - 1];
  const previous = timeline.length > 1 ? timeline[timeline.length - 2] : null;

  if (latest && previous) {
    const stabilityDelta =
      latest.metrics.cognitiveStability - previous.metrics.cognitiveStability;

    if (stabilityDelta >= 4) {
      learnings.push({
        id: `stability-up-${latest.timestamp}`,
        title: "State quality is improving",
        message:
          "Your latest snapshot suggests more stable decision conditions than before.",
        timestamp: latest.timestamp,
        kind: "pattern",
      });
    }

    const capabilityDelta =
      latest.metrics.capabilityScore - previous.metrics.capabilityScore;

    if (capabilityDelta >= 4) {
      learnings.push({
        id: `capability-up-${latest.timestamp}`,
        title: "Capability growth is becoming visible",
        message:
          "Recent work appears to be strengthening your overall decision capability.",
        timestamp: latest.timestamp,
        kind: "capability",
      });
    }
  }

  const replayEvents = events.filter((event) => event.type === "replay_completed");
  if (replayEvents.length >= 2) {
    learnings.push({
      id: `replay-pattern-${replayEvents[0].timestamp}`,
      title: "Replay is becoming a learning habit",
      message:
        "You are not just making decisions — you are beginning to learn from them systematically.",
      timestamp: replayEvents[0].timestamp,
      kind: "pattern",
    });
  }

  const sandboxEvents = events.filter((event) => event.type === "sandbox_completed");
  if (sandboxEvents.length >= 2) {
    learnings.push({
      id: `sandbox-pattern-${sandboxEvents[0].timestamp}`,
      title: "Training is feeding into growth",
      message:
        "Repeated Sandbox activity suggests capability is being built deliberately, not accidentally.",
      timestamp: sandboxEvents[0].timestamp,
      kind: "capability",
    });
  }

  const mirrorEvents = events.filter((event) => event.type === "mirror_completed");
  if (mirrorEvents.length >= 2) {
    learnings.push({
      id: `mirror-pattern-${mirrorEvents[0].timestamp}`,
      title: "Self-observation is becoming consistent",
      message:
        "Repeated Mirror use suggests you are building awareness of decision state, not just decision content.",
      timestamp: mirrorEvents[0].timestamp,
      kind: "signal",
    });
  }

  return learnings.slice(0, 6);
}

