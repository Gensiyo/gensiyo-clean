import type { OrgGrowthPageContract } from "@/lib/contracts/orgGrowthPage";

type TimelinePoint = OrgGrowthPageContract["timeline"][number];
type EventItem = OrgGrowthPageContract["recentEvents"][number];
type StructuralError = OrgGrowthPageContract["structuralErrors"][number];

export function deriveOrgLearnings({
  timeline,
  events,
  structuralErrors,
}: {
  timeline: TimelinePoint[];
  events: EventItem[];
  structuralErrors: StructuralError[];
}): OrgGrowthPageContract["learnings"] {
  const learnings: OrgGrowthPageContract["learnings"] = [];

  const latest = timeline[timeline.length - 1];
  const previous = timeline.length > 1 ? timeline[timeline.length - 2] : null;

  if (latest && previous) {
    const alignmentDelta =
      latest.orgHealth.alignment - previous.orgHealth.alignment;

    if (alignmentDelta >= 4) {
      learnings.push({
        id: `org-alignment-up-${latest.timestamp}`,
        title: "Alignment is improving",
        message:
          "The organization appears to be coordinating judgment more effectively than in earlier snapshots.",
        timestamp: latest.timestamp,
        kind: "alignment",
      });
    }

    const clarityDelta =
      latest.orgHealth.decisionClarity - previous.orgHealth.decisionClarity;

    if (clarityDelta >= 4) {
      learnings.push({
        id: `org-clarity-up-${latest.timestamp}`,
        title: "Disagreement is becoming more legible",
        message:
          "Differences inside the organization appear easier to identify and interpret than before.",
        timestamp: latest.timestamp,
        kind: "pattern",
      });
    }
  }

  const replayEvents = events.filter((event) => event.type === "org_replay_completed");
  if (replayEvents.length >= 2) {
    learnings.push({
      id: `org-replay-pattern-${replayEvents[0].timestamp}`,
      title: "The organization is building learning memory",
      message:
        "Repeated replay events suggest decisions are beginning to feed a real institutional learning loop.",
      timestamp: replayEvents[0].timestamp,
      kind: "capability",
    });
  }

  const topStructuralError = structuralErrors[0];
  if (topStructuralError) {
    learnings.push({
      id: `org-structural-error-${topStructuralError.id}`,
      title: "A recurring structural risk pattern is visible",
      message: `The organization repeatedly shows signs of "${topStructuralError.label}", which may indicate a deeper coordination issue.`,
      timestamp: new Date().toISOString(),
      kind: "risk",
    });
  }

  return learnings.slice(0, 6);
}

