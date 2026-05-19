"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { mirrorIRM03Content } from "@/lib/mirror/irm03Content";
import { upsertModule } from "@/lib/decision/cockpitBus";

const uiText = {
  zh: {
    scaleMin: "非常不稳定",
    scaleMax: "非常稳定",
    cognitiveScaleMin: "负荷极高",
    cognitiveScaleMax: "负荷极低",
    submit: "查看结果"
  },
  en: {
    scaleMin: "Very Unstable",
    scaleMax: "Very Stable",
    cognitiveScaleMin: "Very High Load",
    cognitiveScaleMax: "Very Low Load",
    submit: "See Result"
  },
  de: {
    scaleMin: "Sehr instabil",
    scaleMax: "Sehr stabil",
    cognitiveScaleMin: "Sehr hohe Belastung",
    cognitiveScaleMax: "Sehr niedrige Belastung",
    submit: "Ergebnis ansehen"
  }
};

export default function IRM03CheckClient() {
  const router = useRouter();
  const { lang } = useLang();
  const t = mirrorIRM03Content[lang];
  const ui = uiText[lang];

  const [scores, setScores] = useState<Record<string,number|null>>({});

  const handleSubmit = () => {
    // Normalize to 0-1 (emotional and resilience: higher is better)
    // Cognitive: inverse (5=low load=good, 1=high load=bad)
    const emotional = scores.emotional / 5;
    const cognitive = (6 - scores.cognitive) / 5;  // Inverted
    const resilience = scores.resilience / 5;
    
    const stability = (emotional + cognitive + resilience) / 3;
    
    let level: "critical" | "warning" | "moderate" | "stable" = "stable";
    if (stability < 0.5) level = "critical";
    else if (stability < 0.7) level = "warning";
    else if (stability < 0.85) level = "moderate";

    upsertModule("irm03", {
      locked: true,
      payload: {
        emotional,
        cognitive,
        resilience,
        stability,
        level
      }
    });

    router.push(`/mirror/irm-03/result?stability=${stability}&emotional=${emotional}&cognitive=${cognitive}&resilience=${resilience}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 pb-20">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">●</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400 mb-4">{t.subtitle}</p>
        </div>

        <div className="space-y-8">
          {/* Emotional */}
          <div className="rounded-2xl border-2 border-green-500/50 bg-green-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-green-400 font-medium">1.</span> {t.questions.emotional}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.emotional}
            </p>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>{ui.scaleMin}</span>
                <span>{ui.scaleMax}</span>
              </div>
              
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(score => (
                  <button
                    key={score}
                    onClick={() => setScores({ ...scores, emotional: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.emotional === score
                        ? "border-green-500 bg-green-500/30 text-white scale-105"
                        : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cognitive */}
          <div className="rounded-2xl border-2 border-blue-500/50 bg-blue-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-blue-400 font-medium">2.</span> {t.questions.cognitive}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.cognitive}
            </p>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>{ui.cognitiveScaleMin}</span>
                <span>{ui.cognitiveScaleMax}</span>
              </div>
              
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(score => (
                  <button
                    key={score}
                    onClick={() => setScores({ ...scores, cognitive: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.cognitive === score
                        ? "border-blue-500 bg-blue-500/30 text-white scale-105"
                        : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Resilience */}
          <div className="rounded-2xl border-2 border-purple-500/50 bg-purple-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-purple-400 font-medium">3.</span> {t.questions.resilience}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.resilience}
            </p>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>{ui.scaleMin}</span>
                <span>{ui.scaleMax}</span>
              </div>
              
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(score => (
                  <button
                    key={score}
                    onClick={() => setScores({ ...scores, resilience: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.resilience === score
                        ? "border-purple-500 bg-purple-500/30 text-white scale-105"
                        : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            disabled={scores.emotional == null || scores.cognitive == null || scores.resilience == null}
            onClick={handleSubmit}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg font-medium transition-all shadow-lg"
          >
            {ui.submit}
          </button>
        </div>
      </div>
    </div>
  );
}
