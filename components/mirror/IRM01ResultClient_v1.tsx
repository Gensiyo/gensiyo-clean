"use client";
import React from "react";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { mirrorIRM01, type IRM01Driver, type IRM01Level } from "@/lib/mirror/irm01Content";
import { getModule } from "@/lib/decision/cockpitBus";

const content = {
  zh: {
    completed: "检测完成",
    distribution: "驱动力分布",
    recommendations: "建议",
    cognitiveImpact: "认知资本影响预测",
    impactDesc: "如果按当前驱动力",
    impactLevel: "在",
    impactAction: "层级做出决策：",
    expectedLoss: {
      critical: "📉 预期认知资本损失：-60% 至 -80%",
      high: "📉 预期认知资本损失：-40% 至 -60%",
      medium: "📊 预期认知资本波动：±20% 至 ±40%",
      low: "📈 认知资本保持健康，可持续决策"
    },
    recs: {
      critical: [
        "🔴 强制暂停 72-168 小时",
        "🔴 进行 Pre-mortem 分析（假设已失败）",
        "🔴 设计至少 3 个 Exit 路径",
        "🔴 启动 Red Team 质疑",
        "🔴 分阶段承诺，避免一次性决策"
      ],
      high: [
        "⚠️ 建议暂停 48 小时",
        "⚠️ 评估最坏情况的认知成本",
        "⚠️ 设计 2 个备选方案",
        "⚠️ 寻求外部视角"
      ],
      medium: [
        "💡 建议等待 24 小时",
        "💡 列出决策的可逆性边界",
        "💡 确认至少 1 个 Exit 路径"
      ],
      low: [
        "✅ 认知资本状态健康",
        "✅ 可以继续推进决策",
        "✅ 保持对边界的觉察"
      ]
    },
    retest: "重新检测",
    viewCockpit: "查看驾驶舱"
  },
  
  en: {
    completed: "Assessment Complete",
    distribution: "Driver Distribution",
    recommendations: "Recommendations",
    cognitiveImpact: "Cognitive Capital Impact Forecast",
    impactDesc: "If deciding with current driver",
    impactLevel: "at",
    impactAction: "level:",
    expectedLoss: {
      critical: "📉 Expected cognitive capital loss: -60% to -80%",
      high: "📉 Expected cognitive capital loss: -40% to -60%",
      medium: "📊 Expected cognitive capital fluctuation: ±20% to ±40%",
      low: "📈 Cognitive capital remains healthy, sustainable decisions"
    },
    recs: {
      critical: [
        "🔴 Mandatory pause 72-168 hours",
        "🔴 Conduct Pre-mortem analysis (assume failure)",
        "🔴 Design at least 3 exit paths",
        "🔴 Activate Red Team challenge",
        "🔴 Phased commitment, avoid all-in decisions"
      ],
      high: [
        "⚠️ Recommended pause 48 hours",
        "⚠️ Assess worst-case cognitive cost",
        "⚠️ Design 2 backup plans",
        "⚠️ Seek external perspective"
      ],
      medium: [
        "💡 Recommended wait 24 hours",
        "💡 List reversibility boundaries",
        "💡 Confirm at least 1 exit path"
      ],
      low: [
        "✅ Cognitive capital state healthy",
        "✅ Can proceed with decision",
        "✅ Maintain boundary awareness"
      ]
    },
    retest: "Retest",
    viewCockpit: "View Cockpit"
  },
  
  de: {
    completed: "Bewertung abgeschlossen",
    distribution: "Treiberverteilung",
    recommendations: "Empfehlungen",
    cognitiveImpact: "Prognose der Auswirkungen auf kognitives Kapital",
    impactDesc: "Bei Entscheidung mit aktuellem Treiber",
    impactLevel: "auf",
    impactAction: "Ebene:",
    expectedLoss: {
      critical: "📉 Erwarteter kognitiver Kapitalverlust: -60% bis -80%",
      high: "📉 Erwarteter kognitiver Kapitalverlust: -40% bis -60%",
      medium: "📊 Erwartete kognitive Kapitalschwankung: ±20% bis ±40%",
      low: "📈 Kognitives Kapital bleibt gesund, nachhaltige Entscheidungen"
    },
    recs: {
      critical: [
        "🔴 Zwangspause 72-168 Stunden",
        "🔴 Pre-mortem-Analyse durchführen (Misserfolg annehmen)",
        "🔴 Mindestens 3 Ausstiegspfade entwerfen",
        "🔴 Red Team Herausforderung aktivieren",
        "🔴 Phasenweise Verpflichtung, All-in vermeiden"
      ],
      high: [
        "⚠️ Empfohlene Pause 48 Stunden",
        "⚠️ Worst-Case-Kognitive Kosten bewerten",
        "⚠️ 2 Backup-Pläne entwerfen",
        "⚠️ Externe Perspektive suchen"
      ],
      medium: [
        "💡 Empfohlene Wartezeit 24 Stunden",
        "💡 Reversibilitätsgrenzen auflisten",
        "💡 Mindestens 1 Ausstiegspfad bestätigen"
      ],
      low: [
        "✅ Kognitiver Kapitalzustand gesund",
        "✅ Kann mit Entscheidung fortfahren",
        "✅ Grenzbewusstsein aufrechterhalten"
      ]
    },
    retest: "Erneut testen",
    viewCockpit: "Cockpit ansehen"
  }
};

