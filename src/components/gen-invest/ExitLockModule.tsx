"use client";

import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lib/lang";
import type { Allocation } from "@/lib/gen-invest/computeWeather";

const KEY = "gensiyo_time_alloc_v1";

type Scale = "micro" | "meso" | "macro";
type Saved = { alloc?: Allocation; scale?: Scale };

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Exit-Lock Theory（不可退出轨道）",
      subtitle:
        "它不是“你不努力”，而是系统进入高惯性：退出成本↑、路径依赖↑、可修正窗口↓。这里用最小模型给你可解释的结构指标。",
      card1: "Exit-Lock Risk",
      card2: "Path Dependence",
      card3: "Exit Cost",
      card4: "Corrigibility",
      alloc: "当前分配",
      scale: "尺度",
      hint: "提示：先去 Attention Field 拖拽一次或 Reset，本模块会自动读取最新快照。",
      none: "—",
      world: "World（耦合/义务）",
      motion: "Motion（推进/承诺）",
      kernel: "Kernel（修复/回头能力）",
      bands: { low: "低", mid: "中", high: "高", critical: "临界" },
      explain: {
        risk:
          "Exit-Lock Risk：综合“外部耦合(World)+推进承诺(Motion)”与“修复能力(Kernel)”来估计进入不可退出轨道的风险。",
        path:
          "Path Dependence：推进承诺越高、外部耦合越高，越容易形成锁定（后续选择被历史决定）。",
        cost:
          "Exit Cost：World 偏高意味着你必须同步更多外部结构（组织/家庭/合约）；退出能量需求上升。",
        corr:
          "Corrigibility：Kernel 越高，越容易回头修正；Kernel 低时，微小错误也会变成不可逆后果。",
      },
    };
  }
  if (lang === "de") {
    return {
      title: "Exit-Lock Theory",
      subtitle:
        "Nicht „du bist schwach“, sondern: das System wird träge. Exit-Kosten↑, Pfadabhängigkeit↑, Korrigierbarkeit↓. Minimal, aber erklärbar.",
      card1: "Exit-Lock Risk",
      card2: "Path Dependence",
      card3: "Exit Cost",
      card4: "Corrigibility",
      alloc: "Allokation",
      scale: "Skala",
      hint: "Tipp: erst im Attention Field ziehen/Reset – dann liest das Modul den Snapshot.",
      none: "—",
      world: "World (Kopplung/Pflichten)",
      motion: "Motion (Commitment/Vortrieb)",
      kernel: "Kernel (Reparatur/Umkehr)",
      bands: { low: "Niedrig", mid: "Mittel", high: "Hoch", critical: "Kritisch" },
      explain: {
        risk:
          "Exit-Lock Risk: kombiniert World+Motion gegen Kernel, um Lock-in-Risiko zu schätzen.",
        path:
          "Path Dependence: mehr Commitment + Kopplung ⇒ stärkeres Lock-in.",
        cost:
          "Exit Cost: hohes World ⇒ mehr externe Systeme müssen synchron wechseln.",
        corr:
          "Corrigibility: hohes Kernel ⇒ leichter korrigierbar; niedrig ⇒ kleine Fehler werden irreversibel.",
      },
    };
  }
  return {
    title: "Exit-Lock Theory",
    subtitle:
      "Not ‘lack of will’. The system becomes high-inertia: exit cost↑, path dependence↑, corrigibility↓. Minimal but explainable metrics.",
    card1: "Exit-Lock Risk",
    card2: "Path Dependence",
    card3: "Exit Cost",
    card4: "Corrigibility",
    alloc: "Allocation",
    scale: "Scale",
    hint: "Tip: drag or Reset once in Attention Field; this module reads the latest snapshot.",
    none: "—",
    world: "World (coupling/obligations)",
    motion: "Motion (commitment/momentum)",
    kernel: "Kernel (repair/rollback)",
    bands: { low: "Low", mid: "Mid", high: "High", critical: "Critical" },
    explain: {
      risk:
        "Exit-Lock Risk: combines World+Motion against Kernel to estimate lock-in risk.",
      path:
        "Path Dependence: higher commitment + coupling ⇒ stronger lock-in.",
      cost:
        "Exit Cost: high World ⇒ more external systems must change together.",
      corr:
        "Corrigibility: higher Kernel ⇒ easier rollback; low ⇒ small errors become irreversible.",
    },
  };
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function safeAlloc(a: any): Allocation {
  return {
    world: Number.isFinite(a?.world) ? Number(a.world) : 0,
    motion: Number.isFinite(a?.motion) ? Number(a.motion) : 0,
    kernel: Number.isFinite(a?.kernel) ? Number(a.kernel) : 0,
  };
}

