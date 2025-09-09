// src/components/charts/RadarChart.tsx
import React from "react";

type RadarProps = {
  data: Record<string, number>; // 0-100
  size?: number;                // 画布尺寸
  labelMap?: Record<string, string>; // 维度 -> 显示名
};

const RadarChart: React.FC<RadarProps> = ({ data, size = 360, labelMap = {} }) => {
  const keys = Object.keys(data);
  const values = keys.map((k) => Math.max(0, Math.min(100, data[k] ?? 0)));

  const center = size / 2;
  const radius = size * 0.38;
  const angleStep = (2 * Math.PI) / keys.length;

  const getPoint = (i: number, v: number) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (v / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const gridLevels = [20, 40, 60, 80, 100];

  const path = values
    .map((v, i) => {
      const p = getPoint(i, v);
      return `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    })
    .join(" ") + " Z";

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* 网格多边形 */}
        {gridLevels.map((lvl) => {
          const d =
            keys
              .map((_, i) => {
                const p = getPoint(i, lvl);
                return `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
              })
              .join(" ") + " Z";
          return (
            <path key={lvl} d={d} fill="none" stroke="#e5e7eb" strokeWidth={1} />
          );
        })}

        {/* 轴线 */}
        {keys.map((k, i) => {
          const p = getPoint(i, 100);
          return (
            <line
              key={k}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="#d1d5db"
              strokeWidth={1}
            />
          );
        })}

        {/* 数据面 */}
        <path d={path} fill="rgba(37, 99, 235, .28)" stroke="#2563eb" strokeWidth={2} />

        {/* 数据点 */}
        {values.map((v, i) => {
          const p = getPoint(i, v);
          return <circle key={i} cx={p.x} cy={p.y} r={4} fill="#2563eb" stroke="#fff" strokeWidth={2} />;
        })}

        {/* 标签 */}
        {keys.map((k, i) => {
          const p = getPoint(i, 116); // 标签半径
          const label = labelMap[k] ?? k;
          return (
            <text
              key={k}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-gray-700"
            >
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

export default RadarChart;

