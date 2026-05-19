// src/components/gen-invest/GenInvestHomeClient.tsx
"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import type { Allocation } from "@/lib/gen-invest/computeWeather";
import type { Scale } from "@/lib/gen-invest/predictionWindow";

import { useCockpitState, usePresenceActive } from "@/lib/decision/cockpitBus";

import PredictionDashboard from "@/components/gen-invest/PredictionDashboard";
import ExitLockModule from "@/components/gen-invest/ExitLockModule";

type GenInvestSnapshot = {
  ts?: number;
  reason?: "init" | "change" | "reset" | string;
  scale?: Scale;
  alloc?: Allocation;
  weather?: string;
  muNow?: number;
  muSustain?: number;
  presenceActive?: boolean;
};

function clamp100(n: any, def: number) {
  const x = Number(n);
  if (!Number.isFinite(x)) return def;
  return Math.max(0, Math.min(100, Math.round(x)));
}

function normalizeAlloc(a: any): Allocation {
  return {
    world: clamp100(a?.world, 34),
    motion: clamp100(a?.motion, 33),
    kernel: clamp100(a?.kernel, 33),
  };
}

function normalizeScale(s: any): Scale {
  return s === "micro" || s === "meso" || s === "macro" ? s : "micro";
}

function normalize01(x: any, def: number) {
  const n = Number(x);
  if (!Number.isFinite(n)) return def;
  return Math.max(0, Math.min(1, n));
}

export default function GenInvestHomeClient({ lang }: { lang: Lang }) {
  const state = useCockpitState();
  const presenceActiveFromBus = usePresenceActive();

  // ✅ 兼容：你的 state 里可能是 state.context.genInvest 或 state.context?.genInvest
  const snap: GenInvestSnapshot | null = useMemo(() => {
    const anyState: any = state as any;
    const gi =
      anyState?.context?.genInvest ??
      anyState?.genInvest ?? // 兼容你未来如果把 genInvest 放到顶层
      null;

    if (!gi || typeof gi !== "object") return null;
    return gi as GenInvestSnapshot;
  }, [state]);

  // ✅ 如果 bus 里还没快照，就用“默认值”
  const scale = normalizeScale(snap?.scale);
  const alloc = normalizeAlloc(snap?.alloc);
  const muNow = normalize01(snap?.muNow, 0.45);
  const muSustain = normalize01(snap?.muSustain, 0.0);

  // presence：以 bus 的 usePresenceActive 为准（实时）
  const presenceActive = !!presenceActiveFromBus;

  return (
    <div className="space-y-4">
      <PredictionDashboard
        lang={lang}
        scale={scale}
        alloc={alloc}
        muNow={muNow}
        muSustain={muSustain}
        presenceActive={presenceActive}
      />

      <ExitLockModule
        lang={lang}
        scale={scale}
        alloc={alloc}
        muNow={muNow}
        muSustain={muSustain}
        presenceActive={presenceActive}
      />
    </div>
  );
}

