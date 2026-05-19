// src/components/mirror/cockpit/IRM09Widget.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getIRM09State, updateDevelopmentProgress } from "@/lib/decision/cockpitBus";
import type { IRM09State } from "@/lib/decision/cockpitBus";
import { 
  Lightbulb, 
  TrendingUp, 
  Target, 
  CheckCircle2,
  AlertCircle,
  ArrowRight 
} from "lucide-react";

export default function IRM09Widget() {
  const router = useRouter();
  const [irm09State, setIrm09State] = useState<IRM09State | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIRM09State();
  }, []);

  const loadIRM09State = async () => {
    try {
      const state = await getIRM09State();
      setIrm09State(state);
    } catch (error) {
      console.error('Error loading IRM-09 state:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="animate-pulse">Loading development plan...</div>
      </div>
    );
  }

  // No active plan
  if (!irm09State?.currentProblem || !irm09State?.developmentPlan) {
    return (
      <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">
        <div className="flex items-start gap-4">
          <Lightbulb className="w-8 h-8 text-cyan-400 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-lg font-medium mb-2">Problem-Based Development</h3>
            <p className="text-sm text-slate-400 mb-4">
              Identify a problem you're facing and get a personalized capability development plan.
            </p>
            <button
              onClick={() => router.push('/irm/irm-09')}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-sm font-medium transition-colors"
            >
              Start IRM-09
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { currentProblem, developmentPlan } = irm09State;

  // Active capabilities (in progress or not started)
  const activeCapabilities = developmentPlan.capabilities.filter(
    c => c.status !== "completed"
  );

  // Upcoming milestone
  const nextMilestone = developmentPlan.milestones.find(m => !m.completed);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-medium">Development Plan Active</h3>
            </div>
            <p className="text-sm text-slate-400 line-clamp-2">
              {currentProblem.statement}
            </p>
          </div>
          <button
            onClick={() => router.push('/irm/irm-09/progress')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
          >
            View Full Plan
          </button>
        </div>

        {/* Overall Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Overall Progress</span>
            <span className="text-sm font-medium text-cyan-400">
              {(developmentPlan.overallProgress * 100).toFixed(0)}%
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-500 rounded-full transition-all duration-500"
              style={{ width: `${developmentPlan.overallProgress * 100}%` }}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatItem
            label="In Progress"
            value={activeCapabilities.filter(c => c.status === "in_progress").length}
            color="amber"
          />
          <StatItem
            label="Completed"
            value={developmentPlan.capabilities.filter(c => c.status === "completed").length}
            color="green"
          />
          <StatItem
            label="Not Started"
            value={activeCapabilities.filter(c => c.status === "not_started").length}
            color="slate"
          />
        </div>
      </div>

      {/* Next Milestone */}
      {nextMilestone && (
        <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-4">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-medium mb-1">Next Milestone</div>
              <div className="text-sm text-slate-300">
                Week {nextMilestone.week}: {nextMilestone.capability.replace(/_/g, " ")}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Capabilities */}
      {activeCapabilities.length > 0 && (
        <div className="space-y-2">
          {activeCapabilities.slice(0, 3).map((cap) => (
            <CapabilityProgressCard
              key={cap.name}
              capability={cap}
              onUpdate={loadIRM09State}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function StatItem({ 
  label, 
  value, 
  color 
}: { 
  label: string; 
  value: number; 
  color: string;
}) {
  const colorClasses = {
    amber: "text-amber-400",
    green: "text-green-400",
    slate: "text-slate-400",
  };

  return (
    <div className="text-center">
      <div className={`text-2xl font-light ${colorClasses[color as keyof typeof colorClasses]}`}>
        {value}
      </div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function CapabilityProgressCard({
  capability,
  onUpdate,
}: {
  capability: any;
  onUpdate: () => void;
}) {
  const [showActions, setShowActions] = useState(false);

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="text-sm font-medium mb-1">
            {capability.name.replace(/_/g, " ").replace(/^./, (s: string) => s.toUpperCase())}
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>Current: {(capability.currentLevel * 100).toFixed(0)}%</span>
            <span>Target: {(capability.targetLevel * 100).toFixed(0)}%</span>
          </div>
        </div>
        <button
          onClick={() => setShowActions(!showActions)}
          className="text-xs text-cyan-400 hover:text-cyan-300"
        >
          {showActions ? "Hide" : "Actions"}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 bg-white/10 rounded-full overflow-hidden mb-2">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            capability.status === "completed" ? "bg-green-500" :
            capability.status === "in_progress" ? "bg-amber-500" :
            "bg-slate-600"
          }`}
          style={{ width: `${capability.progress * 100}%` }}
        />
      </div>

      {/* Quick Actions */}
      {showActions && (
        <div className="mt-3 pt-3 border-t border-white/10 space-y-2">
          <button className="w-full text-left text-xs text-slate-400 hover:text-white p-2 bg-white/5 rounded">
            📝 Log practice session
          </button>
          <button className="w-full text-left text-xs text-slate-400 hover:text-white p-2 bg-white/5 rounded">
            ✅ Mark milestone completed
          </button>
          <button className="w-full text-left text-xs text-slate-400 hover:text-white p-2 bg-white/5 rounded">
            📊 View validation criteria
          </button>
        </div>
      )}
    </div>
  );
}

