// src/components/mirror/CockpitStatusBar.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";
import { useCockpitState } from "@/lib/decision/cockpitBus";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "GEN-INVEST 状态",
      none: "—",
      open: "窗口开放",
      narrowing: "窗口收窄",
      tight: "窗口紧",
      locked: "接近不可逆",
      back: "查看详解",
    };
  }
  if (lang === "de") {
    return {
      title: "GEN-INVEST Status",
      none: "—",
      open: "offen",
      narrowing: "enger",
      tight: "sehr eng",
      locked: "nahe irreversibel",
      back: "Details",
    };
  }
  return {
    title: "GEN-INVEST Status",
    none: "—",
    open: "open",
    narrowing: "narrowing",
    tight: "tight",
    locked: "near-irreversible",
    back: "Details",
  };
}

export default function CockpitStatusBar({ lang }: { lang: Lang }) {
  const L = t(lang);
  const state = useCockpitState();
  const g = state.genInvest;

  const bandText =
    g?.band === "open"
      ? L.open
      : g?.band === "narrowing"
      ? L.narrowing
      : g?.band === "tight"
      ? L.tight
      : g?.band === "locked"
      ? L.locked
      : L.none;

  const href = g?.scale ? (`/gen-invest/${g.scale}` as const) : ("/gen-invest" as const);

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold opacity-80">{L.title}</div>

        <Link
          href={href}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:bg-white/10 transition"
        >
          {L.back} →
        </Link>
      </div>

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
          <div className="opacity-60">scale</div>
          <div className="font-semibold">{g?.scale ?? L.none}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
          <div className="opacity-60">PW</div>
          <div className="font-semibold">{g ? Math.round(g.pw * 100) : L.none}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
          <div className="opacity-60">μ</div>
          <div className="font-semibold">{g ? Math.round(g.muNow * 100) : L.none}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
          <div className="opacity-60">band</div>
          <div className="font-semibold">{bandText}</div>
        </div>
      </div>
    </div>
  );
}

