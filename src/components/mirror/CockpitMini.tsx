// src/components/mirror/CockpitMini.tsx
"use client";

import Link from "next/link";
import { useCockpit } from "@/components/mirror/useCockpit";
import { cockpitCompleteness } from "@/lib/mirror/cockpitStorage";

export default function CockpitMini() {
  const { state, hydrated } = useCockpit();
  const { lockedCount, total } = cockpitCompleteness(state);

  const shown = hydrated ? `${lockedCount}/${total}` : `—/${total}`;

  return (
    <Link
      href="/mirror/cockpit"
      className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition"
    >
      <span className="opacity-80">○⟳●</span>

      <span className="opacity-70" suppressHydrationWarning>
        {shown} locked
      </span>

      <span className="opacity-60">·</span>
      <span className="opacity-80">Cockpit</span>
      <span className="opacity-60">→</span>
    </Link>
  );
}

