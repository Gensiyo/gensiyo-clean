// src/components/mirror/CockpitSilentStrip.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCockpitState, getLockedCount } from "@/lib/mirror/cockpitStorage";

export default function CockpitSilentStrip() {
  const [locked, setLocked] = useState(0);

  useEffect(() => {
    const s = getCockpitState();
    setLocked(getLockedCount(s));

    // 监听多标签页更新
    const onStorage = () => {
      const s2 = getCockpitState();
      setLocked(getLockedCount(s2));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="font-semibold">○⟳●</div>
          <div className="text-sm opacity-80">
            Cockpit
            <span className="mx-2 opacity-40">·</span>
            {locked}/3 locked
            <span className="mx-2 opacity-40">·</span>
            <span className="opacity-80">○ world · ⟳ motion · ● kernel</span>
          </div>
        </div>

        <Link
          href="/mirror/cockpit"
          className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm font-semibold hover:bg-black/40"
        >
          Open →
        </Link>
      </div>
    </div>
  );
}

