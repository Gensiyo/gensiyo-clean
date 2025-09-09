// src/components/RadarChart.tsx
import React from "react";

type Props = {
  data: Record<string, number>; // 0-100
  size?: number;
  fill?: string;
  stroke?: string;
};

export default function RadarChart({
  data,
  size = 300,
  fill = "rgba(59,130,246,.25)",
  stroke = "#3b82f6",
}: Props) {
  const keys = Object.keys(data);
  const center = size / 2;
  const radius = size * 0.36;
  const step = (2 * Math.PI) / (keys.length || 1);

  const point = (i: number, val: number) => {
    const ang = i * step - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, val)) / 100) * radius;
    return { x: center + r * Math.cos(ang), y: center + r * Math.sin(ang) };
  };

  const levels = [20, 40, 60, 80, 100];

  const path = keys.length
    ? keys
        .map((k, i) => point(i, data[k] ?? 0))
        .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
        .join(" ") + " Z"
    : "";

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* 网格 */}
        {levels.map((lv) => {
          const grid = keys.length
            ? keys
                .map((k, i) => point(i, lv))
                .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
                .join(" ") + " Z"
            : "";
          return <path key={lv} d={grid} fill="none" stroke="#e5e7eb" />;
        })}

        {/* 轴线 + 标签 */}
        {keys.map((k, i) => {
          const end = point(i, 100);
          const label = point(i, 116);
          return (
            <g key={k}>
              <line x1={center} y1={center} x2={end.x} y2={end.y} stroke="#d1d5db" />
              <text
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-gray-700"
              >
                {k}
              </text>
            </g>
          );
        })}

        {/* 数据面 */}
        {path && <path d={path} fill={fill} stroke={stroke} strokeWidth={2} />}

        {/* 数据点 */}
        {keys.map((k, i) => {
          const p = point(i, data[k] ?? 0);
          return <circle key={k} cx={p.x} cy={p.y} r={3.5} fill={stroke} stroke="#fff" strokeWidth={1.5} />;
        })}
      </svg>
    </div>
  );
}

