"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { mirrorIRM02Content } from "@/lib/mirror/irm02Content";
import { upsertModule } from "@/lib/decision/cockpitBus";

type IRM02Level = "micro" | "meso" | "macro";

const uiText = {
  zh: {
    selectLevel: "选择决策层级",
    selectLevelDesc: "选择你正在面对的决策层级",
    levelLabel: "层级:",
    complexity: "复杂度",
    pressure: "压力",
    uncertainty: "不确定性",
    scaleMin: "完全不符合",
    scaleMax: "完全符合",
    reselect: "重新选择层级",
    submit: "查看结果",
    questions: {
      complexity: "环境有多复杂？信息量、利益相关方、系统层级都在增加。",
      pressure: "外部压力有多强？来自时间、他人期待或竞争环境的压迫感。",
      uncertainty: "不确定性有多高？结果不可预测，信息不完整。"
    },
    descriptions: {
      complexity: "评估你所面临的决策环境的复杂程度。",
      pressure: "评估你感受到的来自外部的压力强度。",
      uncertainty: "评估结果和信息的不确定程度。"
    },
    levels: {
      micro: {
        name: "Micro - 个人层面",
        desc: "可修正，影响范围小",
        examples: "例：养宠物、换工作、学习新技能"
      },
      meso: {
        name: "Meso - 组织/关系层面",
        desc: "难撤回，影响他人",
        examples: "例：创业、合伙、团队重组、结婚"
      },
      macro: {
        name: "Macro - 系统/制度层面",
        desc: "不可逆，系统性影响",
        examples: "例：政策制定、重大投资、战略转型"
      }
    }
  },
  en: {
    selectLevel: "Select Decision Level",
    selectLevelDesc: "Select the decision level you are facing",
    levelLabel: "Level:",
    complexity: "Complexity",
    pressure: "Pressure",
    uncertainty: "Uncertainty",
    scaleMin: "Strongly Disagree",
    scaleMax: "Strongly Agree",
    reselect: "Reselect Level",
    submit: "See Result",
    questions: {
      complexity: "How complex is the environment? Information volume, stakeholders, system layers are all increasing.",
      pressure: "How strong is external pressure? Time pressure, others' expectations, competitive environment.",
      uncertainty: "How high is uncertainty? Outcomes are unpredictable, information is incomplete."
    },
    descriptions: {
      complexity: "Rate the complexity of the decision environment you are facing.",
      pressure: "Rate the strength of external pressure you are experiencing.",
      uncertainty: "Rate the degree of uncertainty about outcomes and information."
    },
    levels: {
      micro: {
        name: "Micro - Personal",
        desc: "Reversible, small impact",
        examples: "e.g., pet, job change, learning"
      },
      meso: {
        name: "Meso - Organizational",
        desc: "Hard to reverse, affects others",
        examples: "e.g., startup, partnership, restructuring"
      },
      macro: {
        name: "Macro - Systemic",
        desc: "Irreversible, systemic impact",
        examples: "e.g., policy, major investment, transformation"
      }
    }
  },
  de: {
    selectLevel: "Entscheidungsebene wählen",
    selectLevelDesc: "Wählen Sie die Entscheidungsebene, mit der Sie konfrontiert sind",
    levelLabel: "Ebene:",
    complexity: "Komplexität",
    pressure: "Druck",
    uncertainty: "Unsicherheit",
    scaleMin: "Stimme gar nicht zu",
    scaleMax: "Stimme voll zu",
    reselect: "Ebene neu wählen",
    submit: "Ergebnis ansehen",
    questions: {
      complexity: "Wie komplex ist das Umfeld? Informationsvolumen, Stakeholder, Systemebenen nehmen zu.",
      pressure: "Wie stark ist der externe Druck? Zeitdruck, Erwartungen anderer, Wettbewerbsumfeld.",
      uncertainty: "Wie hoch ist die Unsicherheit? Ergebnisse unvorhersehbar, Informationen unvollständig."
    },
    descriptions: {
      complexity: "Bewerten Sie die Komplexität des Entscheidungsumfelds.",
      pressure: "Bewerten Sie die Stärke des externen Drucks.",
      uncertainty: "Bewerten Sie den Grad der Unsicherheit über Ergebnisse und Informationen."
    },
    levels: {
      micro: {
        name: "Micro - Persönlich",
        desc: "Korrigierbar, kleine Wirkung",
        examples: "z.B. Haustier, Jobwechsel, Lernen"
      },
      meso: {
        name: "Meso - Organisatorisch",
        desc: "Schwer rückgängig, betrifft andere",
        examples: "z.B. Gründung, Partnerschaft, Umstrukturierung"
      },
      macro: {
        name: "Macro - Systemisch",
        desc: "Irreversibel, systemische Wirkung",
        examples: "z.B. Politik, große Investition, Transformation"
      }
    }
  }
};