function bandLabel(x01: number) {
  if (x01 >= 0.8) return "critical";
  if (x01 >= 0.6) return "high";
  if (x01 >= 0.35) return "mid";
  return "low";
}

export default function ExitLockModule({ lang }: { lang: Lang }) {
  const L = useMemo(() => t(lang), [lang]);

  const [scale, setScale] = useState<Scale | null>(null);
  const [alloc, setAlloc] = useState<Allocation | null>(null);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
    const parsed = safeParse<Saved>(raw);

    const a = safeAlloc(parsed?.alloc);
    const hasAny = a.world + a.motion + a.kernel > 0;
    setAlloc(hasAny ? a : null);

    const sc = parsed?.scale;
    setScale(sc === "micro" || sc === "meso" || sc === "macro" ? sc : null);
  }, []);

  const a = alloc ? alloc : { world: 0, motion: 0, kernel: 0 };

  // --- v0 metrics (可解释、低耦合、可维护) ---
  const coupling = clamp01(a.world / 100); // external coupling
  const commitment = clamp01(a.motion / 100); // forward commitment
  const repair = clamp01(a.kernel / 100); // rollback capacity

  // Path dependence: commitment + coupling
  const pathDependence = clamp01(commitment * 0.55 + coupling * 0.45);

  // Exit cost: coupling dominates, plus commitment
  const exitCost = clamp01(coupling * 0.7 + commitment * 0.3);

  // Corrigibility: repair dominates, penalize high path dependence
  const corrigibility = clamp01(repair * 0.75 + (1 - pathDependence) * 0.25);

  // Exit-lock risk: (path dependence + exit cost) vs corrigibility
  const exitLockRisk = clamp01((pathDependence * 0.5 + exitCost * 0.5) * 0.75 + (1 - corrigibility) * 0.25);

  const riskBand = bandLabel(exitLockRisk);
  const pathBand = bandLabel(pathDependence);
  const costBand = bandLabel(exitCost);
  const corrBand = bandLabel(1 - corrigibility); // invert for severity label

  const scaleText = scale ?? L.none;

  return (
    <section id="exit-lock" className="mt-10 rounded-3xl border border-white/10 bg-black/40 p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold opacity-90">{L.title}</div>
          <div className="mt-2 text-xs opacity-70 max-w-2xl">{L.subtitle}</div>
        </div>

        <div className="text-xs opacity-70">
          {L.scale}: <span className="font-semibold opacity-90">{scaleText}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card
          title={L.card1}
          value={`${Math.round(exitLockRisk * 100)}%`}
          band={L.bands[riskBand]}
          desc={L.explain.risk}
        />
        <Card
          title={L.card2}
          value={`${Math.round(pathDependence * 100)}%`}
          band={L.bands[pathBand]}
          desc={L.explain.path}
        />
        <Card
          title={L.card3}
          value={`${Math.round(exitCost * 100)}%`}
          band={L.bands[costBand]}
          desc={L.explain.cost}
        />
        <Card
          title={L.card4}
          value={`${Math.round(corrigibility * 100)}%`}
          band={L.bands[corrBand]}
          desc={L.explain.corr}
        />
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="text-[11px] font-semibold opacity-70">{L.alloc}</div>
        {alloc ? (
          <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
            <Metric k={L.world} v={a.world} />
            <Metric k={L.motion} v={a.motion} />
            <Metric k={L.kernel} v={a.kernel} />
          </div>
        ) : (
          <div className="mt-2 text-xs opacity-60">{L.hint}</div>
        )}
      </div>
    </section>
  );
}

function Card(props: { title: string; value: string; band: string; desc: string }) {
  const { title, value, band, desc } = props;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold opacity-70">{title}</div>
        <div className="text-[11px] opacity-70">{band}</div>
      </div>
      <div className="mt-2 text-2xl font-semibold opacity-90">{value}</div>
      <div className="mt-2 text-xs opacity-60 leading-relaxed">{desc}</div>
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

