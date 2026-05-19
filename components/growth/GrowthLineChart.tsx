"use client";

import { useMemo, useState } from "react";
import type { GrowthChartMarker } from "@/lib/contracts/growthCharts";

type GrowthLineChartPoint = {
  timestamp: string;
  value: number;
};

type GrowthLineChartSeries = {
  key: string;
  label: string;
  points: GrowthLineChartPoint[];
};

type GrowthLineChartProps = {
  series: GrowthLineChartSeries[];
  markers?: GrowthChartMarker[];
  height?: number;
  selectedMarkerId?: string | null;
  onMarkerSelect?: (marker: GrowthChartMarker) => void;
};

function buildPath(
  points: Array<{ x: number; y: number }>,
) {
  if (!points.length) return "";
  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
    )
    .join(" ");
}

function markerToneClass(kind: GrowthChartMarker["kind"]) {
  switch (kind) {
    case "mirror":
      return {
        dot: "fill-white",
        line: "stroke-white/20",
        badge: "border-white/15 bg-white/10 text-white/75",
      };
    case "irm":
      return {
        dot: "fill-amber-300",
        line: "stroke-amber-300/20",
        badge: "border-amber-300/15 bg-amber-300/10 text-amber-100",
      };
    case "sandbox":
      return {
        dot: "fill-emerald-300",
        line: "stroke-emerald-300/20",
        badge: "border-emerald-300/15 bg-emerald-300/10 text-emerald-100",
      };
    case "replay":
      return {
        dot: "fill-cyan-300",
        line: "stroke-cyan-300/20",
        badge: "border-cyan-300/15 bg-cyan-300/10 text-cyan-100",
      };
    case "workshop":
      return {
        dot: "fill-fuchsia-300",
        line: "stroke-fuchsia-300/20",
        badge: "border-fuchsia-300/15 bg-fuchsia-300/10 text-fuchsia-100",
      };
    case "decision":
    default:
      return {
        dot: "fill-white",
        line: "stroke-white/20",
        badge: "border-white/15 bg-white/10 text-white/75",
      };
  }
}

