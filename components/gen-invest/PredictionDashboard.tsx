"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/lang";
import { useClimate } from "@/components/gen-invest/useClimate";
import { muFromSnapshot } from "@/lib/gen-invest/season";
import type { Allocation } from "@/lib/gen-invest/computeWeather";

const KEY = "gensiyo_time_alloc_v1";

type Scale = "micro" | "meso" | "macro";
type Saved = { alloc?: Allocation; scale?: Scale; puck?: any };

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Prediction Dashboard（预测窗口仪表盘）",
      subtitle: "不是预测事件，而是测量“未来仍是否存在”：可修正性 / 惯性 / 协调成本 / 时间尺度。",
      card1: "Corrigibility",
      card2: "Freedom Decay",
      card3: "Inertia Proxy",
      card4: "Coordination Proxy",
      scale: "尺度",
      mu: "时间粘度 μ",
      sustain: "持续粘度",
      alloc: "当前分配",
      world: "World",
      motion: "Motion",
      kernel: "Kernel",
      hint: "提示：先去 Attention Field 拖拽一次或 Reset，仪表盘会自动读取最新快照。",
      none: "—",
    };
  }
  if (lang === "de") {
    return {
      title: "Prediction Dashboard",
      subtitle:
        "Nicht Ereignisse vorhersagen, sondern messen ob „Zukunft noch existiert“: Korrigierbarkeit / Trägheit / Koordination / Zeithorizont.",
      card1: "Korrigierbarkeit",
      card2: "Freiheits-Abbau",
      card3: "Trägheit (Proxy)",
      card4: "Koordination (Proxy)",
      scale: "Skala",
      mu: "Zeitviskosität μ",
      sustain: "Sustained μ",
      alloc: "Allokation",
      world: "World",
      motion: "Motion",
      kernel: "Kernel",
      hint: "Tipp: erst im Attention Field ziehen/Reset – Dashboard liest dann den Snapshot.",
      none: "—",
    };
  }
  return {
    title: "Prediction Dashboard",
    subtitle:
      "Not predicting events; measuring whether “future still exists”: corrigibility / inertia / coordination / time horizon.",
    card1: "Corrigibility",
    card2: "Freedom Decay",
    card3: "Inertia Proxy",
    card4: "Coordination Proxy",
    scale: "Scale",
    mu: "Time viscosity μ",
    sustain: "Sustained μ",
    alloc: "Allocation",
    world: "World",
    motion: "Motion",
    kernel: "Kernel",
    hint: "Tip: drag or Reset once in Attention Field; dashboard will read the latest snapshot.",
    none: "—",
  };
}

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}
function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
function isScale(x: any): x is Scale {
  return x === "micro" || x === "meso" || x === "macro";
}
function pct(x: number) {
  return `${Math.round(clamp01(x) * 100)}%`;
}

export default function PredictionDashboard({ lang }: { lang: Lang }) {
  const L = useMemo(() => t(lang), [lang]);

  // μ 来自 climate snapshots（如果没有，就给默认）
  const { memory } = useClimate();
  const snapshots = memory?.snapshots ?? [];
  const mus = useMemo(() => snapshots.map(muFromSnapshot), [snapshots]);
  const muNow = mus.length ? mus[mus.length - 1] : 0.45;

  const muSustain = useMemo(() => {
    const tail = mus.slice(Math.max(0, mus.length - 8));
    if (!tail.length) return 0;
    const avg = tail.reduce((a, b) => a + b, 0) / tail.length;
    const high = tail.filter((x) => x >= 0.62).length / tail.length;
    return clamp01(high * 0.55 + clamp01((avg - 0.52) / 0.28) * 0.45);
  }, [mus]);

  // localStorage（AttentionField 写 KEY）
  const [savedScale, setSavedScale] = useState<Scale | null>(null);
  const [savedAlloc, setSavedAlloc] = useState<Allocation | null>(null);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    const parsed = safeParse<Saved>(raw);

    const sc = parsed?.scale;
    setSavedScale(isScale(sc) ? sc : null);

    const a = parsed?.alloc;
    if (a && typeof a === "object") {
      setSavedAlloc({
        world: Number((a as any).world) || 0,
        motion: Number((a as any).motion) || 0,
        kernel: Number((a as any).kernel) || 0,
      });
    } else {
      setSavedAlloc(null);
    }
  }, [snapshots.length]);

  const kernel = savedAlloc?.kernel ?? 0;
  const world = savedAlloc?.world ?? 0;
  const motion = savedAlloc?.motion ?? 0;

  // ---- v0 可解释指标 ----
  const corrigibility = clamp01((kernel / 100) * 0.65 + (1 - muNow) * 0.35);
  const freedomDecay = clamp01(muNow * 0.55 + muSustain * 0.45);
  const inertia = clamp01(((world + motion) / 100) * 0.55 + muNow * 0.45);
  const coordination = clamp01((world / 100) * 0.6 + muSustain * 0.4);

  const scaleText =
    savedScale === "micro" ? "Micro" : savedScale === "meso" ? "Meso" : savedScale === "macro" ? "Macro" : L.none;

  return (
    <section id="prediction-dashboard" className="rounded-3xl border border-white/10 bg-black/40 p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold opacity-90">{L.title}</div>
          <div className="mt-2 text-xs opacity-70 max-w-2xl">{L.subtitle}</div>
        </div>

        <div className="text-xs opacity-70">
          {L.scale}: <span className="font-semibold opacity-90">{scaleText}</span>
          <span className="mx-2 opacity-40">·</span>
          {L.mu}: <span className="font-semibold opacity-90">{Math.round(muNow * 100)}</span>
          <span className="mx-2 opacity-40">·</span>
          {L.sustain}: <span className="font-semibold opacity-90">{Math.round(muSustain * 100)}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card title={L.card1} value={pct(corrigibility)} desc="Kernel high + μ low → more corrigible" />
        <Card title={L.card2} value={pct(freedomDecay)} desc="μ + sustained μ → freedom decay proxy" />
        <Card title={L.card3} value={pct(inertia)} desc="(World+Motion) + μ → turning resistance" />
        <Card title={L.card4} value={pct(coordination)} desc="World + sustained μ → coordination drag" />
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="text-[11px] font-semibold opacity-70">{L.alloc}</div>

        {savedAlloc ? (
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
            <Metric k={L.world} v={world} />
            <Metric k={L.motion} v={motion} />
            <Metric k={L.kernel} v={kernel} />
          </div>
        ) : (
          <div className="mt-2 text-xs opacity-60">{L.hint}</div>
        )}
      </div>
    </section>
  );
}

function Card({ title, value, desc }: { title: string; value: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-[11px] font-semibold opacity-70">{title}</div>
      <div className="mt-2 text-2xl font-semibold opacity-90">{value}</div>
      <div className="mt-1 text-xs opacity-60">{desc}</div>
    </div>
  );
}

function Metric({ k, v }: { k: string; v: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between">
      <span className="opacity-70">{k}</span>
      <span className="font-semibold opacity-90">{Math.round(v)}</span>
    </div>
  );
}

