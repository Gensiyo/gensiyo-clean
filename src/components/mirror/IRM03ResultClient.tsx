"use client";
import React from "react";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { getModule } from "@/lib/decision/cockpitBus";

const content = {
  zh: {
    title: "IRM-03 — 认知稳定性",
    subtitle: "检测完成",
    stabilityIndex: "S 稳定指数",
    components: "稳定性成分",
    emotional: "情绪稳定度",
    cognitive: "认知负荷",
    resilience: "弹性/恢复力",
    emotionalDesc: "情绪波动强度",
    cognitiveDesc: "信息处理负荷",
    resilienceDesc: "元认知/自我调整能力",
    calculation: "计算过程",
    interpretation: "结果解读",
    warnings: {
      critical: "🔴 认知系统不稳定",
      warning: "🟠 认知系统需要警惕",
      moderate: "🟡 认知系统基本稳定",
      stable: "✅ 认知系统稳定"
    },
    recommendations: "建议",
    recs: {
      critical: [
        "🔴 立即暂停所有重要决策",
        "🔴 优先恢复情绪稳定性",
        "🔴 减少信息输入，降低认知负荷",
        "🔴 寻求专业支持（心理咨询）",
        "🔴 确保充足休息和恢复时间"
      ],
      warning: [
        "⚠️ 建议暂停不可逆决策",
        "⚠️ 识别并管理压力源",
        "⚠️ 增加休息和恢复时间",
        "⚠️ 简化当前任务列表"
      ],
      moderate: [
        "💡 保持警觉，监控状态变化",
        "💡 维持当前的压力管理策略",
        "💡 适度增加恢复活动"
      ],
      stable: [
        "✅ 认知系统运行良好",
        "✅ 可以正常推进决策",
        "✅ 保持当前的生活节奏"
      ]
    },
    cognitiveImpact: "认知资本影响",
    impactDesc: {
      critical: "极度不稳定的认知状态会导致决策质量严重下降，强烈建议暂停所有重要决策直到恢复。",
      warning: "认知系统处于警戒状态，决策质量可能受到影响，建议谨慎推进。",
      moderate: "认知系统基本稳定，但仍需保持警觉，避免过度承诺。",
      stable: "认知系统稳定，可以有效运作，适合进行重要决策。"
    },
    locked: "✓ 结果已保存到 Cockpit",
    lockedDesc: "此评估已保存到您的决策驾驶舱。",
    retest: "重新检测",
    backMirror: "返回 Mirror",
    viewCockpit: "查看驾驶舱"
  },
  
  en: {
    title: "IRM-03 — Cognitive Stability",
    subtitle: "Assessment Complete",
    stabilityIndex: "S Stability Index",
    components: "Stability Components",
    emotional: "Emotional Stability",
    cognitive: "Cognitive Load",
    resilience: "Resilience",
    emotionalDesc: "Emotional volatility",
    cognitiveDesc: "Information processing load",
    resilienceDesc: "Meta-cognition / Self-adjustment",
    calculation: "Calculation",
    interpretation: "Interpretation",
    warnings: {
      critical: "🔴 Cognitive System Unstable",
      warning: "🟠 Cognitive System Needs Caution",
      moderate: "🟡 Cognitive System Basically Stable",
      stable: "✅ Cognitive System Stable"
    },
    recommendations: "Recommendations",
    recs: {
      critical: [
        "🔴 Immediately pause all important decisions",
        "🔴 Prioritize emotional stability recovery",
        "🔴 Reduce information input, lower cognitive load",
        "🔴 Seek professional support (counseling)",
        "🔴 Ensure adequate rest and recovery time"
      ],
      warning: [
        "⚠️ Recommend pausing irreversible decisions",
        "⚠️ Identify and manage stress sources",
        "⚠️ Increase rest and recovery time",
        "⚠️ Simplify current task list"
      ],
      moderate: [
        "💡 Stay alert, monitor state changes",
        "💡 Maintain current stress management strategies",
        "💡 Moderately increase recovery activities"
      ],
      stable: [
        "✅ Cognitive system functioning well",
        "✅ Can proceed with decisions normally",
        "✅ Maintain current life rhythm"
      ]
    },
    cognitiveImpact: "Cognitive Capital Impact",
    impactDesc: {
      critical: "Extremely unstable cognitive state causes severe decision quality decline. Strongly recommend pausing all important decisions until recovery.",
      warning: "Cognitive system in alert state, decision quality may be affected. Recommend cautious progression.",
      moderate: "Cognitive system basically stable, but vigilance needed. Avoid over-commitment.",
      stable: "Cognitive system stable and can operate effectively. Suitable for important decisions."
    },
    locked: "✓ Result Locked to Cockpit",
    lockedDesc: "This assessment has been saved to your decision cockpit.",
    retest: "Retest",
    backMirror: "Back to Mirror",
    viewCockpit: "View Cockpit"
  },
  
  de: {
    title: "IRM-03 — Kognitive Stabilität",
    subtitle: "Bewertung abgeschlossen",
    stabilityIndex: "S Stabilitätsindex",
    components: "Stabilitätskomponenten",
    emotional: "Emotionale Stabilität",
    cognitive: "Kognitive Belastung",
    resilience: "Resilienz",
    emotionalDesc: "Emotionale Volatilität",
    cognitiveDesc: "Informationsverarbeitungsbelastung",
    resilienceDesc: "Metakognition / Selbstanpassung",
    calculation: "Berechnung",
    interpretation: "Interpretation",
    warnings: {
      critical: "🔴 Kognitives System instabil",
      warning: "🟠 Kognitives System braucht Vorsicht",
      moderate: "🟡 Kognitives System grundsätzlich stabil",
      stable: "✅ Kognitives System stabil"
    },
    recommendations: "Empfehlungen",
    recs: {
      critical: [
        "🔴 Sofort alle wichtigen Entscheidungen pausieren",
        "🔴 Emotionale Stabilität priorisieren",
        "🔴 Informationseingabe reduzieren, kognitive Belastung senken",
        "🔴 Professionelle Unterstützung suchen (Beratung)",
        "🔴 Ausreichende Ruhe- und Erholungszeit sicherstellen"
      ],
      warning: [
        "⚠️ Empfohlen, irreversible Entscheidungen zu pausieren",
        "⚠️ Stressquellen identifizieren und managen",
        "⚠️ Ruhe- und Erholungszeit erhöhen",
        "⚠️ Aktuelle Aufgabenliste vereinfachen"
      ],
      moderate: [
        "💡 Wachsam bleiben, Zustandsänderungen überwachen",
        "💡 Aktuelle Stressmanagementstrategien beibehalten",
        "💡 Erholungsaktivitäten moderat erhöhen"
      ],
      stable: [
        "✅ Kognitives System funktioniert gut",
        "✅ Kann normal mit Entscheidungen fortfahren",
        "✅ Aktuellen Lebensrhythmus beibehalten"
      ]
    },
    cognitiveImpact: "Auswirkung auf kognitives Kapital",
    impactDesc: {
      critical: "Extrem instabiler kognitiver Zustand führt zu schwerem Rückgang der Entscheidungsqualität. Dringend empfohlen, alle wichtigen Entscheidungen bis zur Erholung zu pausieren.",
      warning: "Kognitives System im Alarmzustand, Entscheidungsqualität kann beeinträchtigt sein. Vorsichtiges Vorgehen empfohlen.",
      moderate: "Kognitives System grundsätzlich stabil, aber Wachsamkeit erforderlich. Übermäßige Verpflichtungen vermeiden.",
      stable: "Kognitives System stabil und kann effektiv arbeiten. Geeignet für wichtige Entscheidungen."
    },
    locked: "✓ Ergebnis im Cockpit gespeichert",
    lockedDesc: "Diese Bewertung wurde in Ihrem Entscheidungs-Cockpit gespeichert.",
    retest: "Erneut testen",
    backMirror: "Zurück zu Mirror",
    viewCockpit: "Cockpit ansehen"
  }
};

