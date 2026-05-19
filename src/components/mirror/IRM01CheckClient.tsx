"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { mirrorIRM01, type IRM01Driver, type IRM01Level } from "@/lib/mirror/irm01Content";
import { upsertModule } from "@/lib/decision/cockpitBus";

const uiText = {
  zh: {
    levelLabel: "层级:",
    answeredLabel: "已回答:",
    scaleMin: "完全不符合",
    scaleMax: "完全符合",
    reselect: "重新选择层级",
    submitPartial: "查看结果"
  },
  en: {
    levelLabel: "Level:",
    answeredLabel: "Answered:",
    scaleMin: "Strongly Disagree",
    scaleMax: "Strongly Agree",
    reselect: "Reselect Level",
    submitPartial: "See Result"
  },
  de: {
    levelLabel: "Ebene:",
    answeredLabel: "Beantwortet:",
    scaleMin: "Stimme gar nicht zu",
    scaleMax: "Stimme voll zu",
    reselect: "Ebene neu wählen",
    submitPartial: "Ergebnis ansehen"
  }
};

export default function IRM01CheckClient() {
  const router = useRouter();
  const { lang } = useLang();
  const t = mirrorIRM01[lang];
  const ui = uiText[lang];

  const [level, setLevel] = useState<IRM01Level | null>(null);
  const [scores, setScores] = useState<Record<IRM01Driver, number>>({
    gain: 3,
    loss: 3,
    social: 3,
    authority: 3,
    curiosity: 3,
    habit: 3,
  });
  const [answered, setAnswered] = useState<Set<IRM01Driver>>(new Set());

  const handleScore = (driver: IRM01Driver, score: number) => {
    setScores({ ...scores, [driver]: score });
    setAnswered(new Set([...answered, driver]));
  };

  const allAnswered = answered.size === 6;

  const handleSubmit = () => {
    if (!level || !allAnswered) return;

    const entries = Object.entries(scores) as [IRM01Driver, number][];
    const sorted = entries.sort((a, b) => b[1] - a[1]);
    const primaryDriver = sorted[0][0];
    const primaryScore = sorted[0][1];

    const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / 6;
    let intensity: "low" | "medium" | "high" | "critical" = "low";

    const normalized = (primaryScore - 1) / 4;

    if (normalized >= 0.8 && level === "macro") {
      intensity = "critical";
    } else if (normalized >= 0.8) {
      intensity = "high";
    } else if (normalized >= 0.6) {
      intensity = "medium";
    } else {
      intensity = "low";
    }

    upsertModule("irm01", {
      locked: true,
      payload: {
        primaryDriver,
        primaryScore,
        scores,
        level,
        intensity,
      },
    });

    router.push(`/mirror/irm-01/result?driver=${primaryDriver}&level=${level}&intensity=${intensity}`);
  };

  if (!level) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">○</div>
            <h1 className="text-3xl font-light mb-4">{t.selectLevel}</h1>
            <p className="text-slate-400">
              {lang === 'zh' ? '选择你正在面对的决策层级' : 
               lang === 'en' ? 'Select the decision level you are facing' :
               'Wählen Sie die Entscheidungsebene, mit der Sie konfrontiert sind'}
            </p>
          </div>

          <div className="space-y-6">
            {(["micro", "meso", "macro"] as IRM01Level[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevel(lvl)}
                className="w-full text-left rounded-2xl border-2 border-white/10 hover:border-blue-500/50 bg-white/5 hover:bg-blue-500/10 p-8 transition-all"
              >
                <h3 className="text-2xl font-medium mb-3 text-white">
                  {t.levels[lvl].name}
                </h3>
                <p className="text-cyan-400 mb-3">{t.levels[lvl].desc}</p>
                <p className="text-sm text-slate-400">{t.levels[lvl].examples}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 pb-20">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">○</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400 mb-4">{t.subtitle}</p>
          
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50">
            <span className="text-sm text-slate-300">{ui.levelLabel}</span>
            <span className="text-lg font-medium text-white">{t.levels[level].name}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mt-4 ml-4">
            <span className="text-sm text-slate-400">{ui.answeredLabel}</span>
            <span className={`text-lg font-medium ${allAnswered ? 'text-green-400' : 'text-cyan-400'}`}>
              {answered.size}/6
            </span>
            {allAnswered && <span className="text-green-400">✓</span>}
          </div>
        </div>

        <div className="space-y-8">
          {t.questions.map((q, idx) => {
            const isAnswered = answered.has(q.id);
            return (
              <div 
                key={q.id} 
                className={`rounded-2xl border-2 p-6 transition-all ${
                  isAnswered 
                    ? 'border-blue-500/50 bg-blue-500/10' 
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">
                      <span className="text-blue-400 font-medium">{idx + 1}.</span> {q.text}
                    </h3>
                    <p className="text-sm text-slate-400 italic">
                      {q.context[level]}
                    </p>
                  </div>
                  {isAnswered && <span className="text-2xl text-green-400 ml-4">✓</span>}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>{ui.scaleMin}</span>
                    <span>{ui.scaleMax}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(score => (
                      <button
                        key={score}
                        onClick={() => handleScore(q.id, score)}
                        className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                          scores[q.id] === score
                            ? "border-blue-500 bg-blue-500/30 text-white scale-105 shadow-lg"
                            : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => {
              setLevel(null);
              setAnswered(new Set());
            }}
            className="flex-1 py-4 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {ui.reselect}
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`flex-1 py-4 rounded-xl text-white text-lg font-medium transition-all ${
              allAnswered
                ? "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg cursor-pointer"
                : "bg-slate-700 cursor-not-allowed opacity-50"
            }`}
          >
            {allAnswered ? t.submit : `${ui.submitPartial} (${answered.size}/6)`}
          </button>
        </div>
      </div>
    </div>
  );
}
