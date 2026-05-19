"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/lang";
import { useClimate } from "@/components/gen-invest/useClimate";
import { muFromSnapshot } from "@/lib/gen-invest/season";
import type { Allocation } from "@/lib/gen-invest/computeWeather";

const KEY = "gensiyo_time_alloc_v1";
type Scale = "micro" | "meso" | "macro";
type Saved = { alloc?: Allocation; scale?: Scale };

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Irreversibility Boundary（不可逆边界）",
      subtitle: "不是“你会不会犯错”，而是“错误发生后还能不能回头”。边界越近，越要减小步幅与承诺。",
      risk: "Boundary Proximity",
      note: "说明：v0 用 μ + sustained μ + Kernel 缓冲做近似（可解释、可维护）。",
      hint: "提示：先在 Attention Field 拖拽/Reset 生成快照。",
      none: "—",
    };
  }
  if (lang === "de") {
    return {
      title: "Irreversibility Boundary",
      subtitle:
        "Nicht ob du Fehler machst, sondern ob du danach noch umkehren kannst. Je näher die Grenze, desto kleiner der Schritt.",
      risk: "Boundary Proximity",
      note: "Hinweis: v0 nutzt μ + sustained μ + Kernel (Proxy, erklärbar).",
      hint: "Tipp: erst im Attention Field ziehen/Reset.",
      none: "—",
    };
  }
  return {
    title: "Irreversibility Boundary",
    subtitle:
      "Not whether you’ll err, but whether you can still turn back after. Closer boundary → smaller step + lower commitment.",
    risk: "Boundary Proximity",
    note: "Note: v0 uses μ + sustained μ + Kernel buffer (proxy, explainable).",
    hint: "Tip: drag/reset once in Attention Field to create a snapshot.",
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

export default function IrreversibilityBoundary({ lang }: { lang: Lang }) {
  const L = useMemo(() => t(lang), [lang]);

  const { memory } = useClimate();
  const snapshots = memory?.snapshots ?? [];
  const mus = useMemo(() => snapshots.map(muFromSnapshot), [snapshots]);
  const muNow = mus.length ? mus[mus.length - 1] : 0.45;

  const muSustain = useMemo(() => {
    const tail = mus.slice(Math.max(0, mus.length - 8));
    if (!tail.length) return 0;
    const avg = tail.reduce((a, b) => a + b, 0) / tail.length;
    const high = tail.filter((x) => x >= 0.62).length / 8;
    return clamp01(high * 0.55 + clamp01((avg - 0.52) / 0.28) * 0.45);
  }, [mus]);

  const [alloc, setAlloc] = useState<Allocation | null>(null);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    const parsed = safeParse<Saved>(raw);
    const a = parsed?.alloc;
    if (a && typeof a === "object") {
      setAlloc({
        world: Number((a as any).world) || 0,
        motion: Number((a as any).motion) || 0,
        kernel: Number((a as any).kernel) || 0,
      });
    } else {
      setAlloc(null);
    }
  }, [snapshots.length]);

  // v0: boundary proximity (0..1) high means close to irreversibility
  // intuition:
  // - μ high => corrections slow
  // - sustained high => lock-in forming
  // - kernel low => buffer missing
  const kernel = alloc?.kernel ?? 0;
  const proximity = useMemo(() => {
    const kPenalty = 1 - clamp01(kernel / 100);
    return clamp01(muNow * 0.45 + muSustain * 0.35 + kPenalty * 0.20);
  }, [muNow, muSustain, kernel]);

  const pct = Math.round(proximity * 100);

  return (
    <section id="irreversibility-boundary" className="mt-10 rounded-3xl border border-white/10 bg-black/40 p-8">
      <div className="text-sm font-semibold opacity-90">{L.title}</div>
      <div className="mt-2 text-xs opacity-70 max-w-2xl">{L.subtitle}</div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="text-[11px] font-semibold opacity-70">{L.risk}</div>

        <div className="mt-3">
          <div className="h-3 w-full rounded-full bg-white/5 overflow-hidden border border-white/10">
            <div className="h-full bg-white/20" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 text-xs opacity-70">
            {pct}% <span className="opacity-50">· μ {Math.round(muNow * 100)} · sustain {Math.round(muSustain * 100)} · kernel {Math.round(kernel)}</span>
          </div>
        </div>

        <div className="mt-3 text-[11px] opacity-55">{L.note}</div>
        {!alloc ? <div className="mt-3 text-xs opacity-60">{L.hint}</div> : null}
      </div>
    </section>
  );
}

