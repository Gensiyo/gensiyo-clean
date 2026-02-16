// src/components/learn/CognitiveMap.tsx
"use client";

import React, { useMemo, useState } from "react";

export type MapNodeId =
  | "stability"
  | "insight"
  | "freedom"
  | "csi"
  | "ii"
  | "dfl"
  | "entropy"
  | "thinking"
  | "optionality"
  | "dq";

type Node = {
  id: MapNodeId;
  x: number;
  y: number;
  r: number; // radius for circle nodes
  label: string;
  sub?: string;
  href?: string;
  kind: "group" | "metric" | "support" | "hub";
};

type Edge = {
  id: string;
  from: MapNodeId;
  to: MapNodeId;
  weight: "main" | "aux";
};

export default function CognitiveMap({
  focusIds = [],
}: {
  focusIds?: MapNodeId[]; // from deriveMapFocus
}) {
  const [hoverId, setHoverId] = useState<MapNodeId | null>(null);

  const nodes: Node[] = useMemo(
    () => [
      // Groups (top)
      { id: "stability", x: 220, y: 110, r: 44, label: "Stability", sub: "Keep rhythm under pressure", kind: "group" },
      { id: "insight", x: 600, y: 110, r: 44, label: "Insight", sub: "See structure, not noise", kind: "group" },
      { id: "freedom", x: 980, y: 110, r: 44, label: "Freedom", sub: "Real paths, not wishes", kind: "group" },

      // Metrics (mid)
      { id: "csi", x: 220, y: 220, r: 34, label: "CSI", sub: "Core Stability", href: "/learn/cognitive-economy/csi", kind: "metric" },
      { id: "ii", x: 600, y: 220, r: 34, label: "II", sub: "Insight Index", href: "/learn/cognitive-economy/ii", kind: "metric" },
      { id: "dfl", x: 980, y: 220, r: 34, label: "DFL", sub: "Decision Freedom", href: "/learn/cognitive-economy/dfl", kind: "metric" },

      // Support (bottom)
      { id: "entropy", x: 220, y: 330, r: 26, label: "Entropy", sub: "Control & parameters", href: "/learn/cognitive-economy/entropy-control", kind: "support" },
      { id: "thinking", x: 600, y: 330, r: 26, label: "Thinking GDP", sub: "Why cognition is scarce", href: "/learn/cognitive-economy/thinking-gdp", kind: "support" },
      { id: "optionality", x: 980, y: 330, r: 26, label: "Optionality", sub: "Paths expand quietly", href: "/learn/cognitive-economy/optionality", kind: "support" },

      // Hub (bottom center)
      { id: "dq", x: 600, y: 420, r: 38, label: "Decision Quality", sub: "CSI → II → DFL", href: "/learn/cognitive-economy/decision-quality", kind: "hub" },
    ],
    []
  );

  const edges: Edge[] = useMemo(
    () => [
      // Main axis
      { id: "csi-ii", from: "csi", to: "ii", weight: "main" },
      { id: "ii-dfl", from: "ii", to: "dfl", weight: "main" },

      // Support to metric
      { id: "entropy-csi", from: "entropy", to: "csi", weight: "aux" },
      { id: "thinking-ii", from: "thinking", to: "ii", weight: "aux" },
      { id: "optionality-dfl", from: "optionality", to: "dfl", weight: "aux" },

      // Metrics to hub
      { id: "csi-dq", from: "csi", to: "dq", weight: "aux" },
      { id: "ii-dq", from: "ii", to: "dq", weight: "aux" },
      { id: "dfl-dq", from: "dfl", to: "dq", weight: "aux" },
    ],
    []
  );

  const active = hoverId ?? null;

  // Determine which nodes/edges are "lit"
  const litNodeIds = useMemo(() => {
    if (active) {
      // highlight active + its neighbors
      const neighbor = new Set<MapNodeId>([active]);
      edges.forEach((e) => {
        if (e.from === active) neighbor.add(e.to);
        if (e.to === active) neighbor.add(e.from);
      });
      return neighbor;
    }
    return new Set<MapNodeId>(focusIds);
  }, [active, edges, focusIds]);

  const nodeById = useMemo(() => {
    const m = new Map<MapNodeId, Node>();
    nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [nodes]);

  const edgeOpacity = (e: Edge) => {
    if (!active && focusIds.length === 0) return 0.65;
    const isLit = litNodeIds.has(e.from) && litNodeIds.has(e.to);
    return isLit ? 0.9 : 0.18;
  };

  const edgeWidth = (e: Edge) => {
    const base = e.weight === "main" ? 3.2 : 2.0;
    if (!active) return base;
    const isLit = litNodeIds.has(e.from) && litNodeIds.has(e.to);
    return isLit ? base + 1.2 : 1.4;
  };

  const nodeOpacity = (id: MapNodeId) => {
    if (!active && focusIds.length === 0) return 1;
    return litNodeIds.has(id) ? 1 : 0.28;
  };

  const nodeStrokeWidth = (id: MapNodeId, kind: Node["kind"]) => {
    const base = kind === "hub" ? 2.8 : kind === "metric" ? 2.4 : 2.0;
    if (active === id) return base + 1.6;
    if (litNodeIds.has(id)) return base;
    return 1.6;
  };

  const nodeRadius = (n: Node) => {
    if (active === n.id) return n.r + 2;
    return n.r;
  };

  const onEnter = (id: MapNodeId) => setHoverId(id);
  const onLeave = () => setHoverId(null);

  return (
    <div className="w-full rounded-2xl border p-4">
      <svg
        viewBox="0 0 1200 520"
        className="w-full h-auto"
        role="img"
        aria-label="Cognitive Economy Map"
      >
        {/* Background grid hint (very subtle) */}
        <g opacity="0.08">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1={80} y1={80 + i * 40} x2={1120} y2={80 + i * 40} stroke="currentColor" />
          ))}
        </g>

        {/* Edges */}
        <g>
          {edges.map((e) => {
            const a = nodeById.get(e.from)!;
            const b = nodeById.get(e.to)!;
            return (
              <line
                key={e.id}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="currentColor"
                style={{
                  opacity: edgeOpacity(e),
                  strokeWidth: edgeWidth(e),
                  transition: "opacity 160ms ease, stroke-width 160ms ease",
                }}
              />
            );
          })}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((n) => {
            const op = nodeOpacity(n.id);
            const sw = nodeStrokeWidth(n.id, n.kind);
            const rr = nodeRadius(n);

            const body = (
              <g
                onMouseEnter={() => onEnter(n.id)}
                onMouseLeave={onLeave}
                style={{ cursor: n.href ? "pointer" : "default" }}
              >
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={rr}
                  fill="transparent"
                  stroke="currentColor"
                  style={{
                    opacity: op,
                    strokeWidth: sw,
                    transition: "opacity 160ms ease, stroke-width 160ms ease, r 160ms ease",
                  }}
                />

                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  fontSize={n.kind === "group" ? 18 : n.kind === "hub" ? 16 : 15}
                  fontWeight={600}
                  fill="currentColor"
                  style={{ opacity: op, transition: "opacity 160ms ease" }}
                >
                  {n.label}
                </text>

                {n.sub ? (
                  <text
                    x={n.x}
                    y={n.y + (n.kind === "group" ? 34 : 30)}
                    textAnchor="middle"
                    fontSize={12}
                    fill="currentColor"
                    style={{ opacity: op * 0.9, transition: "opacity 160ms ease" }}
                  >
                    {n.sub}
                  </text>
                ) : null}
              </g>
            );

            // SVG <a> is allowed; ensure we do NOT nest anchors.
            return n.href ? (
              <a key={n.id} href={n.href} aria-label={n.label}>
                {body}
              </a>
            ) : (
              <g key={n.id}>{body}</g>
            );
          })}
        </g>
      </svg>

      {/* Micro legend */}
      <div className="mt-3 text-xs opacity-70">
        Hover to reveal relationships. Click nodes to open pages.
      </div>
    </div>
  );
}

