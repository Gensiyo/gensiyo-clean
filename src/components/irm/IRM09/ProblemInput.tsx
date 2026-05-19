// src/components/irm/IRM09/ProblemInput.tsx
"use client";

import { useState } from "react";
import type { Problem, ProblemCategory, ProblemComplexity, ProblemScale } from "@/lib/irm09/types";
import { Info, AlertCircle } from "lucide-react";

interface ProblemInputProps {
  userType: "individual" | "organization";
  onSubmit: (problem: Problem) => void;
  loading: boolean;
  lang: string;
}

export default function ProblemInput({ userType, onSubmit, loading, lang }: ProblemInputProps) {
  const [statement, setStatement] = useState("");
  const [context, setContext] = useState("");
  const [category, setCategory] = useState<ProblemCategory>("high_uncertainty");
  const [complexity, setComplexity] = useState<ProblemComplexity>("complex");
  const [scale, setScale] = useState<ProblemScale>(userType === "individual" ? "individual" : "team");
  const [timeframe, setTimeframe] = useState("");
  const [reversibility, setReversibility] = useState<"irreversible" | "costly" | "moderate" | "easy">("moderate");

  const handleSubmit = () => {
    const problem: Problem = {
      statement,
      context,
      category,
      complexity,
      scale,
      timeframe,
      resources: "adequate",
      reversibility,
      stakeholders: [],
      source: userType,
      createdAt: Date.now(),
    };

    onSubmit(problem);
  };

  const getText = () => {
    if (lang === "zh") {
      return {
        describeProblem: "描述问题",
        problemStatement: "问题陈述",
        problemStatementPlaceholder: userType === "individual"
          ? "例如：我需要在高度不确定的情况下做产品决策，但我经常因为担心犯错而拖延决策..."
          : "例如：我们的产品决策周期太长，团队在不确定性下无法快速做出可逆决策...",
        additionalContext: "补充背景",
        contextPlaceholder: "提供更多细节...",
        problemType: "问题类型",
        complexity: "复杂度",
        scale: "影响范围",
        timeframe: "时间框架",
        timeframePlaceholder: "例如：3个月内、长期、紧急",
        reversibility: "可逆性",
        irreversible: "不可逆",
        costly: "代价高",
        moderate: "中等",
        easy: "容易回退",
        analyze: "分析问题",
        analyzing: "分析中...",
      };
    }

    if (lang === "de") {
      return {
        describeProblem: "Problem beschreiben",
        problemStatement: "Problem-Statement",
        problemStatementPlaceholder: userType === "individual"
          ? "z.B.: Ich muss Produktentscheidungen unter hoher Unsicherheit treffen, aber ich zögere oft aus Angst vor Fehlern..."
          : "z.B.: Unsere Produktentscheidungen dauern zu lange, das Team kann unter Unsicherheit keine schnellen reversiblen Entscheidungen treffen...",
        additionalContext: "Zusätzlicher Kontext",
        contextPlaceholder: "Weitere Details...",
        problemType: "Problem-Typ",
        complexity: "Komplexität",
        scale: "Umfang",
        timeframe: "Zeitrahmen",
        timeframePlaceholder: "z.B.: 3 Monate, langfristig, dringend",
        reversibility: "Reversibilität",
        irreversible: "Irreversibel",
        costly: "Hohe Kosten",
        moderate: "Moderat",
        easy: "Leicht rückgängig",
        analyze: "Problem analysieren",
        analyzing: "Analysiere...",
      };
    }

    return {
      describeProblem: "Describe Your Problem",
      problemStatement: "Problem Statement",
      problemStatementPlaceholder: userType === "individual"
        ? "e.g., I need to make product decisions under high uncertainty, but I often delay because I'm afraid of making mistakes..."
        : "e.g., Our product decisions take too long, and the team struggles to make fast reversible decisions under uncertainty...",
      additionalContext: "Additional Context",
      contextPlaceholder: "Provide more details...",
      problemType: "Problem Type",
      complexity: "Complexity",
      scale: "Scale",
      timeframe: "Timeframe",
      timeframePlaceholder: "e.g., 3 months, long-term, urgent",
      reversibility: "Reversibility",
      irreversible: "Irreversible",
      costly: "Costly to reverse",
      moderate: "Moderate",
      easy: "Easy to reverse",
      analyze: "Analyze Problem",
      analyzing: "Analyzing...",
    };
  };

  const t = getText();

  return (
    <div>
      <h2 className="text-2xl font-light mb-6">{t.describeProblem}</h2>

      {/* Problem Statement */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">{t.problemStatement}</label>
        <textarea
          value={statement}
          onChange={(e) => setStatement(e.target.value)}
          placeholder={t.problemStatementPlaceholder}
          className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
        />
        <div className="mt-2 flex items-start gap-2 text-xs text-slate-400">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p>
            {userType === "individual"
              ? "Describe the challenge you're facing. What makes it difficult? What are you uncertain about?"
              : "Describe the problem your team/organization faces. What makes this hard? What's the core challenge?"}
          </p>
        </div>
      </div>

      {/* Additional Context */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">{t.additionalContext}</label>
        <textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder={t.contextPlaceholder}
          className="w-full h-24 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
        />
      </div>

      {/* Problem Category */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3">{t.problemType}</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(["high_uncertainty", "high_stakes", "high_complexity", "high_velocity", "high_interdependence", "high_ambiguity"] as ProblemCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`p-3 rounded-xl border text-sm transition-all ${
                category === cat
                  ? "border-cyan-500 bg-cyan-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {cat.replace(/_/g, " ").replace(/^./, (str) => str.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Complexity */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3">{t.complexity}</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(["simple", "complicated", "complex", "chaotic"] as ProblemComplexity[]).map((comp) => (
            <button
              key={comp}
              onClick={() => setComplexity(comp)}
              className={`p-3 rounded-xl border text-sm transition-all ${
                complexity === comp
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {comp.charAt(0).toUpperCase() + comp.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Scale */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3">{t.scale}</label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {(["individual", "team", "organization", "market", "society"] as ProblemScale[]).map((s) => (
            <button
              key={s}
              onClick={() => setScale(s)}
              className={`p-3 rounded-xl border text-sm transition-all ${
                scale === s
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Timeframe */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">{t.timeframe}</label>
        <input
          type="text"
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          placeholder={t.timeframePlaceholder}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Reversibility */}
      <div className="mb-8">
        <label className="block text-sm font-medium mb-3">{t.reversibility}</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: "irreversible" as const, label: t.irreversible },
            { value: "costly" as const, label: t.costly },
            { value: "moderate" as const, label: t.moderate },
            { value: "easy" as const, label: t.easy },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setReversibility(value)}
              className={`p-3 rounded-xl border text-sm transition-all ${
                reversibility === value
                  ? "border-amber-500 bg-amber-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!statement || loading}
        className="w-full px-8 py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? t.analyzing : t.analyze}
      </button>
    </div>
  );
}

