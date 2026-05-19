"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { getModule } from "@/lib/decision/cockpitBus";

const content = {
  zh: {
    title: "Homework-01 — 综合评估报告",
    subtitle: "认知资本健康检测完成",
    locked: "✓ 结果已保存到 Cockpit",
    lockedDesc: "此评估已保存，Homework-02 已解锁",
    
    irm01Title: "IRM-01 决策驱动力分析",
    irm02Title: "IRM-02 环境扭曲分析",
    irm03Title: "IRM-03 认知稳定性分析",
    
    primaryDriver: "主导驱动力",
    sigmaIndex: "Σ 扭曲指数",
    stabilityIndex: "S 稳定指数",
    
    openAnswersTitle: "你的目标与紧迫感",
    goalLabel: "当前最重要的目标",
    urgencyLabel: "内在紧迫感来源",
    
    comprehensiveJudgment: "综合判断",
    recommendation: "整体建议",
    
    judgmentLogic: {
      critical: "🛑 强烈建议暂停不可逆决策",
      criticalDesc: "你的认知系统处于高风险状态，需要优先恢复和调整。",
      warning: "⚠️ 建议谨慎推进重要决策",
      warningDesc: "部分指标显示压力较高，需要额外警觉和准备。",
      caution: "💡 可以推进，但保持警觉",
      cautionDesc: "整体状态良好，继续保持当前节奏并监控变化。",
      stable: "✅ 认知资本状态健康",
      stableDesc: "你的认知系统运行良好，适合进行重要决策。"
    },
    
    nextSteps: "下一步行动",
    actions: {
      viewCockpit: "查看 Cockpit",
      homework02: "前往 Homework-02",
      backToHomework: "返回作业列表"
    }
  },
  
  en: {
    title: "Homework-01 — Comprehensive Assessment Report",
    subtitle: "Cognitive Capital Health Check Complete",
    locked: "✓ Results Saved to Cockpit",
    lockedDesc: "This assessment has been saved, Homework-02 unlocked",
    
    irm01Title: "IRM-01 Decision Drivers Analysis",
    irm02Title: "IRM-02 Environmental Distortion Analysis",
    irm03Title: "IRM-03 Cognitive Stability Analysis",
    
    primaryDriver: "Primary Driver",
    sigmaIndex: "Σ Distortion Index",
    stabilityIndex: "S Stability Index",
    
    openAnswersTitle: "Your Goals & Urgency",
    goalLabel: "Most Important Current Goal",
    urgencyLabel: "Source of Internal Urgency",
    
    comprehensiveJudgment: "Comprehensive Judgment",
    recommendation: "Overall Recommendation",
    
    judgmentLogic: {
      critical: "🛑 Strongly Recommend Pausing Irreversible Decisions",
      criticalDesc: "Your cognitive system is in high-risk state, prioritize recovery and adjustment.",
      warning: "⚠️ Recommend Cautious Progression of Important Decisions",
      warningDesc: "Some indicators show high pressure, need extra vigilance and preparation.",
      caution: "💡 Can Proceed, But Stay Alert",
      cautionDesc: "Overall state is good, maintain current pace and monitor changes.",
      stable: "✅ Cognitive Capital State Healthy",
      stableDesc: "Your cognitive system is functioning well, suitable for important decisions."
    },
    
    nextSteps: "Next Steps",
    actions: {
      viewCockpit: "View Cockpit",
      homework02: "Go to Homework-02",
      backToHomework: "Back to Homework List"
    }
  },
  
  de: {
    title: "Homework-01 — Umfassender Bewertungsbericht",
    subtitle: "Kognitive Kapitalgesundheitsprüfung abgeschlossen",
    locked: "✓ Ergebnisse im Cockpit gespeichert",
    lockedDesc: "Diese Bewertung wurde gespeichert, Homework-02 freigeschaltet",
    
    irm01Title: "IRM-01 Entscheidungstreiberanalyse",
    irm02Title: "IRM-02 Umgebungsverzerrungsanalyse",
    irm03Title: "IRM-03 Kognitive Stabilitätsanalyse",
    
    primaryDriver: "Primärer Treiber",
    sigmaIndex: "Σ Verzerrungsindex",
    stabilityIndex: "S Stabilitätsindex",
    
    openAnswersTitle: "Ihre Ziele & Dringlichkeit",
    goalLabel: "Wichtigstes aktuelles Ziel",
    urgencyLabel: "Quelle der inneren Dringlichkeit",
    
    comprehensiveJudgment: "Gesamtbewertung",
    recommendation: "Gesamtempfehlung",
    
    judgmentLogic: {
      critical: "🛑 Dringend empfohlen, irreversible Entscheidungen zu pausieren",
      criticalDesc: "Ihr kognitives System befindet sich in einem Hochrisikozustand, priorisieren Sie Erholung und Anpassung.",
      warning: "⚠️ Empfohlen, wichtige Entscheidungen vorsichtig fortzusetzen",
      warningDesc: "Einige Indikatoren zeigen hohen Druck, zusätzliche Wachsamkeit und Vorbereitung erforderlich.",
      caution: "💡 Kann fortfahren, aber wachsam bleiben",
      cautionDesc: "Gesamtzustand ist gut, aktuelles Tempo beibehalten und Änderungen überwachen.",
      stable: "✅ Kognitiver Kapitalzustand gesund",
      stableDesc: "Ihr kognitives System funktioniert gut, geeignet für wichtige Entscheidungen."
    },
    
    nextSteps: "Nächste Schritte",
    actions: {
      viewCockpit: "Cockpit ansehen",
      homework02: "Zu Homework-02",
      backToHomework: "Zurück zur Hausaufgabenliste"
    }
  }
};

