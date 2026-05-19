import type { GrowthChartMarker } from "@/lib/contracts/growthCharts";
import Link from "next/link";

type GrowthEventDetailCardProps = {
  marker?: (GrowthChartMarker & {
    sourceHref?: string | null;
    sourceLabel?: string | null;
  }) | null;
};

function kindLabel(kind: GrowthChartMarker["kind"]) {
  switch (kind) {
    case "mirror":
      return "Reflection Event";
    case "irm":
      return "Decision Structure Event";
    case "sandbox":
      return "Training Event";
    case "replay":
      return "Replay Event";
    case "workshop":
      return "Workshop Event";
    case "decision":
    default:
      return "Decision Event";
  }
}

export function GrowthEventDetailCard({
  marker,
}: GrowthEventDetailCardProps) {
  if (!marker) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        Select a marker on the chart to inspect the event behind a growth change.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-white/45">{kindLabel(marker.kind)}</div>
        <div className="text-xs text-white/35">
          {new Date(marker.timestamp).toLocaleString()}
        </div>
      </div>

      <div className="mt-3 text-lg font-medium text-white">{marker.label}</div>

      {marker.summary ? (
        <div className="mt-3 text-sm leading-6 text-white/70">{marker.summary}</div>
      ) : null}

      {marker.detail ? (
        <div className="mt-4 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4 text-sm leading-6 text-cyan-50/90">
          {marker.detail}
        </div>
      ) : null}

      {marker.sourceHref && marker.sourceLabel ? (
        <div className="mt-4">
          <Link
            href={marker.sourceHref}
            className="inline-flex rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
          >
            {marker.sourceLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}

