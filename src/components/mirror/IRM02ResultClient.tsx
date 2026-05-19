"use client";
import React from "react";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { getModule } from "@/lib/decision/cockpitBus";

const content = {
  zh: {
    title: "IRM-02 — 环境扭曲",
    subtitle: "检测完成",
    sigmaScore: "Σ 扭曲指数",
    components: "扭曲成分",
    complexity: "复杂度",
    pressure: "压力",
    uncertainty: "不确定性",
    complexityDesc: "事件数量 / 相关变量数量",
    pressureDesc: "时间 / 资源压力",
    uncertaintyDesc: "信息不完整 / 冲突程度",
    calculation: "计算过程",
    interpretation: "结果解读",
    warnings: {
      extreme: "🔴 环境扭曲极高",
      high: "🟠 扭曲较高",
      moderate: "🟡 扭曲中等",
      low: "✅ 扭曲可控"
    },
    recommendations: "建议",
    recs: {
      extreme: [
        "🔴 立即暂停所有不可逆决策",
        "🔴 简化决策环境（减少变量）",
        "🔴 延长决策时间线",
        "🔴 寻求外部支持和资源",
        "🔴 等待环境稳定后再决策"
      ],
      high: [
        "⚠️ 谨慎推进重要决策",
        "⚠️ 识别并隔离关键变量",
        "⚠️ 增加缓冲时间",
        "⚠️ 建立信息验证机制"
      ],
      moderate: [
        "💡 保持警觉，监控变化",
        "💡 准备应对预案",
        "💡 定期重新评估环境"
      ],
      low: [
        "✅ 环境相对稳定",
        "✅ 可以正常推进决策",
        "✅ 保持对变化的敏感度"
      ]
    },
    cognitiveImpact: "认知资本影响",
    impactDesc: {
      extreme: "极高的环境扭曲会严重消耗认知资源，强烈建议暂停重大决策。",
      high: "高度扭曲环境增加决策风险，需要额外的认知资源投入。",
      moderate: "中度扭曲需要保持警觉，适度增加决策准备时间。",
      low: "环境扭曲在可控范围内，认知资本可以有效运作。"
    },
    locked: "✓ 结果已保存到 Cockpit",
    lockedDesc: "此评估已保存到您的决策驾驶舱。",
    retest: "重新检测",
    backMirror: "返回 Mirror",
    viewCockpit: "查看驾驶舱"
  },
  
  en: {
    title: "IRM-02 — Environmental Distortion",
    subtitle: "Assessment Complete",
    sigmaScore: "Σ Distortion Index",
    components: "Distortion Components",
    complexity: "Complexity",
    pressure: "Pressure",
    uncertainty: "Uncertainty",
    complexityDesc: "Event count / Related variables",
    pressureDesc: "Time / Resource pressure",
    uncertaintyDesc: "Information incompleteness / Conflicts",
    calculation: "Calculation",
    interpretation: "Interpretation",
    warnings: {
      extreme: "🔴 Extreme Environmental Distortion",
      high: "🟠 High Distortion",
      moderate: "🟡 Moderate Distortion",
      low: "✅ Controllable Distortion"
    },
    recommendations: "Recommendations",
    recs: {
      extreme: [
        "🔴 Immediately pause all irreversible decisions",
        "🔴 Simplify decision environment (reduce variables)",
        "🔴 Extend decision timeline",
        "🔴 Seek external support and resources",
        "🔴 Wait for environment to stabilize"
      ],
      high: [
        "⚠️ Proceed cautiously with important decisions",
        "⚠️ Identify and isolate key variables",
        "⚠️ Add buffer time",
        "⚠️ Establish information verification mechanisms"
      ],
      moderate: [
        "💡 Stay alert, monitor changes",
        "💡 Prepare contingency plans",
        "💡 Regularly reassess environment"
      ],
      low: [
        "✅ Environment relatively stable",
        "✅ Can proceed with decisions normally",
        "✅ Maintain sensitivity to changes"
      ]
    },
    cognitiveImpact: "Cognitive Capital Impact",
    impactDesc: {
      extreme: "Extreme environmental distortion severely drains cognitive resources. Strongly recommend pausing major decisions.",
      high: "High distortion increases decision risk, requiring additional cognitive resource investment.",
      moderate: "Moderate distortion requires vigilance and moderately increased decision preparation time.",
      low: "Environmental distortion within controllable range. Cognitive capital can operate effectively."
    },
    locked: "✓ Result Locked to Cockpit",
    lockedDesc: "This assessment has been saved to your decision cockpit.",
    retest: "Retest",
    backMirror: "Back to Mirror",
    viewCockpit: "View Cockpit"
  },
  
  de: {
    title: "IRM-02 — Umgebungsverzerrung",
    subtitle: "Bewertung abgeschlossen",
    sigmaScore: "Σ Verzerrungsindex",
    components: "Verzerrungskomponenten",
    complexity: "Komplexität",
    pressure: "Druck",
    uncertainty: "Unsicherheit",
    complexityDesc: "Ereignisanzahl / Verwandte Variablen",
    pressureDesc: "Zeit- / Ressourcendruck",
    uncertaintyDesc: "Informationsunvollständigkeit / Konflikte",
    calculation: "Berechnung",
    interpretation: "Interpretation",
    warnings: {
      extreme: "🔴 Extreme Umgebungsverzerrung",
      high: "🟠 Hohe Verzerrung",
      moderate: "🟡 Mittlere Verzerrung",
      low: "✅ Kontrollierbare Verzerrung"
    },
    recommendations: "Empfehlungen",
    recs: {
      extreme: [
        "🔴 Sofort alle irreversiblen Entscheidungen pausieren",
        "🔴 Entscheidungsumgebung vereinfachen (Variablen reduzieren)",
        "🔴 Entscheidungszeitrahmen verlängern",
        "🔴 Externe Unterstützung und Ressourcen suchen",
        "🔴 Auf Umgebungsstabilisierung warten"
      ],
      high: [
        "⚠️ Vorsichtig bei wichtigen Entscheidungen vorgehen",
        "⚠️ Schlüsselvariablen identifizieren und isolieren",
        "⚠️ Pufferzeit hinzufügen",
        "⚠️ Informationsverifizierungsmechanismen einrichten"
      ],
      moderate: [
        "💡 Wachsam bleiben, Änderungen überwachen",
        "💡 Notfallpläne vorbereiten",
        "💡 Umgebung regelmäßig neu bewerten"
      ],
      low: [
        "✅ Umgebung relativ stabil",
        "✅ Kann normal mit Entscheidungen fortfahren",
        "✅ Sensibilität für Änderungen beibehalten"
      ]
    },
    cognitiveImpact: "Auswirkung auf kognitives Kapital",
    impactDesc: {
      extreme: "Extreme Umgebungsverzerrung erschöpft kognitive Ressourcen stark. Dringend empfohlen, große Entscheidungen zu pausieren.",
      high: "Hohe Verzerrung erhöht Entscheidungsrisiko und erfordert zusätzliche kognitive Ressourcen.",
      moderate: "Mittlere Verzerrung erfordert Wachsamkeit und moderat erhöhte Entscheidungsvorbereitungszeit.",
      low: "Umgebungsverzerrung im kontrollierbaren Bereich. Kognitives Kapital kann effektiv arbeiten."
    },
    locked: "✓ Ergebnis im Cockpit gespeichert",
    lockedDesc: "Diese Bewertung wurde in Ihrem Entscheidungs-Cockpit gespeichert.",
    retest: "Erneut testen",
    backMirror: "Zurück zu Mirror",
    viewCockpit: "Cockpit ansehen"
  }
};