export function GrowthLineChart({
  series,
  markers = [],
  height = 260,
  selectedMarkerId,
  onMarkerSelect,
}: GrowthLineChartProps) {
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);

  const width = 800;
  const padding = { top: 20, right: 20, bottom: 52, left: 40 };

  const allPoints = series.flatMap((s) => s.points);
  if (!allPoints.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No chart data yet.
      </div>
    );
  }

  const values = allPoints.map((p) => p.value);
  const minValue = Math.min(...values, 0);
  const maxValue = Math.max(...values, 100);
  const range = Math.max(1, maxValue - minValue);

  const longestSeriesLength = Math.max(...series.map((s) => s.points.length), 1);

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const prepared = series.map((s) => {
    const coords = s.points.map((point, index) => {
      const x =
        padding.left +
        (longestSeriesLength <= 1
          ? plotWidth / 2
          : (index / (longestSeriesLength - 1)) * plotWidth);

      const normalized = (point.value - minValue) / range;
      const y = padding.top + (1 - normalized) * plotHeight;

      return { ...point, x, y };
    });

    return {
      ...s,
      coords,
      path: buildPath(coords),
    };
  });

  const referenceSeries = prepared[0];

  const markerCoords = useMemo(
    () =>
      markers
        .map((marker) => {
          const index = referenceSeries?.coords.findIndex(
            (point) => point.timestamp === marker.timestamp,
          );

          if (index === undefined || index < 0 || !referenceSeries?.coords[index]) {
            return null;
          }

          const x = referenceSeries.coords[index].x;
          return { ...marker, x };
        })
        .filter(Boolean) as Array<GrowthChartMarker & { x: number }>,
    [markers, referenceSeries],
  );

  const activeMarker =
    markerCoords.find((m) => m.id === hoveredMarkerId) ??
    markerCoords.find((m) => m.id === selectedMarkerId) ??
    null;

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) => {
    const ratio = i / yTicks;
    return Math.round((maxValue - ratio * range) * 10) / 10;
  });

  const xLabels =
    referenceSeries?.coords
      .map((p, index, arr) => {
        const shouldShow =
          arr.length <= 4 ||
          index === 0 ||
          index === arr.length - 1 ||
          index === Math.floor(arr.length / 2);

        return shouldShow
          ? {
              x: p.x,
              label: new Date(p.timestamp).toLocaleDateString(),
            }
          : null;
      })
      .filter(Boolean) ?? [];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-4 flex flex-wrap gap-3">
        {prepared.map((s, index) => (
          <div key={s.key} className="flex items-center gap-2 text-xs text-white/65">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ${
                index % 4 === 0
                  ? "bg-cyan-300"
                  : index % 4 === 1
                  ? "bg-white"
                  : index % 4 === 2
                  ? "bg-emerald-300"
                  : "bg-amber-300"
              }`}
            />
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
          {tickValues.map((tick, index) => {
            const ratio = index / yTicks;
            const y = padding.top + ratio * plotHeight;

            return (
              <g key={tick}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  className="stroke-white/10"
                  strokeWidth="1"
                />
                <text
                  x={8}
                  y={y + 4}
                  className="fill-white/35 text-[11px]"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {markerCoords.map((marker, index) => {
            const tone = markerToneClass(marker.kind);
            const topY = padding.top;
            const bottomY = padding.top + plotHeight;
            const badgeY = topY + 10 + (index % 2) * 16;
            const isSelected = selectedMarkerId === marker.id;
            const isHovered = hoveredMarkerId === marker.id;

            return (
              <g key={marker.id}>
                <line
                  x1={marker.x}
                  y1={topY}
                  x2={marker.x}
                  y2={bottomY}
                  className={tone.line}
                  strokeWidth={isSelected || isHovered ? "1.5" : "1"}
                  strokeDasharray="4 4"
                />
                <circle
                  cx={marker.x}
                  cy={topY + 2}
                  r={isSelected || isHovered ? "5" : "4"}
                  className={`${tone.dot} cursor-pointer`}
                  onMouseEnter={() => setHoveredMarkerId(marker.id)}
                  onMouseLeave={() => setHoveredMarkerId((current) =>
                    current === marker.id ? null : current
                  )}
                  onClick={() => onMarkerSelect?.(marker)}
                />
                <text
                  x={marker.x + 6}
                  y={badgeY}
                  className="fill-white/65 text-[10px]"
                >
                  {marker.label}
                </text>
              </g>
            );
          })}

          {prepared.map((s, index) => {
            const colorClass =
              index % 4 === 0
                ? "stroke-cyan-300"
                : index % 4 === 1
                ? "stroke-white"
                : index % 4 === 2
                ? "stroke-emerald-300"
                : "stroke-amber-300";

            return (
              <g key={s.key}>
                <path
                  d={s.path}
                  className={`fill-none ${colorClass}`}
                  strokeWidth="2.5"
                />
                {s.coords.map((point, pointIndex) => (
                  <circle
                    key={`${s.key}-${pointIndex}`}
                    cx={point.x}
                    cy={point.y}
                    r="3.5"
                    className={colorClass.replace("stroke-", "fill-")}
                  />
                ))}
              </g>
            );
          })}

          {xLabels.map((item, index) => {
            if (!item) return null;
            return (
              <text
                key={index}
                x={item.x}
                y={height - 10}
                textAnchor="middle"
                className="fill-white/35 text-[11px]"
              >
                {item.label}
              </text>
            );
          })}
        </svg>

        {activeMarker ? (
          <div className="pointer-events-none absolute right-3 top-3 max-w-xs rounded-xl border border-white/10 bg-[#0F1522]/95 p-3 shadow-2xl">
            <div className="text-xs uppercase tracking-wide text-white/35">
              {activeMarker.kind}
            </div>
            <div className="mt-1 font-medium text-white">{activeMarker.label}</div>
            {activeMarker.summary ? (
              <div className="mt-2 text-sm leading-6 text-white/70">
                {activeMarker.summary}
              </div>
            ) : null}
            <div className="mt-2 text-xs text-white/35">
              {new Date(activeMarker.timestamp).toLocaleString()}
            </div>
          </div>
        ) : null}
      </div>

      {markerCoords.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {markerCoords.map((marker) => {
            const tone = markerToneClass(marker.kind);
            const selected = selectedMarkerId === marker.id;

            return (
              <button
                key={marker.id}
                type="button"
                onClick={() => onMarkerSelect?.(marker)}
                className={`rounded-lg border px-2.5 py-1 text-xs ${tone.badge} ${
                  selected ? "ring-1 ring-white/20" : ""
                }`}
                title={marker.summary}
              >
                {marker.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

