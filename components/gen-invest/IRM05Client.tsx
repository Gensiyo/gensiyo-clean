// src/components/mirror/IRM05Client.tsx

"use client";

import { computeIRM05 } from "@/lib/mirror/computeIRM05";

export default function IRM05Client({ input }) {

  const result = computeIRM05(input);

  return (
    <div className="space-y-4">
      <h1>IRM-05 · Reversibility Engineering</h1>

      <div>
        Reversibility Score: {(result.reversibilityScore * 100).toFixed(0)}%
      </div>

      <div>Risk: {result.riskLevel}</div>

      <ul>
        {result.redesignActions.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
    </div>
  );
}

