"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCockpit } from "@/components/mirror/useCockpit";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

export default function CockpitPresencePanel() {
  const { state, hydrated } = useCockpit();

  const shouldShow = useMemo(() => {
    if (!hydrated) return false;
    const presence = !!state.cce?.presence;
    const runtimePresence = state.context?.runtime === "presence";
    return presence || runtimePresence;
  }, [hydrated, state.cce?.presence, state.context?.runtime]);

  if (!shouldShow) return null;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-sm font-semibold">Presence Mode</div>
      <div className="mt-2 text-xs opacity-70">
        Quiet runtime: reduce cognitive gravity, preserve correction capacity.
      </div>

      <div className="mt-4">
        <Link
          href={MIRROR_ROUTES.presence}
          className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400"
        >
          Enter Presence →
        </Link>
      </div>
    </div>
  );
}

