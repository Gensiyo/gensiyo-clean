// src/components/irm/IRM09/DevelopmentPath.tsx
"use client";

import { useState } from "react";
import type { PersonalGapAnalysis, CapabilityProfile } from "@/lib/irm09/types";
import { 
  Target, 
  BookOpen, 
  Brain, 
  FlaskConical, 
  CheckCircle2,
  Calendar,
  TrendingUp,
  Award
} from "lucide-react";

interface DevelopmentPathProps {
  gapAnalysis: PersonalGapAnalysis;
  profile: CapabilityProfile;
  lang: string;
}

export default function DevelopmentPath({ 
  gapAnalysis, 
  profile,
  lang 
}: DevelopmentPathProps) {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const getText = () => {
    if (lang === "zh") {
      return {
        title: "个人发展路径",
        subtitle: "基于你的能力差距生成的培养计划",
        estimatedTime: "预计时间",
        strengths: "你的优势",
        strengthsDesc: "这些能力你已经具备",
        gaps: "需要发展",
        gapsDesc: "这些能力需要重点培养",
        developmentPlan: "发展计划",
        currentLevel: "当前水平",
        targetLevel: "目标水平",
        actions: "行动步骤",
        practice: "实践",
        study: "学习",
        reflect: "反思",
        experiment: "实验",
        validation: "验证标准",
        milestones: "里程碑",
        week: "第",
        weekSuffix: "周",
      };
    }

    if (lang === "de") {
      return {
        title: "Persönlicher Entwicklungspfad",
        subtitle: "Trainingsplan basierend auf deinen Fähigkeitslücken",
        estimatedTime: "Geschätzte Zeit",
        strengths: "Deine Stärken",
        strengthsDesc: "Diese Fähigkeiten besitzt du bereits",
        gaps: "Entwicklungsbedarf",
        gapsDesc: "Diese Fähigkeiten benötigen Entwicklung",
        developmentPlan: "Entwicklungsplan",
        currentLevel: "Aktuelles Level",
        targetLevel: "Ziel-Level",
        actions: "Aktionsschritte",
        practice: "Praxis",
        study: "Studium",
        reflect: "Reflexion",
        experiment: "Experiment",
        validation: "Validierungskriterien",
        milestones: "Meilensteine",
        week: "Woche ",
        weekSuffix: "",
      };
    }

    return {
      title: "Personal Development Path",
      subtitle: "Training plan generated from your capability gaps",
      estimatedTime: "Estimated Time",
      strengths: "Your Strengths",
      strengthsDesc: "You already have these capabilities",
      gaps: "Development Needs",
      gapsDesc: "These capabilities need focused development",
      developmentPlan: "Development Plan",
      currentLevel: "Current Level",
      targetLevel: "Target Level",
      actions: "Action Steps",
      practice: "Practice",
      study: "Study",
      reflect: "Reflect",
      experiment: "Experiment",
      validation: "Validation Criteria",
      milestones: "Milestones",
      week: "Week ",
      weekSuffix: "",
    };
  };

  const t = getText();

  const actionIcons = {
    practice: <Target className="w-4 h-4" />,
    study: <BookOpen className="w-4 h-4" />,
    reflect: <Brain className="w-4 h-4" />,
    experiment: <FlaskConical className="w-4 h-4" />,
  };

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-light mb-2">{t.title}</h2>
      <p className="text-slate-400 mb-6">{t.subtitle}</p>

      {/* Estimated Time */}
      <div className="mb-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-cyan-400" />
          <div>
            <div className="text-sm text-slate-400">{t.estimatedTime}</div>
            <div className="text-xl font-medium text-cyan-400">
              {gapAnalysis.estimatedTime}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Strengths */}
        <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-6">
          <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-green-400" />
            {t.strengths}
          </h3>
          <p className="text-sm text-slate-400 mb-4">{t.strengthsDesc}</p>
          {gapAnalysis.strengths.length > 0 ? (
            <ul className="space-y-2">
              {gapAnalysis.strengths.map((strength) => (
                <li key={strength} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-slate-300">
                    {strength.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500 italic">No existing strengths in required areas</p>
          )}
        </div>

        {/* Gaps */}
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6">
          <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-400" />
            {t.gaps}
          </h3>
          <p className="text-sm text-slate-400 mb-4">{t.gapsDesc}</p>
          <ul className="space-y-2">
            {gapAnalysis.gaps.slice(0, 5).map((gap) => (
              <li key={gap} className="flex items-center gap-2 text-sm">
                <div className="w-4 h-4 rounded-full border-2 border-amber-400 flex-shrink-0" />
                <span className="text-slate-300">
                  {gap.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Development Plan */}
      <div className="mb-8">
        <h3 className="text-xl font-light mb-6">{t.developmentPlan}</h3>
        <div className="space-y-4">
          {gapAnalysis.developmentPlan.map((step, index) => (
            <div
              key={step.capability}
              className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
            >
              {/* Step Header */}
              <button
                onClick={() => setExpandedStep(expandedStep === index ? null : index)}
                className="w-full p-6 text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium mb-2">
                      {step.capability.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
                    </h4>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-slate-400">{t.currentLevel}: </span>
                        <span className="text-white font-medium">
                          {(step.currentLevel * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400">{t.targetLevel}: </span>
                        <span className="text-cyan-400 font-medium">
                          {(step.targetLevel * 100).toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute h-full bg-slate-600 rounded-full"
                    style={{ width: `${step.currentLevel * 100}%` }}
                  />
                  <div
                    className="absolute h-full bg-cyan-500 rounded-full opacity-30"
                    style={{ width: `${step.targetLevel * 100}%` }}
                  />
                </div>
              </button>

              {/* Expanded Content */}
              {expandedStep === index && (
                <div className="px-6 pb-6 border-t border-white/10">
                  {/* Actions */}
                  <div className="mb-6 mt-6">
                    <h5 className="text-sm font-medium mb-4">{t.actions}</h5>
                    <div className="space-y-4">
                      {step.actions.map((action, actionIndex) => (
                        <div key={actionIndex} className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                              {actionIcons[action.type]}
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-medium text-cyan-400 uppercase mb-1">
                                {t[action.type as keyof typeof t] || action.type}
                              </div>
                              <p className="text-sm text-slate-300 mb-2">{action.description}</p>
                              <div className="text-xs text-slate-500">
                                Duration: {action.expectedDuration}
                              </div>
                            </div>
                          </div>

                          {/* Resources */}
                          {action.resources.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-white/10">
                              <div className="text-xs text-slate-400 mb-2">Resources:</div>
                              <ul className="space-y-1">
                                {action.resources.map((resource, i) => (
                                  <li key={i} className="text-xs text-slate-500">
                                    • {resource}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Validation */}
                  <div>
                    <h5 className="text-sm font-medium mb-3">{t.validation}</h5>
                    <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4">
                      <div className="text-xs text-green-400 uppercase mb-2">
                        {step.validation.method.replace(/_/g, " ")}
                      </div>
                      <ul className="space-y-2">
                        {step.validation.criteria.map((criterion, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            {criterion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Milestones Timeline */}
      {gapAnalysis.milestones.length > 0 && (
        <div>
          <h3 className="text-xl font-light mb-6">{t.milestones}</h3>
          <div className="space-y-3">
            {gapAnalysis.milestones.slice(0, 8).map((milestone, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/5"
              >
                <div className="flex-shrink-0 w-16 text-center">
                  <div className="text-xs text-slate-500 mb-1">{t.week}</div>
                  <div className="text-2xl font-light text-cyan-400">
                    {milestone.week}{t.weekSuffix}
                  </div>
                </div>
                <div className="flex-1 border-l border-white/10 pl-4">
                  <div className="text-sm font-medium mb-1">
                    {milestone.capability.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
                  </div>
                  <div className="text-xs text-slate-400 mb-2">
                    Target: {(milestone.targetLevel * 100).toFixed(0)}%
                  </div>
                  <div className="text-xs text-slate-500">{milestone.validation}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

