// src/components/mirror/CockpitDashboard.tsx
"use client";

import { clearCockpit, getCompleteness } from "@/lib/decision/cockpitBus"; // ✅ 更新

export default function CockpitDashboard() {
  const completeness = getCompleteness(); // ✅ 更新

  return (
    <div>
      <p>{completeness.completed}/{completeness.total}</p>
    </div>
  );
}

