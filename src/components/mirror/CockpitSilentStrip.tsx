// src/components/mirror/CockpitSilentStrip.tsx
"use client";

import { readCockpit, getCompleteness } from "@/lib/decision/cockpitBus"; // ✅ 更新

export default function CockpitSilentStrip() {
  const state = readCockpit(); // ✅ 更新
  const { completed, total } = getCompleteness(); // ✅ 更新

  return (
    <div>
      {completed}/{total} modules
    </div>
  );
}

