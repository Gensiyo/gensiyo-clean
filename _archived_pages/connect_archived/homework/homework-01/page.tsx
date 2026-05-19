"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";

const content = {
  zh: {
    title: "Homework-01 — 综合评估",
    subtitle: "完整的认知资本健康检测",
    intro: "什么是综合评估？",
    introDesc: [
      "这是一个整合了 IRM-01、IRM-02、IRM-03 的完整评估问卷。",
      "通过 12 个核心问题 + 2 个开放问题，全面了解你的认知资本状态。"
    ],
    structure: "问卷结构",
    parts: [
      {
        title: "IRM-01 决策驱动力（6题）",
        desc: "识别你当前的主导决策驱动力"
      },
      {
        title: "IRM-02 环境扭曲（3题）",
        desc: "评估外部环境对你的压力影响"
      },
      {
        title: "IRM-03 认知稳定性（3题）",
        desc: "检测你的认知系统稳定程度"
      },
      {
        title: "开放问题（2题）",
        desc: "深入理解你的目标和紧迫感"
      }
    ],
    timeEstimate: "预计用时",
    timeDesc: "10-15 分钟",
    benefits: "完成后你将获得",
    benefitsList: [
      "✅ 完整的认知资本健康报告",
      "✅ 三个维度的综合分析",
      "✅ 个性化的行动建议",
      "✅ 解锁 Homework-02 回访评估"
    ],
    start: "开始评估"
  },
  
  en: {
    title: "Homework-01 — Comprehensive Assessment",
    subtitle: "Complete Cognitive Capital Health Check",
    intro: "What is Comprehensive Assessment?",
    introDesc: [
      "This is an integrated questionnaire combining IRM-01, IRM-02, and IRM-03.",
      "Through 12 core questions + 2 open questions, gain a complete understanding of your cognitive capital state."
    ],
    structure: "Questionnaire Structure",
    parts: [
      {
        title: "IRM-01 Decision Drivers (6 questions)",
        desc: "Identify your current dominant decision drivers"
      },
      {
        title: "IRM-02 Environmental Distortion (3 questions)",
        desc: "Assess external environmental pressure impact"
      },
      {
        title: "IRM-03 Cognitive Stability (3 questions)",
        desc: "Check your cognitive system stability"
      },
      {
        title: "Open Questions (2 questions)",
        desc: "Deep understanding of your goals and urgency"
      }
    ],
    timeEstimate: "Estimated Time",
    timeDesc: "10-15 minutes",
    benefits: "Upon Completion You Will Receive",
    benefitsList: [
      "✅ Complete cognitive capital health report",
      "✅ Three-dimensional comprehensive analysis",
      "✅ Personalized action recommendations",
      "✅ Unlock Homework-02 follow-up assessment"
    ],
    start: "Start Assessment"
  },
  
  de: {
    title: "Homework-01 — Umfassende Bewertung",
    subtitle: "Vollständige kognitive Kapitalgesundheitsprüfung",
    intro: "Was ist eine umfassende Bewertung?",
    introDesc: [
      "Dies ist ein integrierter Fragebogen, der IRM-01, IRM-02 und IRM-03 kombiniert.",
      "Durch 12 Kernfragen + 2 offene Fragen erhalten Sie ein vollständiges Verständnis Ihres kognitiven Kapitalzustands."
    ],
    structure: "Fragebogenstruktur",
    parts: [
      {
        title: "IRM-01 Entscheidungstreiber (6 Fragen)",
        desc: "Identifizieren Sie Ihre aktuellen dominanten Entscheidungstreiber"
      },
      {
        title: "IRM-02 Umgebungsverzerrung (3 Fragen)",
        desc: "Bewerten Sie die Auswirkungen des externen Umgebungsdrucks"
      },
      {
        title: "IRM-03 Kognitive Stabilität (3 Fragen)",
        desc: "Überprüfen Sie die Stabilität Ihres kognitiven Systems"
      },
      {
        title: "Offene Fragen (2 Fragen)",
        desc: "Tiefes Verständnis Ihrer Ziele und Dringlichkeit"
      }
    ],
    timeEstimate: "Geschätzte Zeit",
    timeDesc: "10-15 Minuten",
    benefits: "Nach Abschluss erhalten Sie",
    benefitsList: [
      "✅ Vollständigen kognitiven Kapitalgesundheitsbericht",
      "✅ Dreidimensionale umfassende Analyse",
      "✅ Personalisierte Handlungsempfehlungen",
      "✅ Freischaltung der Homework-02 Nachbewertung"
    ],
    start: "Bewertung starten"
  }
};

export default function Homework01Page() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">📝</div>
          <h1 className="text-4xl font-light mb-4">{t.title}</h1>
          <p className="text-xl text-slate-400">{t.subtitle}</p>
        </div>

        <div className="space-y-6 mb-12">
          
          {/* Intro */}
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-8">
            <h2 className="text-2xl font-light mb-4">{t.intro}</h2>
            {t.introDesc.map((line, i) => (
              <p key={i} className="text-slate-300 leading-relaxed mb-4 last:mb-0">
                {line}
              </p>
            ))}
          </div>

          {/* Structure */}
          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-8">
            <h2 className="text-2xl font-light mb-6">{t.structure}</h2>
            <div className="space-y-4">
              {t.parts.map((part, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-medium">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">{part.title}</h3>
                    <p className="text-slate-400 text-sm">{part.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Time */}
          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-white mb-1">{t.timeEstimate}</h3>
              <p className="text-slate-400">{t.timeDesc}</p>
            </div>
            <div className="text-4xl">⏱️</div>
          </div>

          {/* Benefits */}
          <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8">
            <h2 className="text-2xl font-light mb-6">{t.benefits}</h2>
            <div className="space-y-3">
              {t.benefitsList.map((benefit, i) => (
                <div key={i} className="text-slate-300">
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/connect/homework/homework-01/check"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white text-lg font-medium transition-all shadow-lg"
          >
            {t.start}
          </Link>
        </div>
      </div>
    </div>
  );
}
