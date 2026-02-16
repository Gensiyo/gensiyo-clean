// src/components/mirror/OpenCognitiveMapButton.tsx
"use client";

import Link from "next/link";

function clamp0to10(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(10, n));
}

function toInt0to10(n: number) {
  return Math.round(clamp0to10(n));
}

/**
 * 注意：
 * - UI 不展示分数（符合 "No scores. Status only."）
 * - 但仍可用参数让 Map 定位并点亮节点（实时耦合）
 */
export default function OpenCognitiveMapButton({
  csi,
  ii,
  dfl,
  className,
}: {
  csi: number;
  ii: number;
  dfl: number;
  className?: string;
}) {
  const href = `/learn/cognitive-economy?csi=${toInt0to10(csi)}&ii=${toInt0to10(ii)}&dfl=${toInt0to10(dfl)}`;

  return (
    <div className={className ?? ""}>
      <p className="text-sm opacity-80 mb-3">
        Map highlights your current bottleneck and a safe starting point.
      </p>

      <Link
        href={href}
        className="inline-block rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
      >
        Open your Cognitive Map →
      </Link>
    </div>
  );
}

