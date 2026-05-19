// src/components/irm/IRM09/CapabilitiesDisplay.tsx
"use client";

import type { CapabilityProfile, CapabilityType } from "@/lib/irm09/types";
import { Target, TrendingUp, Award } from "lucide-react";

interface CapabilitiesDisplayProps {
  profile: CapabilityProfile;
  lang: string;
}

export default function CapabilitiesDisplay({ profile, lang }: CapabilitiesDisplayProps) {
  const getText = () => {
    if (lang === "zh") {
      return {
        title: "所需能力画像",
        critical: "核心能力",
        important: "重要能力",
        supporting: "辅助能力",
      };
    }

    if (lang === "de") {
      return {
        title: "Erforderliche Fähigkeiten",
        critical: "Kritische Fähigkeiten",
        important: "Wichtige Fähigkeiten",
        supporting: "Unterstützende Fähigkeiten",
      };
    }

    return {
      title: "Required Capabilities",
      critical: "Critical Capabilities",
      important: "Important Capabilities",
      supporting: "Supporting Capabilities",
    };
  };

  const t = getText();

  // Group capabilities
  const criticalCaps = profile.criticalCapabilities.map((cap) => ({
    name: cap,
    value: profile.capabilities[cap],
  }));

  const importantCaps = profile.importantCapabilities.map((cap) => ({
    name: cap,
    value: profile.capabilities[cap],
  }));

  const supportingCaps = Object.entries(profile.capabilities)
    .filter(([key]) =>
      !profile.criticalCapabilities.includes(key as CapabilityType) &&
      !profile.importantCapabilities.includes(key as CapabilityType)
    )
    .map(([name, value]) => ({ name: name as CapabilityType, value }))
    .filter(({ value }) => value > 0.3);

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-light mb-6">{t.title}</h2>

      {/* Critical */}
      {criticalCaps.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-red-400" />
            {t.critical}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {criticalCaps.map((cap) => (
              <CapabilityCard key={cap.name} capability={cap.name} value={cap.value} priority="critical" />
            ))}
          </div>
        </div>
      )}

      {/* Important */}
      {importantCaps.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            {t.important}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {importantCaps.map((cap) => (
              <CapabilityCard key={cap.name} capability={cap.name} value={cap.value} priority="important" />
            ))}
          </div>
        </div>
      )}

      {/* Supporting */}
      {supportingCaps.length > 0 && (
        <div>
          <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            {t.supporting}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {supportingCaps.map((cap) => (
              <CapabilityCard key={cap.name} capability={cap.name} value={cap.value} priority="supporting" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CapabilityCard({
  capability,
  value,
  priority,
}: {
  capability: CapabilityType;
  value: number;
  priority: "critical" | "important" | "supporting";
}) {
  const colorClasses = {
    critical: "border-red-500/30 bg-red-500/10",
    important: "border-amber-500/30 bg-amber-500/10",
    supporting: "border-blue-500/30 bg-blue-500/10",
  };

  const barColorClasses = {
    critical: "bg-red-500",
    important: "bg-amber-500",
    supporting: "bg-blue-500",
  };

  return (
    <div className={`rounded-xl border p-4 ${colorClasses[priority]}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium">
          {capability.replace(/_/g, " ").replace(/^./, (s) => s.toUpperCase())}
        </div>
        <div className="text-lg font-light">{(value * 100).toFixed(0)}%</div>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${barColorClasses[priority]}`}
          style={{ width: `${value * 100}%` }}
        />
      </div>
    </div>
  );
}

