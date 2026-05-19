"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { homework01Content, type QuestionType } from "@/lib/connect/homework01Content";
import { upsertModule } from "@/lib/decision/cockpitBus";

export default function Homework01CheckClient() {
  const router = useRouter();
  const { lang } = useLang();
  const t = homework01Content[lang];

  const [scores, setScores] = useState<Record<QuestionType, number>>({
    gain: 3,
    loss: 3,
    social: 3,
    authority: 3,
    curiosity: 3,
    habit: 3,
    complexity: 3,
    pressure: 3,
    uncertainty: 3,
    emotional: 3,
    cognitive: 3,
    resilience: 3
  });

  const [openAnswers, setOpenAnswers] = useState({
    goal: "",
    urgency: ""
  });

  const [currentCategory, setCurrentCategory] = useState<"irm01" | "irm02" | "irm03" | "open">("irm01");

  const handleSubmit = () => {
    // Calculate IRM-01 (primary driver)
    const irm01Scores = {
      gain: scores.gain,
      loss: scores.loss,
      social: scores.social,
      authority: scores.authority,
      curiosity: scores.curiosity,
      habit: scores.habit
    };
    const sorted01 = Object.entries(irm01Scores).sort((a, b) => b[1] - a[1]);
    const primaryDriver = sorted01[0][0] as QuestionType;
    const primaryScore = sorted01[0][1];

    // Calculate IRM-02 (sigma)
    const complexity = scores.complexity / 5;
    const pressure = scores.pressure / 5;
    const uncertainty = scores.uncertainty / 5;
    const sigma = (complexity + pressure + uncertainty) / 3;

    // Calculate IRM-03 (stability)
    const emotional = scores.emotional / 5;
    const cognitive = (6 - scores.cognitive) / 5; // Inverted
    const resilience = scores.resilience / 5;
    const stability = (emotional + cognitive + resilience) / 3;

    // Save to cockpit
    upsertModule("homework01", {
      locked: true,
      payload: {
        scores,
        openAnswers,
        irm01: {
          primaryDriver,
          primaryScore,
          scores: irm01Scores
        },
        irm02: {
          complexity,
          pressure,
          uncertainty,
          sigma
        },
        irm03: {
          emotional,
          cognitive,
          resilience,
          stability
        },
        completedAt: new Date().toISOString()
      }
    });

    router.push("/connect/homework/homework-01/result");
  };

  const renderCategory = () => {
    const categoryQuestions = t.questions.filter(q => {
      if (currentCategory === "irm01") return q.category === "irm01";
      if (currentCategory === "irm02") return q.category === "irm02";
      if (currentCategory === "irm03") return q.category === "irm03";
      return false;
    });

    return (
      <div className="space-y-8">
        {categoryQuestions.map((question) => (
          <div key={question.id} className="rounded-2xl border-2 border-white/10 bg-white/5 p-6">
            <h3 className="text-lg mb-4">
              <span className="text-cyan-400 font-medium">{question.number}.</span> {question.text}
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>{question.scale.min}</span>
                <span>{question.scale.max}</span>
              </div>
              
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(score => (
                  <button
                    key={score}
                    onClick={() => setScores({ ...scores, [question.id]: score })}
                    className={`flex-1 py-3 rounded-xl border-2 font-medium transition-all ${
                      scores[question.id] === score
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
        ))}
      </div>
    );
  };

  const renderOpenQuestions = () => {
    return (
      <div className="space-y-8">
        <div className="rounded-2xl border-2 border-purple-500/50 bg-purple-500/10 p-6">
          <h3 className="text-lg mb-4">
            <span className="text-purple-400 font-medium">13.</span> {t.openQuestions.goal}
          </h3>
          <textarea
            value={openAnswers.goal}
            onChange={(e) => setOpenAnswers({ ...openAnswers, goal: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:outline-none resize-none"
            placeholder={lang === 'zh' ? '请简短描述...' : lang === 'en' ? 'Brief description...' : 'Kurze Beschreibung...'}
          />
        </div>

        <div className="rounded-2xl border-2 border-purple-500/50 bg-purple-500/10 p-6">
          <h3 className="text-lg mb-4">
            <span className="text-purple-400 font-medium">14.</span> {t.openQuestions.urgency}
          </h3>
          <textarea
            value={openAnswers.urgency}
            onChange={(e) => setOpenAnswers({ ...openAnswers, urgency: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:outline-none resize-none"
            placeholder={lang === 'zh' ? '请简短描述...' : lang === 'en' ? 'Brief description...' : 'Kurze Beschreibung...'}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 pb-20">
      <div className="max-w-3xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📝</div>
          <h1 className="text-3xl font-light mb-2">{t.title}</h1>
          <p className="text-slate-400 mb-6">{t.intro}</p>
          <p className="text-sm text-slate-500">{t.instruction}</p>
        </div>

        {/* Category Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            { id: "irm01" as const, label: t.categories.irm01, count: 6 },
            { id: "irm02" as const, label: t.categories.irm02, count: 3 },
            { id: "irm03" as const, label: t.categories.irm03, count: 3 },
            { id: "open" as const, label: lang === 'zh' ? '开放问题' : lang === 'en' ? 'Open Questions' : 'Offene Fragen', count: 2 }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCurrentCategory(cat.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                currentCategory === cat.id
                  ? "bg-cyan-500 text-white"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Questions */}
        {currentCategory === "open" ? renderOpenQuestions() : renderCategory()}

        {/* Navigation */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={() => {
              if (currentCategory === "irm01") return;
              if (currentCategory === "irm02") setCurrentCategory("irm01");
              if (currentCategory === "irm03") setCurrentCategory("irm02");
              if (currentCategory === "open") setCurrentCategory("irm03");
            }}
            disabled={currentCategory === "irm01"}
            className={`flex-1 py-4 rounded-xl font-medium transition-colors ${
              currentCategory === "irm01"
                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                : "border border-white/20 hover:bg-white/5 text-white"
            }`}
          >
            {lang === 'zh' ? '上一部分' : lang === 'en' ? 'Previous' : 'Zurück'}
          </button>
          
          {currentCategory === "open" ? (
            <button
              onClick={handleSubmit}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white text-lg font-medium transition-all shadow-lg"
            >
              {t.submit}
            </button>
          ) : (
            <button
              onClick={() => {
                if (currentCategory === "irm01") setCurrentCategory("irm02");
                else if (currentCategory === "irm02") setCurrentCategory("irm03");
                else if (currentCategory === "irm03") setCurrentCategory("open");
              }}
              className="flex-1 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors"
            >
              {lang === 'zh' ? '下一部分' : lang === 'en' ? 'Next' : 'Weiter'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
