"use client";

import type { Lang } from "@/lib/lang";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      title: "IRM 模块栈（Invest Reasoning Modules）",
      subtitle:
        "IRM 是一面镜子：让你看见自己在战略决策时，处于怎样的认知阶段、惯性水平与选择自由度。",
      cta: "进入 IRM-08 · Strategic Optionality Engine",
      note:
        "建议：先在 Prediction Dashboard 看 Ω / 惯性 / μ，再进入 IRM 进行深度推演。",
    };
  if (lang === "de")
    return {
      title: "IRM Stack (Invest Reasoning Modules)",
      subtitle:
        "IRM ist ein Spiegel: Es zeigt, in welcher kognitiven Phase du bei strategischen Entscheidungen bist—Trägheit, Korrigierbarkeit, Optionalität.",
      cta: "IRM-08 öffnen · Strategic Optionality Engine",
      note: "Tipp: erst Ω/Trägheit/μ im Dashboard ansehen, dann IRM vertiefen.",
    };
  return {
    title: "IRM Stack (Invest Reasoning Modules)",
    subtitle:
      "IRM is a mirror: see what cognitive phase you’re in during strategic decisions— inertia, corrigibility, and optionality.",
    cta: "Open IRM-08 · Strategic Optionality Engine",
    note: "Tip: check Ω / inertia / μ in the dashboard first, then deepen with IRM.",
  };
}

export default function IRMHub({ lang }: { lang: Lang }) {
  const L = t(lang);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.title}</div>
        <div className="mt-2 text-xs opacity-70 max-w-3xl">{L.subtitle}</div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/gen-invest/irm/irm-08"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.cta}
          </a>

          <a
            href="/gen-invest/prediction-dashboard"
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold opacity-80 hover:opacity-100 hover:bg-black/30 transition"
          >
            Prediction Dashboard →
          </a>
        </div>

        <div className="mt-4 text-xs opacity-60">{L.note}</div>
      </div>
    </div>
  );
}

