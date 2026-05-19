"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";

const content = {
  zh: {
    title: "IRM-03 — 认知稳定性",
    subtitle: "评估你的认知系统稳定程度（S）",
    whatIs: "什么是认知稳定性？",
    whatIsDesc: [
      "认知稳定性（S）衡量你的心理系统在压力下保持正常运作的能力。",
      "包括情绪控制、认知负荷管理、以及从压力中恢复的能力。"
    ],
    process: "评估流程",
    steps: [
      "评估情绪稳定度（情绪波动、压力控制）",
      "评估认知负荷（信息处理压力）",
      "评估弹性/恢复力（调整与恢复能力）",
      "获得稳定性指数 S 和建议"
    ],
    whyMatters: "为什么重要？",
    whyMattersDesc: [
      "认知系统不稳定时，决策质量会严重下降。",
      "S < 0.5 时，建议强制暂停所有重要决策。"
    ],
    start: "开始检测"
  },
  
  en: {
    title: "IRM-03 — Cognitive Stability",
    subtitle: "Assess your cognitive system stability (S)",
    whatIs: "What is Cognitive Stability?",
    whatIsDesc: [
      "Cognitive Stability (S) measures your mental system's ability to function normally under pressure.",
      "Includes emotional control, cognitive load management, and recovery capability."
    ],
    process: "Assessment Process",
    steps: [
      "Assess emotional stability (volatility, stress control)",
      "Assess cognitive load (information processing pressure)",
      "Assess resilience (adjustment and recovery capability)",
      "Get stability index S and recommendations"
    ],
    whyMatters: "Why It Matters?",
    whyMattersDesc: [
      "When cognitive system is unstable, decision quality severely declines.",
      "When S < 0.5, recommend mandatory pause of all important decisions."
    ],
    start: "Start Check"
  },
  
  de: {
    title: "IRM-03 — Kognitive Stabilität",
    subtitle: "Bewerten Sie Ihre kognitive Systemstabilität (S)",
    whatIs: "Was ist kognitive Stabilität?",
    whatIsDesc: [
      "Kognitive Stabilität (S) misst die Fähigkeit Ihres mentalen Systems, unter Druck normal zu funktionieren.",
      "Umfasst emotionale Kontrolle, kognitive Belastungsverwaltung und Erholungsfähigkeit."
    ],
    process: "Bewertungsprozess",
    steps: [
      "Emotionale Stabilität bewerten (Volatilität, Stresskontrolle)",
      "Kognitive Belastung bewerten (Informationsverarbeitungsdruck)",
      "Resilienz bewerten (Anpassungs- und Erholungsfähigkeit)",
      "Stabilitätsindex S und Empfehlungen erhalten"
    ],
    whyMatters: "Warum ist es wichtig?",
    whyMattersDesc: [
      "Wenn das kognitive System instabil ist, sinkt die Entscheidungsqualität stark.",
      "Bei S < 0,5 wird eine obligatorische Pause aller wichtigen Entscheidungen empfohlen."
    ],
    start: "Check starten"
  }
};

export default function IRM03Page() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">●</div>
          <h1 className="text-4xl font-light mb-4">{t.title}</h1>
          <p className="text-xl text-slate-400 mb-8">{t.subtitle}</p>
        </div>

        <div className="space-y-6 mb-12">
          
          {/* What Is */}
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">{t.whatIs}</h2>
            {t.whatIsDesc.map((line, i) => (
              <p key={i} className="text-slate-300 leading-relaxed mb-4 last:mb-0">
                {line}
              </p>
            ))}
          </div>

          {/* Process */}
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">{t.process}</h2>
            <div className="space-y-3 text-slate-300">
              {t.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-blue-400 font-medium">{i + 1}.</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Matters */}
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">{t.whyMatters}</h2>
            {t.whyMattersDesc.map((line, i) => (
              <p key={i} className="text-slate-300 leading-relaxed mb-4 last:mb-0">
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/mirror/irm-03/check"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg font-medium transition-all shadow-lg"
          >
            {t.start}
          </Link>
        </div>
      </div>
    </div>
  );
}
