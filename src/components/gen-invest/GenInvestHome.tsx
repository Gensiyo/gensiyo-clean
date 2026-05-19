// src/components/gen-invest/GenInvestHome.tsx
"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";
import PredictionDashboard from "@/components/gen-invest/PredictionDashboard";

function copy(lang: Lang) {
  if (lang === "zh") {
    return {
      heroTitle: "GEN-INVEST",
      heroSubtitle: "在决定变得不可改变之前，看见它。",
      heroTag: "Invest in Future Freedom · 维护未来自由度 Ω",
      heroLead:
        "GEN-INVEST 不是预测未来发生什么，而是测量：未来是否仍然存在（Prediction Window）。",
      ctaPrimary: "打开 Attention Field",
      ctaSecondary: "进入 Cockpit",

      sectionTheory: "理论：为什么尺度改变的不是数据，而是“错误代价函数”",
      theoryP1:
        "同一状态在 micro/meso/macro 三个尺度下解释不同，不是因为错误更大，而是因为 Corrigibility（可修正性）下降。",
      bulletsTitle: "系统会评估四件事：",
      b1: "时间尺度：后果多久显现（反馈延迟）",
      b2: "系统惯性 I：改变方向有多难（转向阻力）",
      b3: "协调成本 CC：需要多少人同步改变（耦合强度）",
      b4: "可修正性 C：是否仍能回头（回滚/纠错能力）",
      theoryP2:
        "风险不是来自错误，而来自：系统已无法修正时，人仍以为自己可以。",
      quote:
        "系统 = 能限制你未来选择集合的结构（耦合约束）。系统不是外部世界，而是你人生中哪些东西已不再轻易改变。",

      sectionInteractive: "互动：Attention Field（时间粘度 μ / 未来自由度 Ω）",
      interactiveNote:
        "拖拽注意力分配 → 生成时间天气 + 跨尺度解释。micro/meso/macro 改变的是代价函数与可修正窗口。",
      scaleLinks: "尺度页（forcedScale 路由锁定）：",

      sectionPred: "预测：Prediction Window（未来仍是否存在）",
      predNote:
        "Prediction Window = 未来自由度 Ω 的可用窗口。μ 越高、惯性越大、协调成本越高，可修正性越低 → 窗口越窄。",
      predHint:
        "当窗口收敛，你需要的不是更激进，而是更可逆：更小步、更可回头、更低耦合。",

      sectionNext: "下一步：把解释系统升级为预测系统",
      next1: "IRM-04：是否应立即决策？是否存在第二方案？",
      next2: "IRM-05：系统惯性 I 测试（你不是变胆小，你只是进入高惯性系统）",
      next3: "IRM-06：Prediction Window Equation（预测窗口方程）— 把“未来仍存在”变成可测量指标",

      goMicro: "Micro（个人）",
      goMeso: "Meso（组织）",
      goMacro: "Macro（文明）",
    };
  }

  // de / en 简化：先用 en，后续再补全即可
  return {
    heroTitle: "GEN-INVEST",
    heroSubtitle: "See it before it becomes unchangeable.",
    heroTag: "Invest in Future Freedom · preserve Ω",
    heroLead:
      "GEN-INVEST doesn’t predict what will happen — it measures whether the future still exists (Prediction Window).",
    ctaPrimary: "Open Attention Field",
    ctaSecondary: "Go to Cockpit",

    sectionTheory: "Theory: scale changes the cost function, not the data",
    theoryP1:
      "The same state reads differently in micro/meso/macro because Corrigibility goes down as scale grows.",
    bulletsTitle: "A system evaluates four things:",
    b1: "Time horizon: when consequences appear (feedback delay)",
    b2: "Inertia I: how hard it is to turn (change resistance)",
    b3: "Coordination cost CC: how many must move together (coupling)",
    b4: "Corrigibility C: can you still go back (rollback capacity)",
    theoryP2:
      "Risk is not from being wrong — it’s from believing you can still correct when you can’t.",
    quote:
      "A system is a coupled set of constraints that limits your future choice-set.",

    sectionInteractive: "Interactive: Attention Field (viscosity μ / freedom Ω)",
    interactiveNote:
      "Drag allocation → temporal weather + cross-scale interpretation. Scale changes the corrigibility window.",
    scaleLinks: "Scale pages (forcedScale route-locked):",

    sectionPred: "Predictive: Prediction Window (does the future still exist?)",
    predNote:
      "Prediction Window is the usable horizon of Ω. Higher μ / inertia / coordination cost → lower corrigibility → narrower window.",
    predHint:
      "When the window narrows, don’t get more aggressive — get more reversible: smaller steps, lower coupling.",

    sectionNext: "Next: from explanation → prediction",
    next1: "IRM-04: do you need to decide now? is there a second-best plan?",
    next2: "IRM-05: Inertia test (you’re not weaker — you’re in a high-inertia system)",
    next3: "IRM-06: Prediction Window Equation — making “future exists” measurable",

    goMicro: "Micro",
    goMeso: "Meso",
    goMacro: "Macro",
  };
}