export default function IRM01ResultClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang } = useLang();
  const t = content[lang];
  const irm = mirrorIRM01[lang];

  const savedRef = React.useRef(false);
  const [result, setResult] = useState<{
    primaryDriver: IRM01Driver;
    primaryScore: number;
    level: IRM01Level;
    intensity: "low" | "medium" | "high" | "critical";
    scores: Record<IRM01Driver, number>;
  } | null>(null);

  useEffect(() => {
    const module = getModule("irm01");
    let payload: any = null;
    if (module?.payload) {
      payload = module.payload;
      setResult(payload);
    } else {
      const driver = searchParams.get("driver") as IRM01Driver;
      const level = searchParams.get("level") as IRM01Level;
      const intensity = searchParams.get("intensity") as "low" | "medium" | "high" | "critical";
      if (driver && level && intensity) {
        payload = {
          primaryDriver: driver,
          primaryScore: 4,
          level,
          intensity,
          scores: { gain: 3, loss: 4, social: 3, authority: 2, curiosity: 3, habit: 2 }
        };
        setResult(payload);
      }
    }
    // Save to DB (once only)
    if (payload && !savedRef.current) {
      savedRef.current = true;
      fetch("/api/mirror/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: "irm-01",
          riskLevel: payload.intensity ?? null,
          answers: payload.scores ?? {},
          vector: { primaryDriver: payload.primaryDriver, level: payload.level },
          topDrivers: [payload.primaryDriver],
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
          <p className="text-slate-400">{lang === 'zh' ? '加载结果...' : lang === 'en' ? 'Loading results...' : 'Ergebnisse laden...'}</p>
        </div>
      </div>
    );
  }

  const { primaryDriver, primaryScore, level, intensity, scores } = result;
  
  const normalizedScore = (primaryScore - 1) / 4;
  const percentage = Math.round(normalizedScore * 100);

  const getRiskColor = () => {
    switch (intensity) {
      case "critical": return "text-red-400 border-red-500/50 bg-red-500/10";
      case "high": return "text-orange-400 border-orange-500/50 bg-orange-500/10";
      case "medium": return "text-amber-400 border-amber-500/50 bg-amber-500/10";
      default: return "text-green-400 border-green-500/50 bg-green-500/10";
    }
  };

  const validDrivers: IRM01Driver[] = ["gain", "loss", "social", "authority", "curiosity", "habit"];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">○</div>
          <h1 className="text-3xl font-light mb-2">{irm.title}</h1>
          <p className="text-slate-400">{t.completed}</p>
        </div>

        <div className={`rounded-2xl border-2 p-8 mb-8 ${getRiskColor()}`}>
          <div className="text-center">
            <div className="text-sm uppercase tracking-wider mb-2">{irm.riskLevel}</div>
            <div className="text-4xl font-bold mb-4">
              {irm.riskLevels[intensity]}
            </div>
            <div className="text-lg opacity-90">
              {lang === 'zh' ? '层级: ' : lang === 'en' ? 'Level: ' : 'Ebene: '}{irm.levels[level].name}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mb-8">
          <h2 className="text-2xl font-light mb-6 text-center">{irm.primaryDriver}</h2>
          
          <div className="flex items-center gap-6 mb-6">
            <div className="flex-1">
              <div className="text-3xl font-medium text-cyan-400 mb-2">
                {irm.drivers[primaryDriver].name}
              </div>
              <p className="text-slate-300">
                {irm.drivers[primaryDriver].reason}
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-1">
                {primaryScore.toFixed(1)}
              </div>
              <div className="text-sm text-slate-400">/ 5.0</div>
            </div>
          </div>

          <div className="relative h-4 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-400 mt-2">
            <span>0%</span>
            <span>{percentage}%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 mb-8">
          <h3 className="text-xl font-light mb-6">{t.distribution}</h3>
          <div className="space-y-4">
            {validDrivers
              .map(driver => ({ driver, score: scores[driver] || 0 }))
              .sort((a, b) => b.score - a.score)
              .map(({ driver, score }) => {
                const normalized = ((score - 1) / 4) * 100;
                const isPrimary = driver === primaryDriver;
                return (
                  <div key={driver} className={`${isPrimary ? 'opacity-100' : 'opacity-60'}`}>
                    <div className="flex justify-between mb-2">
                      <span className={`text-sm ${isPrimary ? 'font-medium text-white' : 'text-slate-400'}`}>
                        {isPrimary && "👑 "}
                        {irm.drivers[driver].name}
                      </span>
                      <span className="text-sm text-slate-400">{score.toFixed(1)}</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`absolute inset-y-0 left-0 ${isPrimary ? 'bg-cyan-500' : 'bg-slate-600'}`}
                        style={{ width: `${normalized}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-8 mb-8">
          <h3 className="text-xl font-light mb-6 text-amber-400">{t.recommendations}</h3>
          <div className="space-y-3">
            {t.recs[intensity].map((rec, i) => (
              <div key={i} className="flex items-start gap-3 text-slate-300">
                <span className="text-lg">•</span>
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-2 border-purple-500/50 bg-gradient-to-br from-purple-950/20 to-blue-950/20 p-8 mb-8">
          <h3 className="text-2xl font-light mb-4 text-purple-400">{t.cognitiveImpact}</h3>
          <div className="space-y-4 text-slate-300">
            <p>
              {t.impactDesc} <span className="text-white font-medium">"{irm.drivers[primaryDriver].name}"</span> {t.impactLevel} <span className="text-white font-medium">{irm.levels[level].name}</span> {t.impactAction}
            </p>
            <div className={`font-medium text-lg ${
              intensity === 'critical' ? 'text-red-400' :
              intensity === 'high' ? 'text-orange-400' :
              intensity === 'medium' ? 'text-amber-400' :
              'text-green-400'
            }`}>
              {t.expectedLoss[intensity]}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/mirror/irm-01/check"
            className="flex-1 py-4 text-center rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {t.retest}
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
