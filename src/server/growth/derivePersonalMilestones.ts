import type { PersonalGrowthPageContract } from "@/lib/contracts/personalGrowthPage";

type TimelinePoint = PersonalGrowthPageContract["timeline"][number];
type EventItem = PersonalGrowthPageContract["recentEvents"][number];

export function derivePersonalMilestones({
  timeline,
  events,
}: {
  timeline: TimelinePoint[];
  events: EventItem[];
}): PersonalGrowthPageContract["milestones"] {
  const milestones: PersonalGrowthPageContract["milestones"] = [];

  if (!timeline.length) return milestones;

  const sorted = [...timeline].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  const first = sorted[0];
  const latest = sorted[sorted.length - 1];

  const dqDelta = latest.metrics.decisionQuality - first.metrics.decisionQuality;
  const stabilityDelta =
    latest.metrics.cognitiveStability - first.metrics.cognitiveStability;
  const capabilityDelta =
    latest.metrics.capabilityScore - first.metrics.capabilityScore;
  const antiFragilityDelta =
    latest.metrics.antiFragility - first.metrics.antiFragility;

  if (latest.metrics.capabilityScore >= 60) {
    milestones.push({
      id: `capability-60-${latest.timestamp}`,
      title: "Capability score reached 60+",
      description:
        "Your overall capability has moved into a more stable growth zone.",
      timestamp: latest.timestamp,
      kind: "capability",
    });
  }

  if (stabilityDelta >= 8) {
    milestones.push({
      id: `stability-growth-${latest.timestamp}`,
      title: "Cognitive stability improved",
      description:
        "Your decision state appears more stable than in earlier snapshots.",
      timestamp: latest.timestamp,
      kind: "stability",
    });
  }

  if (dqDelta >= 8) {
    milestones.push({
      id: `decision-growth-${latest.timestamp}`,
      title: "Decision quality trend improved",
      description:
        "Your recent decisions show a stronger structural pattern than before.",
      timestamp: latest.timestamp,
      kind: "decision",
    });
  }

  if (antiFragilityDelta >= 8) {
    milestones.push({
      id: `antifragility-growth-${latest.timestamp}`,
      title: "Anti-fragility increased",
      description:
        "You appear to be preserving reversibility and option quality more consistently.",
      timestamp: latest.timestamp,
      kind: "decision",
    });
  }

  const replayEvent = events.find((event) => event.type === "replay_completed");
  if (replayEvent) {
    milestones.push({
      id: `first-replay-${replayEvent.timestamp}`,
      title: "First replay completed",
      description:
        "You have started converting past decisions into explicit learning.",
      timestamp: replayEvent.timestamp,
      kind: "replay",
    });
  }

  return milestones
    .sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    )
    .slice(0, 6);
}

