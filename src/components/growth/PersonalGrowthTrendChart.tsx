"use client";

import { useMemo, useState } from "react";
import { GrowthLineChart } from "./GrowthLineChart";
import { GrowthEventDetailCard } from "./GrowthEventDetailCard";
import type { PersonalGrowthPageContract } from "@/lib/contracts/personalGrowthPage";
import { deriveGrowthChartMarkers } from "@/server/growth/deriveGrowthChartMarkers";

type PersonalGrowthTrendChartProps = {
  timeline: PersonalGrowthPageContract["timeline"];
  events: PersonalGrowthPageContract["recentEvents"];
};

export function PersonalGrowthTrendChart({
  timeline,
  events,
}: PersonalGrowthTrendChartProps) {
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
      key: "cognitiveStability",
      label: "Cognitive Stability",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.metrics.cognitiveStability,
      })),
    },
    {
      key: "capabilityScore",
      label: "Capability Score",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.metrics.capabilityScore,
      })),
    },
    {
      key: "antiFragility",
      label: "Anti-Fragility",
      points: timeline.map((point) => ({
        timestamp: point.timestamp,
        value: point.metrics.antiFragility,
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

