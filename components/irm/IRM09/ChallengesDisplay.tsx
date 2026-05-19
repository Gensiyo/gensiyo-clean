// src/components/irm/IRM09/ChallengesDisplay.tsx
"use client";

import type { DecisionChallenge } from "@/lib/irm09/types";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

interface ChallengesDisplayProps {
  challenges: DecisionChallenge[];
  lang: string;
}

export default function ChallengesDisplay({ challenges, lang }: ChallengesDisplayProps) {
  const getText = () => {
    if (lang === "zh") {
      return {
        title: "决策挑战分析",
        subtitle: "这个问题为什么难？",
        uncertainty: "不确定性",
        stakes: "风险程度",
        interdependence: "相互依赖",
        requiredCapability: "所需能力",
        importance: "重要性",
        examples: "实例",
        antiPatterns: "常见错误",
      };
    }

    if (lang === "de") {
      return {
        title: "Entscheidungs-Herausforderungen",
        subtitle: "Warum ist dieses Problem schwierig?",
        uncertainty: "Unsicherheit",
        stakes: "Risiko",
        interdependence: "Abhängigkeiten",
        requiredCapability: "Erforderliche Fähigkeit",
        importance: "Wichtigkeit",
        examples: "Beispiele",
        antiPatterns: "Häufige Fehler",
      };
    }

    return {
      title: "Decision Challenges",
      subtitle: "Why is this problem difficult?",
      uncertainty: "Uncertainty",
      stakes: "Stakes",
      interdependence: "Interdependence",
      requiredCapability: "Required Capability",
      importance: "Importance",
      examples: "Examples",
      antiPatterns: "Common Mistakes",
    };
  };

  const t = getText();

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-light mb-2">{t.title}</h2>
      <p className="text-slate-400 mb-6">{t.subtitle}</p>

      <div className="space-y-6">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            {/* Challenge Description */}
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-slate-200 mb-3">{challenge.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <MetricBar label={t.uncertainty} value={challenge.uncertaintyLevel} color="amber" />
                  <MetricBar label={t.stakes} value={challenge.stakesLevel} color="red" />
                  <MetricBar label={t.interdependence} value={challenge.interdependenceLevel} color="blue" />
                </div>

                {/* Required Capability */}
                <div className="flex items-center justify-between mb-4 p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">{t.requiredCapability}</div>
                    <div className="text-sm font-medium text-cyan-400">
                      {challenge.requiredCapability.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 mb-1">{t.importance}</div>
                    <div className="text-lg font-medium text-cyan-400">
                      {(challenge.importance * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                {/* Examples */}
                {challenge.examples.length > 0 && (
                  <div className="mb-3">
                    <div className="text-xs font-medium text-slate-400 mb-2">{t.examples}:</div>
                    <ul className="space-y-1">
                      {challenge.examples.map((example, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Anti-patterns */}
                {challenge.antiPatterns.length > 0 && (
                  <div>
                    <div className="text-xs font-medium text-slate-400 mb-2">{t.antiPatterns}:</div>
                    <ul className="space-y-1">
                      {challenge.antiPatterns.map((pattern, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <XCircle className="w-3 h-3 text-red-400 mt-0.5 flex-shrink-0" />
                          {pattern}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  const colorClasses = {
    amber: "bg-amber-500",
    red: "bg-red-500",
    blue: "bg-blue-500",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-slate-400">{label}</div>
        <div className="text-xs font-medium">{(value * 100).toFixed(0)}%</div>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}
          style={{ width: `${value * 100}%` }}
        />
      </div>
    </div>
  );
}

