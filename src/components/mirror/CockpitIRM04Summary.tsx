// src/components/mirror/CockpitIRM04Summary.tsx
"use client";

import { useMemo, useState } from "react";
import type { Lang } from "@/lib/lang";
import type { CockpitState } from "@/lib/decision/cockpitBus";
import { interpretIRM04, type Scale } from "@/lib/mirror/irm04Translator";
import Link from "next/link";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      title: "IRM-04 摘要 · 不可逆雷达",
      hint: "跨尺度认知翻译器：把数值翻译成可行动的解释（不是评分）。",
      open: "打开 IRM-04 结果页",
      scale: "尺度",
      micro: "Micro（个人）",
      meso: "Meso（组织）",
      macro: "Macro（文明）",
      missing: "尚无 IRM-04 数据（先完成 IRM-04 检测并锁定到驾驶舱）。",
    };
  if (lang === "de")
    return {
      title: "IRM-04 Summary · Irreversibilitäts-Radar",
      hint: "Cross-scale translator: numbers → actionable meaning (no scoring).",
      open: "IRM-04 Ergebnis öffnen",
      scale: "Skala",
      micro: "Micro",
      meso: "Meso",
      macro: "Macro",
      missing: "Noch keine IRM-04 Daten (bitte IRM-04 abschließen und ins Cockpit locken).",
    };
  return {
    title: "IRM-04 Summary · Irreversibility Radar",
    hint: "Cross-scale translator: numbers → actionable meaning (no scoring).",
    open: "Open IRM-04 result",
    scale: "Scale",
    micro: "Micro",
    meso: "Meso",
    macro: "Macro",
    missing: "No IRM-04 data yet (finish IRM-04 and lock it into cockpit).",
  };
}

function pct01(x: number) {
  const v = Math.max(0, Math.min(1, x));
  return Math.round(v * 100);
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-xs opacity-70">{label}</div>
      <div className="mt-1 text-xl font-semibold">{value.toFixed(2)}</div>
      <div className="mt-1 text-[11px] opacity-60">{pct01(value)}%</div>
    </div>
  );
}

export default function CockpitIRM04Summary({
  lang,
  state,
}: {
  lang: Lang;
  state: CockpitState;
}) {
  const L = t(lang);
  const [scale, setScale] = useState<Scale>("micro");

  // 1) 优先用 modules.irm04.payload（来自 IRM04CheckClient lock）
  // 2) 其次用 context.irm04_last（IRM04Client 也会写入）
  const vector = useMemo(() => {
    const p = state?.modules?.irm04?.payload;
    if (p && typeof p === "object") {
      const I = Number(p.I ?? 0);
      const B = Number(p.B ?? 1);
      const CG = Number(p.CG ?? 0);
      const PM = Boolean(p.presence ?? p.PM ?? false);
      return { I, B, CG, PM };
    }

    const last = (state?.context as any)?.irm04_last;
    const v = last?.vector;
    if (v && typeof v === "object") {
      const I = Number(v.I ?? 0);
      const B = Number(v.B ?? 1);
      const CG = Number(v.CG ?? 0);
      const PM = String(v.PM ?? "0") === "1" || v.PM === true;
      return { I, B, CG, PM };
    }

    return null;
  }, [state]);

  const interp = useMemo(() => {
    if (!vector) return null;
    return interpretIRM04(lang, scale, vector);
  }, [lang, scale, vector]);

  if (!vector || !interp) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
        <div className="text-sm font-semibold opacity-90">{L.title}</div>
        <div className="mt-2 text-xs opacity-70">{L.missing}</div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold opacity-90">{L.title}</div>
          <div className="mt-1 text-xs opacity-70">{L.hint}</div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="text-[11px] opacity-60 mr-1">{L.scale}:</div>

          {(["micro", "meso", "macro"] as const).map((k) => {
            const active = scale === k;
            const label = k === "micro" ? L.micro : k === "meso" ? L.meso : L.macro;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setScale(k)}
                className={
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition " +
                  (active
                    ? "border-cyan-400/40 bg-cyan-400/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10")
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label={interp.labels.I} value={vector.I} />
        <Stat label={interp.labels.B} value={vector.B} />
        <Stat label={interp.labels.CG} value={vector.CG} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2">
        <div className="text-xs font-semibold opacity-80">{interp.ui.title}</div>
        <div className="text-xs opacity-70">{interp.headline}</div>

        <ul className="list-disc pl-5 text-sm space-y-1">
          {interp.actions.slice(0, 3).map((x, i) => (
            <li key={i} className="opacity-80 leading-relaxed">
              {x}
            </li>
          ))}
        </ul>

        <div className="mt-2 text-xs opacity-70">
          {interp.labels.PM}:{" "}
          <span className="font-semibold opacity-90">
            {interp.suggested ? interp.presence.suggested : interp.presence.off}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href={`${MIRROR_ROUTES.irm04Result}?I=${vector.I}&B=${vector.B}&CG=${vector.CG}&PM=${vector.PM ? "1" : "0"}`}
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.open} →
          </Link>

          {interp.suggested ? (
            <Link
              href={`${MIRROR_ROUTES.cockpit}?mode=presence`}
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
            >
              Presence Mode →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

