// src/components/gen-invest/StrategicOptionalityEngine.tsx
"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import type { Allocation } from "@/lib/gen-invest/computeWeather";
import type { ClimateWeatherKind } from "@/lib/gen-invest/climateStorage";
import { runIRM08, type IRM08SelfCheck, type Scale } from "@/lib/gen-invest/irm08";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Strategic Optionality Engine（IRM-08）",
      subtitle: "预测窗口 = 测量“未来仍是否存在”。不是占卜未来，而是测量可修正性与锁定压力。",
      pw: "Prediction Window",
      wide: "宽",
      narrow: "窄",
      critical: "临界",
      indices: "结构指数",
      I: "惯性 I",
      C: "协调 C",
      R: "可修正 R",
      E: "误差源 E",
      why: "原因",
      actions: "建议动作",
    };
  }
  if (lang === "de") {
    return {
      title: "Strategic Optionality Engine (IRM-08)",
      subtitle: "Prediction Window misst, ob die Zukunft noch existiert (Korrigierbarkeit vs Lock-in).",
      pw: "Prediction Window",
      wide: "weit",
      narrow: "eng",
      critical: "kritisch",
      indices: "Indizes",
      I: "Trägheit I",
      C: "Koordination C",
      R: "Korrigierbarkeit R",
      E: "Fehlerquellen E",
      why: "Warum",
      actions: "Aktionen",
    };
  }
  return {
    title: "Strategic Optionality Engine (IRM-08)",
    subtitle: "Prediction Window measures whether the future still exists (corrigibility vs lock-in).",
    pw: "Prediction Window",
    wide: "wide",
    narrow: "narrow",
    critical: "critical",
    indices: "Indices",
    I: "Inertia I",
    C: "Coordination C",
    R: "Corrigibility R",
    E: "Error Sources E",
    why: "Why",
    actions: "Actions",
  };
}

function bandLabel(lang: Lang, band: "wide" | "narrow" | "critical") {
  const L = t(lang);
  return band === "wide" ? L.wide : band === "narrow" ? L.narrow : L.critical;
}

export default function StrategicOptionalityEngine(props: {
  lang: Lang;
  scale: Scale;
  alloc: Allocation;
  weather: ClimateWeatherKind;
  muNow: number;
  muSustain: number;
  presenceActive: boolean;
  self: IRM08SelfCheck;
}) {
  const { lang, scale, alloc, weather, muNow, muSustain, presenceActive, self } = props;

  const L = useMemo(() => t(lang), [lang]);

  const result = useMemo(() => {
    return runIRM08({
      lang: (lang as any) ?? "en",
      signals: { scale, alloc, weather, muNow, muSustain, presenceActive },
      self,
    });
  }, [lang, scale, alloc, weather, muNow, muSustain, presenceActive, self]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div>
        <div className="text-xs font-semibold opacity-80">{L.title}</div>
        <div className="mt-1 text-[11px] opacity-60">{L.subtitle}</div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Prediction Window card */}
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 md:col-span-1">
          <div className="text-[11px] font-semibold opacity-70">{L.pw}</div>

          <div className="mt-2 flex items-end justify-between">
            <div className="text-3xl font-semibold opacity-95">{result.predictionWindow}</div>
            <div className="text-xs opacity-70">{bandLabel(lang, result.band)}</div>
          </div>

          <div className="mt-3 h-2 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-2 rounded-full bg-white/30" style={{ width: `${result.predictionWindow}%` }} />
          </div>

          <div className="mt-3 text-xs font-semibold opacity-85">{result.headline}</div>
        </div>

        {/* Indices + explanation */}
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 md:col-span-2">
          <div className="text-[11px] font-semibold opacity-70">{L.indices}</div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="opacity-75">{L.I}</span>
              <span className="font-semibold">{result.inertiaIndex}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="opacity-75">{L.C}</span>
              <span className="font-semibold">{result.coordinationIndex}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="opacity-75">{L.R}</span>
              <span className="font-semibold">{result.corrigibilityIndex}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="opacity-75">{L.E}</span>
              <span className="font-semibold">{result.errorPressureIndex}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <div className="text-[11px] font-semibold opacity-70">{L.why}</div>
              <ul className="mt-2 space-y-1 text-xs opacity-80 list-disc pl-4">
                {result.why.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <div className="text-[11px] font-semibold opacity-70">{L.actions}</div>
              <ul className="mt-2 space-y-1 text-xs opacity-80 list-disc pl-4">
                {result.actions.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