export default function GenInvestHome({ lang }: { lang: Lang }) {
  const L = copy(lang);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      {/* HERO */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-[11px] opacity-70">{L.heroTag}</div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">{L.heroTitle}</h1>
        <div className="mt-2 text-lg opacity-85">{L.heroSubtitle}</div>
        <p className="mt-4 max-w-3xl text-sm opacity-75">{L.heroLead}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/gen-invest#attention-field"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.ctaPrimary}
          </Link>
          <Link
            href="/cockpit"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10 transition"
          >
            {L.ctaSecondary}
          </Link>
        </div>
      </div>

      {/* THEORY */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.sectionTheory}</div>

        <p className="mt-3 text-sm opacity-75">{L.theoryP1}</p>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs font-semibold opacity-80">{L.bulletsTitle}</div>
          <ul className="mt-3 space-y-2 text-sm opacity-80 list-disc pl-5">
            <li>{L.b1}</li>
            <li>{L.b2}</li>
            <li>{L.b3}</li>
            <li>{L.b4}</li>
          </ul>
          <p className="mt-4 text-sm opacity-75">{L.theoryP2}</p>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="text-xs font-semibold opacity-80">Definition</div>
          <div className="mt-2 text-sm opacity-80">{L.quote}</div>
        </div>
      </div>

      {/* PREDICTION DASHBOARD */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.sectionPred}</div>
        <p className="mt-3 text-sm opacity-75">{L.predNote}</p>

        <div className="mt-4">
          <PredictionDashboard lang={lang} />
        </div>

        <div className="mt-4 text-sm opacity-75">{L.predHint}</div>
      </div>

      {/* INTERACTIVE */}
      <div id="attention-field" className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.sectionInteractive}</div>
        <p className="mt-3 text-sm opacity-75">{L.interactiveNote}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-xs opacity-70">{L.scaleLinks}</span>
          <Link
            href="/gen-invest/micro"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition"
          >
            {L.goMicro}
          </Link>
          <Link
            href="/gen-invest/meso"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition"
          >
            {L.goMeso}
          </Link>
          <Link
            href="/gen-invest/macro"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10 transition"
          >
            {L.goMacro}
          </Link>
        </div>

        {/* 这里你也可以直接嵌入 AttentionField（不锁定）：
            <AttentionField lang={lang} />
           但为了首页更轻量，我先不强绑定。 */}
      </div>

      {/* NEXT */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.sectionNext}</div>
        <ul className="mt-4 space-y-2 text-sm opacity-80 list-disc pl-5">
          <li>{L.next1}</li>
          <li>{L.next2}</li>
          <li>{L.next3}</li>
        </ul>
      </div>
    </div>
  );
}