export default function IRM02ResultClient() {
  const searchParams = useSearchParams();
  const { lang } = useLang();
  const t = content[lang];

  const savedRef = React.useRef(false);
  const [result, setResult] = useState<{
    complexity: number;
    pressure: number;
    uncertainty: number;
    sigma: number;
    level: "low" | "moderate" | "high" | "extreme";
  } | null>(null);

  useEffect(() => {
    const module = getModule("irm02");
    if (module?.payload) {
      setResult(module.payload as any);
    } else {
      const sigma = parseFloat(searchParams.get("sigma") || "0");
      const complexity = parseFloat(searchParams.get("complexity") || "0");
      const pressure = parseFloat(searchParams.get("pressure") || "0");
      const uncertainty = parseFloat(searchParams.get("uncertainty") || "0");
      
      let level: "low" | "moderate" | "high" | "extreme" = "low";
      if (sigma >= 0.8) level = "extreme";
      else if (sigma >= 0.6) level = "high";
      else if (sigma >= 0.4) level = "moderate";
      
      setResult({ complexity, pressure, uncertainty, sigma, level });
    }
  
    // Save to DB (once only)
    if (!sessionStorage.getItem("irm-02_saved")) {
      sessionStorage.setItem("irm-02_saved", "1");
      fetch("/api/mirror/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: "irm-02",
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

  const { complexity, pressure, uncertainty, sigma, level } = result;

  const getColor = () => {
    switch (level) {
      case "extreme": return "text-red-400 border-red-500/50 bg-red-500/10";
      case "high": return "text-orange-400 border-orange-500/50 bg-orange-500/10";
      case "moderate": return "text-amber-400 border-amber-500/50 bg-amber-500/10";
      default: return "text-green-400 border-green-500/50 bg-green-500/10";
    }
  };

  const components = [
    { name: t.complexity, value: complexity, desc: t.complexityDesc, color: "bg-cyan-500" },
    { name: t.pressure, value: pressure, desc: t.pressureDesc, color: "bg-purple-500" },
    { name: t.uncertainty, value: uncertainty, desc: t.uncertaintyDesc, color: "bg-pink-500" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">⟳</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400">{t.subtitle}</p>
        </div>

        {/* Locked Notice */}
        <div className="rounded-2xl border border-green-500/50 bg-green-500/10 p-6 mb-8 text-center">
          <div className="text-green-400 font-medium mb-1">{t.locked}</div>
          <div className="text-sm text-slate-400">{t.lockedDesc}</div>
        </div>

        {/* Sigma Score */}
        <div className={`rounded-2xl border-2 p-8 mb-8 ${getColor()}`}>
          <div className="text-center">
            <div className="text-sm uppercase tracking-wider mb-2">{t.sigmaScore}</div>
            <div className="text-6xl font-bold mb-4">
              {(sigma * 100).toFixed(0)}%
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
            <div>Σ = (Complexity + Pressure + Uncertainty) / 3</div>
            <div>
              Σ = ({(complexity * 100).toFixed(0)}% + {(pressure * 100).toFixed(0)}% + {(uncertainty * 100).toFixed(0)}%) / 3
            </div>
            <div className="text-lg pt-2">
              Σ = <span className="text-cyan-400 font-bold">{(sigma * 100).toFixed(0)}%</span>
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
            href="/mirror/irm-02/check"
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
