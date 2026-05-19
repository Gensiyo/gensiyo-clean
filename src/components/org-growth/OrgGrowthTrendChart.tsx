"use client";

import { useMemo, useState } from "react";
import { GrowthLineChart } from "@/components/growth/GrowthLineChart";
import { GrowthEventDetailCard } from "@/components/growth/GrowthEventDetailCard";
import type { OrgGrowthPageContract } from "@/lib/contracts/orgGrowthPage";
import { deriveGrowthChartMarkers } from "@/server/growth/deriveGrowthChartMarkers";

type OrgGrowthTrendChartProps = {
  timeline: OrgGrowthPageContract["timeline"];
  events: OrgGrowthPageContract["recentEvents"];
};

export function OrgGrowthTrendChart({
  timeline,
  events,
}: OrgGrowthTrendChartProps) {
  const markers = useMemo(() => deriveGrowthChartMarkers(events), [events]);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(
    markers[0]?.id ?? null,
  );

  const selectedMarker =
    markers.find((marker) => marker.id === selectedMarkerId) ?? null;

  const series = [
    {
      key: "decisionQuality",
      label: "Decision Quality",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.metrics.decisionQuality,
      })),
    },
    {
      key: "collectiveStability",
      label: "Collective Stability",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.metrics.collectiveStability,
      })),
    },
    {
      key: "alignment",
      label: "Alignment",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.orgHealth.alignment,
      })),
    },
    {
      key: "decisionClarity",
      label: "Decision Clarity",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.orgHealth.decisionClarity,
      })),
    },
  ];

  return (
    <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
      <GrowthLineChart
        series={series}
        markers={markers}
        selectedMarkerId={selectedMarkerId}
        onMarkerSelect={(marker) => setSelectedMarkerId(marker.id)}
      />
      <GrowthEventDetailCard marker={selectedMarker} />
    </div>
  );
}

