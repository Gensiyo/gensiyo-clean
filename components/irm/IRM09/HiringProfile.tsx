// src/components/irm/IRM09/HiringProfile.tsx
"use client";

import type { IRM09Result } from "@/lib/irm09/types";
import { Users, Target, TrendingUp, AlertCircle } from "lucide-react";

interface HiringProfileProps {
  profile: IRM09Result["hiringProfile"];
  lang: string;
}

export default function HiringProfile({ profile, lang }: HiringProfileProps) {
  if (!profile) return null;

  const getText = () => {
    if (lang === "zh") {
      return {
        title: "招聘画像",
        subtitle: "基于问题生成的候选人能力要求",
        candidatePool: "预估候选人池",
        matchingCriteria: "匹配标准",
        minimumMatch: "最低匹配度",
        criticalWeight: "核心能力权重",
        importantWeight: "重要能力权重",
        nextSteps: "下一步",
        nextStepsDesc: "系统将使用此画像在市场中寻找匹配的候选人",
        createNeed: "创建完整招聘需求",
      };
    }

    if (lang === "de") {
      return {
        title: "Einstellungsprofil",
        subtitle: "Kandidaten-Anforderungen basierend auf dem Problem",
        candidatePool: "Geschätzter Kandidaten-Pool",
        matchingCriteria: "Matching-Kriterien",
        minimumMatch: "Mindest-Match",
        criticalWeight: "Gewichtung kritischer Fähigkeiten",
        importantWeight: "Gewichtung wichtiger Fähigkeiten",
        nextSteps: "Nächste Schritte",
        nextStepsDesc: "System verwendet dieses Profil zur Kandidatensuche",
        createNeed: "Vollständige Stellenanzeige erstellen",
      };
    }

    return {
      title: "Hiring Profile",
      subtitle: "Candidate requirements generated from the problem",
      candidatePool: "Estimated Candidate Pool",
      matchingCriteria: "Matching Criteria",
      minimumMatch: "Minimum Match",
      criticalWeight: "Critical Capabilities Weight",
      importantWeight: "Important Capabilities Weight",
      nextSteps: "Next Steps",
      nextStepsDesc: "System will use this profile to find matching candidates in the market",
      createNeed: "Create Full Hiring Need",
    };
  };

  const t = getText();

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-light mb-2">{t.title}</h2>
      <p className="text-slate-400 mb-8">{t.subtitle}</p>

      {/* Candidate Pool Estimate */}
      <div className="mb-8 rounded-2xl border border-purple-500/30 bg-purple-500/10 p-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-6 h-6 text-purple-400" />
              <h3 className="text-lg font-medium">{t.candidatePool}</h3>
            </div>
            <p className="text-sm text-slate-400">
              Based on required capability levels and current market
            </p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-light text-purple-400">
              {profile.expectedCandidatePool}
            </div>
            <div className="text-sm text-slate-500">candidates</div>
          </div>
        </div>

        {profile.expectedCandidatePool < 50 && (
          <div className="mt-6 flex items-start gap-3 p-4 bg-amber-500/10 rounded-xl border border-amber-500/30">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-300">
              <strong>Note:</strong> Small candidate pool. Consider:
              <ul className="mt-2 space-y-1 text-xs text-slate-400">
                <li>• Reducing some capability requirements</li>
                <li>• Hiring for potential + training plan</li>
                <li>• Expanding geographic search</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Matching Criteria */}
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-4">{t.matchingCriteria}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CriteriaCard
            icon={<Target className="w-5 h-5" />}
            label={t.minimumMatch}
            value={profile.matchingCriteria.minimumMatch}
            color="cyan"
          />
          <CriteriaCard
            icon={<TrendingUp className="w-5 h-5" />}
            label={t.criticalWeight}
            value={profile.matchingCriteria.criticalCapabilitiesWeight}
            color="red"
          />
          <CriteriaCard
            icon={<TrendingUp className="w-5 h-5" />}
            label={t.importantWeight}
            value={profile.matchingCriteria.importantCapabilitiesWeight}
            color="amber"
          />
        </div>
      </div>

      {/* Required Capabilities Summary */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h4 className="text-sm font-medium mb-4">Required Capabilities Overview</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(profile.requiredCapabilities)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 8)
            .map(([capability, level]) => (
              <div key={capability} className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-xs text-slate-400 mb-1">
                  {capability.replace(/_/g, " ").slice(0, 15)}...
                </div>
                <div className="text-lg font-medium text-cyan-400">
                  {(level * 100).toFixed(0)}%
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Next Steps */}
      <div className="mt-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">
        <h3 className="text-lg font-medium mb-2">{t.nextSteps}</h3>
        <p className="text-sm text-slate-400 mb-4">{t.nextStepsDesc}</p>
        <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-medium transition-colors">
          {t.createNeed}
        </button>
      </div>
    </div>
  );
}

function CriteriaCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  const colorClasses = {
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    red: "border-red-500/30 bg-red-500/10 text-red-400",
    amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  };

  return (
    <div className={`rounded-xl border p-4 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <div className="text-xs font-medium text-white">{label}</div>
      </div>
      <div className="text-3xl font-light">{(value * 100).toFixed(0)}%</div>
    </div>
  );
}

