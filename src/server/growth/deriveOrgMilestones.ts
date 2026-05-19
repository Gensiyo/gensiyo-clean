import type { OrgGrowthPageContract } from "@/lib/contracts/orgGrowthPage";

type TimelinePoint = OrgGrowthPageContract["timeline"][number];
type EventItem = OrgGrowthPageContract["recentEvents"][number];

export function deriveOrgMilestones({
  timeline,
  events,
}: {
  timeline: TimelinePoint[];
  events: EventItem[];
}): OrgGrowthPageContract["milestones"] {
  const milestones: OrgGrowthPageContract["milestones"] = [];

  if (!timeline.length) return milestones;

  const sorted = [...timeline].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  const first = sorted[0];
  const latest = sorted[sorted.length - 1];

  const alignmentDelta = latest.orgHealth.alignment - first.orgHealth.alignment;
  const clarityDelta =
    latest.orgHealth.decisionClarity - first.orgHealth.decisionClarity;
  const capabilityDelta =
    latest.metrics.capabilityScore - first.metrics.capabilityScore;

  if (latest.orgHealth.alignment >= 70) {
    milestones.push({
      id: `alignment-70-${latest.timestamp}`,
      title: "Alignment reached 70+",
      description:
        "The organization is showing a stronger ability to converge without suppressing structure.",
      timestamp: latest.timestamp,
      kind: "alignment",
    });
  }

  if (clarityDelta >= 8) {
    milestones.push({
      id: `clarity-growth-${latest.timestamp}`,
      title: "Decision clarity improved",
      description:
        "The organization appears to be identifying and framing disagreement more clearly than before.",
      timestamp: latest.timestamp,
      kind: "decision",
    });
  }

  if (capabilityDelta >= 8) {
    milestones.push({
      id: `org-capability-growth-${latest.timestamp}`,
      title: "Collective capability improved",
      description:
        "Core decision capability across the organization has moved upward.",
      timestamp: latest.timestamp,
      kind: "capability",
    });
  }

  const replayEvent = events.find((event) => event.type === "org_replay_completed");
  if (replayEvent) {
    milestones.push({
      id: `org-first-replay-${replayEvent.timestamp}`,
      title: "First organizational replay completed",
      description:
        "The organization has started turning past decisions into structured learning.",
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