export default function IRM02CheckClient() {
  const router = useRouter();
  const { lang } = useLang();
  const t = mirrorIRM02Content[lang];
  const ui = uiText[lang];

  const [level, setLevel] = useState<IRM02Level | null>(null);
  const [scores, setScores] = useState<{complexity:number|null;pressure:number|null;uncertainty:number|null}>({
    complexity: null,
    pressure: null,
    uncertainty: null
  });

  const handleSubmit = () => {
    if (!level) return;

    const sigma = (scores.complexity + scores.pressure + scores.uncertainty) / 15; // Normalize to 0-1
    
    let intensity: "low" | "moderate" | "high" | "extreme" = "low";
    if (sigma >= 0.8) intensity = "extreme";
    else if (sigma >= 0.6) intensity = "high";
    else if (sigma >= 0.4) intensity = "moderate";

    upsertModule("irm02", {
      locked: true,
      payload: {
        complexity: (scores.complexity ?? 3) / 5,
        pressure: (scores.pressure ?? 3) / 5,
        uncertainty: (scores.uncertainty ?? 3) / 5,
        sigma,
        level: intensity
      }
    });

    router.push(`/mirror/irm-02/result?sigma=${sigma}&complexity=${(scores.complexity??3)/5}&pressure=${(scores.pressure??3)/5}&uncertainty=${(scores.uncertainty??3)/5}`);
  };

  // Level selection screen
  if (!level) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">⟳</div>
            <h1 className="text-3xl font-light mb-4">{ui.selectLevel}</h1>
            <p className="text-slate-400">{ui.selectLevelDesc}</p>
          </div>

          <div className="space-y-6">
            {(["micro", "meso", "macro"] as IRM02Level[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevel(lvl)}
                className="w-full text-left rounded-2xl border-2 border-white/10 hover:border-purple-500/50 bg-white/5 hover:bg-purple-500/10 p-8 transition-all"
              >
                <h3 className="text-2xl font-medium mb-3 text-white">
                  {ui.levels[lvl].name}
                </h3>
                <p className="text-purple-400 mb-3">{ui.levels[lvl].desc}</p>
                <p className="text-sm text-slate-400">{ui.levels[lvl].examples}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Questions screen
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 pb-20">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">⟳</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400 mb-4">{t.subtitle}</p>
          
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/50">
            <span className="text-sm text-slate-300">{ui.levelLabel}</span>
            <span className="text-lg font-medium text-white">{ui.levels[level].name}</span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Complexity */}
          <div className="rounded-2xl border-2 border-cyan-500/50 bg-cyan-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-cyan-400 font-medium">1.</span> {t.questions.complexity}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.complexity}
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
                    onClick={() => setScores({ ...scores, complexity: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.complexity === score
                        ? "border-cyan-500 bg-cyan-500/30 text-white scale-105"
                        : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pressure */}
          <div className="rounded-2xl border-2 border-purple-500/50 bg-purple-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-purple-400 font-medium">2.</span> {t.questions.pressure}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.pressure}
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
                    onClick={() => setScores({ ...scores, pressure: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.pressure === score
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

          {/* Uncertainty */}
          <div className="rounded-2xl border-2 border-pink-500/50 bg-pink-500/10 p-6">
            <h3 className="text-lg mb-2">
              <span className="text-pink-400 font-medium">3.</span> {t.questions.uncertainty}
            </h3>
            <p className="text-sm text-slate-400 italic mb-4">
              {t.descriptions.uncertainty}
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
                    onClick={() => setScores({ ...scores, uncertainty: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores.uncertainty === score
                        ? "border-pink-500 bg-pink-500/30 text-white scale-105"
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

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => setLevel(null)}
            className="flex-1 py-4 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors"
          >
            {ui.reselect}
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={scores.complexity === null || scores.pressure === null || scores.uncertainty === null}
            className="flex-1 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg font-medium transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {ui.submit}

          </button>
        </div>
      </div>
    </div>
  );
}