export default function IRM03ResultClient() {
  const searchParams = useSearchParams();
  const { lang } = useLang();
  const t = content[lang];

  const savedRef = React.useRef(false);
  const [result, setResult] = useState<{
    emotional: number;
    cognitive: number;
    resilience: number;
    stability: number;
    level: "critical" | "warning" | "moderate" | "stable";
  } | null>(null);

  useEffect(() => {
    const module = getModule("irm03");
    if (module?.payload) {
      setResult(module.payload as any);
    } else {
      const stability = parseFloat(searchParams.get("stability") || "0");
      const emotional = parseFloat(searchParams.get("emotional") || "0");
      const cognitive = parseFloat(searchParams.get("cognitive") || "0");
      const resilience = parseFloat(searchParams.get("resilience") || "0");
      
      let level: "critical" | "warning" | "moderate" | "stable" = "stable";
      if (stability < 0.5) level = "critical";
      else if (stability < 0.7) level = "warning";
      else if (stability < 0.85) level = "moderate";
      
      setResult({ emotional, cognitive, resilience, stability, level });
    }
  
    // Save to DB (once only)
    if (!sessionStorage.getItem("irm-03_saved")) {
      sessionStorage.setItem("irm-03_saved", "1");
      fetch("/api/mirror/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: "irm-03",
          riskLevel: null,
          answers: {},
          vector: {},
          topDrivers: [],
          signals: [],
        }),
      }).catch(() => {});
    }
  }, [searchParams]);

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-slate-400">{lang === 'zh' ? '加载结果...' : lang === 'en' ? 'Loading...' : 'Laden...'}</p>
        </div>
      </div>
    );
  }

  const { emotional, cognitive, resilience, stability, level } = result;

  const getColor = () => {
    switch (level) {
      case "critical": return "text-red-400 border-red-500/50 bg-red-500/10";
      case "warning": return "text-orange-400 border-orange-500/50 bg-orange-500/10";
      case "moderate": return "text-amber-400 border-amber-500/50 bg-amber-500/10";
      default: return "text-green-400 border-green-500/50 bg-green-500/10";
    }
  };

  const components = [
    { name: t.emotional, value: emotional, desc: t.emotionalDesc, color: "bg-green-500" },
    { name: t.cognitive, value: cognitive, desc: t.cognitiveDesc, color: "bg-blue-500" },
    { name: t.resilience, value: resilience, desc: t.resilienceDesc, color: "bg-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">●</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400">{t.subtitle}</p>
        </div>

        {/* Locked Notice */}
        <div className="rounded-2xl border border-green-500/50 bg-green-500/10 p-6 mb-8 text-center">
          <div className="text-green-400 font-medium mb-1">{t.locked}</div>
          <div className="text-sm text-slate-400">{t.lockedDesc}</div>
        </div>

        {/* Stability Index */}
        <div className={`rounded-2xl border-2 p-8 mb-8 ${getColor()}`}>
          <div className="text-center">
            <div className="text-sm uppercase tracking-wider mb-2">{t.stabilityIndex}</div>
            <div className="text-6xl font-bold mb-4">
              {(stability * 100).toFixed(0)}%
            </div>
            <div className="text-2xl font-medium">
              {t.warnings[level]}
            </div>
          </div>
        </div>

        {/* Components */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mb-8">
          <h2 className="text-2xl font-light mb-6">{t.components}</h2>
          <div className="space-y-6">
            {components.map((comp, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <div>
                    <div className="text-lg font-medium text-white">{comp.name}</div>
                    <div className="text-sm text-slate-400">{comp.desc}</div>
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {(comp.value * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 ${comp.color}`}
                    style={{ width: `${comp.value * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calculation */}
        <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-8 mb-8">
          <h3 className="text-xl font-light mb-4">{t.calculation}</h3>
          <div className="text-slate-300 font-mono text-sm space-y-2">
            <div>S = (Emotional + Cognitive + Resilience) / 3</div>
            <div>
              S = ({(emotional * 100).toFixed(0)}% + {(cognitive * 100).toFixed(0)}% + {(resilience * 100).toFixed(0)}%) / 3
            </div>
            <div className="text-lg pt-2">
              S = <span className="text-green-400 font-bold">{(stability * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-8 mb-8">
          <h3 className="text-xl font-light mb-6 text-amber-400">{t.recommendations}</h3>
          <div className="space-y-3">
            {t.recs[level].map((rec, i) => (
              <div key={i} className="flex items-start gap-3 text-slate-300">
                <span className="text-lg">•</span>
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cognitive Impact */}
        <div className="rounded-2xl border-2 border-purple-500/50 bg-gradient-to-br from-purple-950/20 to-blue-950/20 p-8 mb-8">
          <h3 className="text-2xl font-light mb-4 text-purple-400">{t.cognitiveImpact}</h3>
          <p className="text-slate-300 leading-relaxed">
            {t.impactDesc[level]}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Link
            href="/mirror/irm-03/check"
            className="flex-1 py-4 text-center rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.retest}
          </Link>
          <Link
            href="/mirror"
            className="flex-1 py-4 text-center rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.backMirror}
          </Link>
          <Link
            href="/cockpit"
            className="flex-1 py-4 text-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium transition-all shadow-lg"
          >
            {t.viewCockpit}
          </Link>
        </div>
      </div>
    </div>
  );
}