const driverNames = {
  zh: {
    gain: "增益寻求",
    loss: "损失规避",
    social: "社会从众",
    authority: "权威服从",
    curiosity: "好奇探索",
    habit: "习惯惯性"
  },
  en: {
    gain: "Gain Pursuit",
    loss: "Loss Avoidance",
    social: "Social Conformity",
    authority: "Authority Compliance",
    curiosity: "Curiosity",
    habit: "Habit"
  },
  de: {
    gain: "Gewinnstreben",
    loss: "Verlustvermeidung",
    social: "Soziale Konformität",
    authority: "Autoritätsgehorsam",
    curiosity: "Neugier",
    habit: "Gewohnheit"
  }
};

export default function Homework01ResultClient() {
  const { lang } = useLang();
  const t = content[lang];
  const drivers = driverNames[lang];

  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const module = getModule("homework01");
    if (module?.payload) {
      setResult(module.payload);
    }
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-slate-400">
            {lang === 'zh' ? '加载结果...' : lang === 'en' ? 'Loading...' : 'Laden...'}
          </p>
        </div>
      </div>
    );
  }

  const { irm01, irm02, irm03, openAnswers } = result;

  // Comprehensive judgment logic
  const getJudgment = () => {
    const normalized01 = (irm01.primaryScore - 1) / 4;
    
    if (
      (normalized01 >= 0.8 && irm01.primaryDriver === "loss") ||
      irm02.sigma >= 0.6 ||
      irm03.stability < 0.7
    ) {
      return "critical";
    } else if (
      normalized01 >= 0.6 ||
      irm02.sigma >= 0.5 ||
      irm03.stability < 0.8
    ) {
      return "warning";
    } else if (
      irm02.sigma >= 0.4 ||
      irm03.stability < 0.85
    ) {
      return "caution";
    } else {
      return "stable";
    }
  };

  const judgment = getJudgment();

  const getJudgmentColor = () => {
    switch (judgment) {
      case "critical": return "border-red-500/50 bg-red-500/10 text-red-400";
      case "warning": return "border-orange-500/50 bg-orange-500/10 text-orange-400";
      case "caution": return "border-amber-500/50 bg-amber-500/10 text-amber-400";
      default: return "border-green-500/50 bg-green-500/10 text-green-400";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">📊</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400">{t.subtitle}</p>
        </div>

        {/* Locked Notice */}
        <div className="rounded-2xl border border-green-500/50 bg-green-500/10 p-6 mb-8 text-center">
          <div className="text-green-400 font-medium mb-1">{t.locked}</div>
          <div className="text-sm text-slate-400">{t.lockedDesc}</div>
        </div>

        {/* Comprehensive Judgment */}
        <div className={`rounded-2xl border-2 p-8 mb-8 ${getJudgmentColor()}`}>
          <h2 className="text-2xl font-light mb-4 text-center">{t.comprehensiveJudgment}</h2>
          <div className="text-center mb-6">
            <div className="text-4xl font-bold mb-2">
              {t.judgmentLogic[judgment as keyof typeof t.judgmentLogic]}
            </div>
            <p className="text-lg opacity-90">
              {t.judgmentLogic[`${judgment}Desc` as keyof typeof t.judgmentLogic]}
            </p>
          </div>
        </div>

        {/* IRM-01 Summary */}
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-8 mb-6">
          <h3 className="text-xl font-light mb-4">{t.irm01Title}</h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-400 mb-1">{t.primaryDriver}</div>
              <div className="text-2xl font-medium text-cyan-400">
                {drivers[irm01.primaryDriver as keyof typeof drivers]}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">{irm01.primaryScore.toFixed(1)}</div>
              <div className="text-sm text-slate-400">/ 5.0</div>
            </div>
          </div>
        </div>

        {/* IRM-02 Summary */}
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-8 mb-6">
          <h3 className="text-xl font-light mb-4">{t.irm02Title}</h3>
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-400">{t.sigmaIndex}</div>
            <div className="text-3xl font-bold text-purple-400">
              {(irm02.sigma * 100).toFixed(0)}%
            </div>
          </div>
          <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500"
              style={{ width: `${irm02.sigma * 100}%` }}
            />
          </div>
        </div>

        {/* IRM-03 Summary */}
        <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-8 mb-6">
          <h3 className="text-xl font-light mb-4">{t.irm03Title}</h3>
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-400">{t.stabilityIndex}</div>
            <div className="text-3xl font-bold text-green-400">
              {(irm03.stability * 100).toFixed(0)}%
            </div>
          </div>
          <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500"
              style={{ width: `${irm03.stability * 100}%` }}
            />
          </div>
        </div>

        {/* Open Answers */}
        {(openAnswers.goal || openAnswers.urgency) && (
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-8 mb-8">
            <h3 className="text-xl font-light mb-6">{t.openAnswersTitle}</h3>
            
            {openAnswers.goal && (
              <div className="mb-6">
                <div className="text-sm text-slate-400 mb-2">{t.goalLabel}</div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                  {openAnswers.goal}
                </div>
              </div>
            )}
            
            {openAnswers.urgency && (
              <div>
                <div className="text-sm text-slate-400 mb-2">{t.urgencyLabel}</div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                  {openAnswers.urgency}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/connect/homework"
            className="py-4 text-center rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.actions.backToHomework}
          </Link>
          
          <Link
            href="/mirror/cockpit"
            className="py-4 text-center rounded-xl border border-cyan-500/50 hover:bg-cyan-500/10 text-cyan-400 font-medium transition-colors"
          >
            {t.actions.viewCockpit}
          </Link>
          
          <Link
            href="/connect/homework/homework-02"
            className="py-4 text-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium transition-all shadow-lg"
          >
            {t.actions.homework02}
          </Link>
        </div>
      </div>
    </div>
  );
}
