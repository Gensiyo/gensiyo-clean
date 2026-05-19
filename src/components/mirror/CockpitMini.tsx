"use client";

import { useEffect, useState } from "react";
import { readCockpit } from "@/lib/decision/cockpitBus";

export default function CockpitMini() {
  const [completed, setCompleted] = useState(0);
  const total = 4;

  useEffect(() => {
    try {
      const state = readCockpit();
      const modules = Object.values(state.modules || {});
      const count = modules.filter(m => m.locked).length;
      setCompleted(count);
    } catch (error) {
      console.error("Error reading cockpit:", error);
      setCompleted(0);
    }
  }, []);

  return (
    <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/20 bg-white/5">
      <div className="flex items-center gap-2 text-3xl">
        <span className="text-blue-400">○</span>
        <span className="text-purple-400">⟳</span>
        <span className="text-green-400">●</span>
        <span className="text-amber-400">🎯</span>
      </div>
      
      <div className="border-l border-white/20 pl-3">
        <div className="text-sm text-slate-400">Cockpit</div>
        <div className="text-2xl font-light text-white">
          {completed}/{total}
        </div>
      </div>
    </div>
  );
}
