// src/components/gen-invest/GenInvestPage.tsx
"use client";

import type { Lang } from "@/lib/lang";
import GenInvestQuickNav from "@/components/gen-invest/GenInvestQuickNav";
import PredictionDashboard from "@/components/gen-invest/PredictionDashboard";
import IrreversibilityBoundary from "@/components/gen-invest/IrreversibilityBoundary";
import ExitLockModule from "@/components/gen-invest/ExitLockModule";
// AttentionField 你现在不稳定，可以先不挂
// import AttentionField from "@/components/gen-invest/AttentionField";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "GEN-INVEST",
      subtitle: "在决定变得不可改变之前，看见它。",
      desc:
        "你不是在预测未来事件，而是在测量：未来仍是否存在（可修正窗口 / 自由度 / 可退出性）。",
      btnIB: "不可逆边界",
      btnPD: "预测窗口仪表盘",
      sectionIB: "Irreversibility Boundary",
      sectionPD: "Prediction Dashboard",
      sectionExit: "Exit-Lock Theory",
    };
  }
  if (lang === "de") {
    return {
      title: "GEN-INVEST",
      subtitle: "Sieh es, bevor es unumkehrbar wird.",
      desc:
        "Du sagst nicht die Zukunft voraus – du misst, ob Zukunft noch existiert (Korrigierbarkeit / Freiheitsgrad / Exit).",
      btnIB: "Irreversibility Boundary",
      btnPD: "Prediction Dashboard",
      sectionIB: "Irreversibility Boundary",
      sectionPD: "Prediction Dashboard",
      sectionExit: "Exit-Lock Theory",
    };
  }
  return {
    title: "GEN-INVEST",
    subtitle: "See it before it becomes irreversible.",
    desc: "You don’t predict events. You measure whether the future still exists (corrigibility / optionality / exit).",
    btnIB: "Irreversibility Boundary",
    btnPD: "Prediction Dashboard",
    sectionIB: "Irreversibility Boundary",
    sectionPD: "Prediction Dashboard",
    sectionExit: "Exit-Lock Theory",
  };
}

export default function GenInvestPage({ lang }: { lang: Lang }) {
  const L = t(lang);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Hero */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-80">{L.title}</div>
        <div className="mt-2 text-2xl font-semibold tracking-tight">{L.subtitle}</div>
        <div className="mt-3 text-sm opacity-70 max-w-3xl">{L.desc}</div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href="#ib"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.btnIB}
          </a>
          <a
            href="#pd"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.btnPD}
          </a>
        </div>
      </div>

      {/* Quick Nav（如果你已经有该组件） */}
      <div className="mt-6">
        <GenInvestQuickNav lang={lang} />
      </div>

      {/* Prediction Dashboard */}
      <div id="pd" className="mt-8">
        <div className="mb-3 text-xs font-semibold opacity-70">{L.sectionPD}</div>
        <PredictionDashboard lang={lang} />
      </div>

      {/* Irreversibility Boundary */}
      <div id="ib" className="mt-10">
        <div className="mb-3 text-xs font-semibold opacity-70">{L.sectionIB}</div>
        <IrreversibilityBoundary lang={lang} />
      </div>

      {/* Exit-Lock Theory */}
      <div className="mt-10">
        <div className="mb-3 text-xs font-semibold opacity-70">{L.sectionExit}</div>
        <ExitLockModule lang={lang} />
      </div>

      {/* AttentionField 先别挂，等你那边稳定后再接回 */}
      {/*
      <div className="mt-10">
        <AttentionField lang={lang} />
      </div>
      */}
    </div>
  );
}

