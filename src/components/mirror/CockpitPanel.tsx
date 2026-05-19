// src/components/mirror/CockpitPanel.tsx
"use client";

import { clearCockpit } from "@/lib/decision/cockpitBus"; // ✅ 更新

export default function CockpitPanel() {
  const handleReset = () => {
    if (confirm("Clear all cockpit data?")) {
      clearCockpit(); // ✅ 更新函数名
    }
  };

  return (
    <div>
      <button onClick={handleReset}>Reset Cockpit</button>
    </div>
  );
}

