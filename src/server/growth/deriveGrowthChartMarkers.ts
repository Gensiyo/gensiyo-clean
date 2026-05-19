import type { GrowthChartMarker } from "@/lib/contracts/growthCharts";

type EventItem = {
  type: string;
  summary: string;
  timestamp: string;
  sourceHref?: string | null;
  sourceLabel?: string | null;
};

function toMarkerKind(
  type: string,
): GrowthChartMarker["kind"] {
  if (type.includes("mirror")) return "mirror";
  if (type.includes("sandbox")) return "sandbox";
  if (type.includes("replay")) return "replay";
  if (type.includes("workshop")) return "workshop";
  if (type.includes("irm")) return "irm";
  return "decision";
}

function toShortLabel(type: string) {
  if (type.includes("mirror")) return "Mirror";
  if (type.includes("sandbox")) return "Sandbox";
  if (type.includes("replay")) return "Replay";
  if (type.includes("workshop")) return "Workshop";
  if (type.includes("irm")) return "IRM";
  return "Decision";
}

function toDetail(type: string, summary: string) {
  if (type.includes("replay")) {
    return `A replay event was completed. ${summary}`;
  }
  if (type.includes("sandbox")) {
    return `A training activity contributed to capability growth. ${summary}`;
  }
  if (type.includes("mirror")) {
    return `A reflection event updated decision-state visibility. ${summary}`;
  }
  if (type.includes("workshop")) {
    return `A collaborative workshop may have improved alignment or clarity. ${summary}`;
  }
  if (type.includes("irm")) {
    return `A decision-structure analysis was completed. ${summary}`;
  }
  return summary;
}

export function deriveGrowthChartMarkers(
  events: EventItem[],
) {
  return events
    .slice(0, 8)
    .map((event, index) => ({
      id: `${event.type}-${index}-${event.timestamp}`,
      timestamp: event.timestamp,
      label: toShortLabel(event.type),
      kind: toMarkerKind(event.type),
      summary: event.summary,
      detail: toDetail(event.type, event.summary),
      sourceHref: event.sourceHref ?? null,
      sourceLabel: event.sourceLabel ?? null,
    }))
    .sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
}

