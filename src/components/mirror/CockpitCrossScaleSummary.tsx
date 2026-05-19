"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import type { CockpitState } from "@/lib/decision/cockpitBus";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "GEN-INVEST · Prediction Window",
      presence: "Presence",
      updated: "更新时间",
      scale: "尺度",
      alloc: "注意力分配",
      prediction: "预测窗口",
      omega: "未来自由度 Ω",
      window: "窗口",
      days: "天",
      label: "状态",
      reasons: "原因标签",
      irm08: "IRM-08 · Strategic Optionality",
      irm08Omega: "IRM-08 Ω",
      irm08Lock: "锁定风险",
      irm08Decay: "自由衰减",
      irm08Mode: "行动模式",
      none: "—",
      predBand: { open: "开放", narrow: "收窄", closing: "临界/将锁定" },
    };
  }

  if (lang === "de") {
    return {
      title: "GEN-INVEST · Prediction Window",
      presence: "Presence",
      updated: "Aktualisiert",
      scale: "Skala",
      alloc: "Allokation",
      prediction: "Vorhersagefenster",
      omega: "Zukunftsfreiheit Ω",
      window: "Fenster",
      days: "Tage",
      label: "Status",
      reasons: "Reason Tags",
      irm08: "IRM-08 · Strategic Optionality",
      irm08Omega: "IRM-08 Ω",
      irm08Lock: "Lock-in Risk",
      irm08Decay: "Freedom Decay",
      irm08Mode: "Action Mode",
      none: "—",
      predBand: { open: "Offen", narrow: "Verengt", closing: "Kritisch" },
    };
  }

  return {
    title: "GEN-INVEST · Prediction Window",
    presence: "Presence",
    updated: "Updated",
    scale: "Scale",
    alloc: "Allocation",
    prediction: "Prediction Window",
    omega: "Future Freedom Ω",
    window: "Window",
    days: "days",
    label: "Status",
    reasons: "Reason Tags",
    irm08: "IRM-08 · Strategic Optionality",
    irm08Omega: "IRM-08 Ω",
    irm08Lock: "Lock-in Risk",
    irm08Decay: "Freedom Decay",
    irm08Mode: "Action Mode",
    none: "—",
    predBand: { open: "Open", narrow: "Narrowing", closing: "Closing" },
  };
}

function safeNum(x: any, fallback = 0) {
  const n = Number(x);
  return Number.isFinite(n) ? n : fallback;
}

function fmtTime(ts?: number | string | null) {
  if (!ts) return "—";
  const d = typeof ts === "number" ? new Date(ts) : new Date(ts);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}

export default function CockpitCrossScaleSummary({
  lang,
  state,
  presenceActive,
}: {
  lang: Lang;
  state: CockpitState;
  presenceActive: boolean;
}) {
  const router = useRouter();
  const L = useMemo(() => t(lang), [lang]);

  // ✅ cockpitBus state shape: state.genInvest
  const gi: any = state?.genInvest;

  const scale = gi?.scale ?? null;
  const alloc = gi?.alloc ?? null;

  const omega = safeNum(gi?.omega, NaN);
  const windowDays = safeNum(gi?.windowDays, NaN);
  const predLabel = gi?.predLabel as "open" | "narrow" | "closing" | undefined;
  const reasons: string[] = Array.isArray(gi?.reasons) ? gi.reasons : [];

  // ✅ IRM-08 payload (written by your form)
  const irm08 = gi?.irm08 ?? null;
  const irm08Result = irm08?.result ?? null;

  const bandText = predLabel ? (L.predBand as any)[predLabel] ?? predLabel : L.none;

  // ✅ 更新时间：优先用 genInvest 层级字段；没有的话用 irm08 的；再没有就 —
  const updatedAt =
    gi?.updatedAt ??
    gi?.snapshotAt ??
    irm08?.updatedAt ??
    irm08?.snapshotAt ??
    null;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold opacity-80">{L.title}</div>

        <div className="text-xs opacity-70 flex items-center gap-4">
          <span>
            {L.presence}: <span className="font-semibold">{presenceActive ? "ON" : "OFF"}</span>
          </span>
          <span>
            {L.updated}: <span className="font-semibold">{fmtTime(updatedAt)}</span>
          </span>
        </div>
      </div>

      {/* Scale + Allocation */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-[11px] opacity-70">{L.scale}</div>
          <div className="mt-1 text-sm font-semibold">{scale ?? L.none}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-[11px] opacity-70">{L.alloc}</div>
          {alloc ? (
            <div className="mt-1 text-xs space-y-1">
              <div>○ {safeNum(alloc.world)}</div>
              <div>⟳ {safeNum(alloc.motion)}</div>
              <div>● {safeNum(alloc.kernel)}</div>
            </div>
          ) : (
            <div className="mt-1 text-xs opacity-60">{L.none}</div>
          )}
        </div>
      </div>

      {/* Prediction Window (clickable) */}
      <div
        className="mt-4 rounded-2xl border border-cyan-400/20 bg-black/30 p-4 cursor-pointer hover:bg-black/40 transition"
        role="button"
        tabIndex={0}
        onClick={() => router.push("/gen-invest/irm-04")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") router.push("/gen-invest/irm-04");
        }}
        title="Open GEN-INVEST"
      >
        <div className="flex items-center justify-between">
          <div className="text-[11px] opacity-70">{L.prediction}</div>
          <div className="text-[11px] opacity-60">↗</div>
        </div>

        {Number.isFinite(omega) || Number.isFinite(windowDays) || predLabel ? (
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span>{L.omega}</span>
              <span className="font-semibold">{Number.isFinite(omega) ? Math.round(omega * 100) : L.none}</span>
            </div>

            <div className="flex justify-between">
              <span>{L.window}</span>
              <span className="font-semibold">
                {Number.isFinite(windowDays) ? `${Math.round(windowDays)} ${L.days}` : L.none}
              </span>
            </div>

            <div className="flex justify-between">
              <span>{L.label}</span>
              <span className="font-semibold">{bandText}</span>
            </div>

            {reasons.length ? (
              <div className="pt-2">
                <div className="text-[11px] font-semibold opacity-70">{L.reasons}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {reasons.map((r, i) => (
                    <span
                      key={`${r}-${i}`}
                      className="rounded-xl border border-white/10 bg-white/5 px-2 py-1 text-[11px] opacity-80"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-2 text-xs opacity-60">{L.none}</div>
        )}
      </div>

      {/* IRM-08 (clickable) */}
      <div
        className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 cursor-pointer hover:bg-black/30 hover:border-white/20 transition"
        role="button"
        tabIndex={0}
        onClick={() => router.push("/gen-invest/irm-08")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") router.push("/gen-invest/irm-08");
        }}
        title="Open IRM-08"
      >
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-semibold opacity-70">{L.irm08}</div>
          <div className="text-[11px] opacity-60">↗</div>
        </div>

        {irm08Result ? (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <Stat k={L.irm08Omega} v={`${Math.round(safeNum(irm08Result.omega) * 100)}%`} />
            <Stat k={L.irm08Lock} v={`${Math.round(safeNum(irm08Result.lockInRisk) * 100)}%`} />
            <Stat k={L.irm08Decay} v={`${Math.round(safeNum(irm08Result.freedomDecay) * 100)}%`} />
            <Stat k={L.irm08Mode} v={String(irm08Result.actionMode ?? L.none)} />
          </div>
        ) : (
          <div className="mt-2 text-xs opacity-60">{L.none}</div>
        )}
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 flex items-center justify-between">
      <span className="opacity-70">{k}</span>
      <span className="font-semibold opacity-90">{v}</span>
    </div>
  );
}

