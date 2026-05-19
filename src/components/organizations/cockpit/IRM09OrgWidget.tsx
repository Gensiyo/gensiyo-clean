// src/components/organizations/cockpit/IRM09OrgWidget.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { Lightbulb, Users, Target, TrendingUp, ArrowRight } from "lucide-react";

interface IRM09OrgWidgetProps {
  organizationId: string;
}

export default function IRM09OrgWidget({ organizationId }: IRM09OrgWidgetProps) {
  const router = useRouter();
  const [activeProblems, setActiveProblems] = useState<any[]>([]);
  const [linkedNeeds, setLinkedNeeds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrgIRM09Data();
  }, [organizationId]);

  const loadOrgIRM09Data = async () => {
    try {
      // Load IRM-09 results for this organization
      const { data: problems, error: problemsError } = await supabase
        .from('irm09_results')
        .select('*')
        .eq('organization_id', organizationId)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (problemsError) throw problemsError;

      setActiveProblems(problems || []);

      // Load linked hiring needs
      if (problems && problems.length > 0) {
        const needIds = problems
          .map(p => p.linked_need_id)
          .filter(Boolean);

        if (needIds.length > 0) {
          const { data: needs } = await supabase
            .from('organizational_needs')
            .select('*')
            .in('id', needIds);

          setLinkedNeeds(needs || []);
        }
      }
    } catch (error) {
      console.error('Error loading IRM-09 data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="animate-pulse">Loading problem decompositions...</div>
      </div>
    );
  }

  // No active problems
  if (activeProblems.length === 0) {
    return (
      <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
        <div className="flex items-start gap-4">
          <Lightbulb className="w-8 h-8 text-purple-400 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-lg font-medium mb-2">Problem-Driven Hiring</h3>
            <p className="text-sm text-slate-400 mb-4">
              Start with the problem you're trying to solve. 
              We'll help you identify what capabilities you need and find matching candidates.
            </p>
            <button
              onClick={() => router.push('/irm/irm-09')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors"
            >
              Decompose a Problem
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-medium">Active Problem Decompositions</h3>
          </div>
          <button
            onClick={() => router.push('/irm/irm-09')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
          >
            + New Problem
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            icon={<Target className="w-5 h-5" />}
            label="Total Problems"
            value={activeProblems.length}
            color="purple"
          />
          <StatCard
            icon={<Users className="w-5 h-5" />}
            label="Linked Needs"
            value={linkedNeeds.length}
            color="cyan"
          />
          <StatCard
            icon={<TrendingUp className="w-5 h-5" />}
            label="Avg Pool Size"
            value={Math.round(
              activeProblems.reduce((sum, p) => 
                sum + (p.hiring_profile?.candidatePoolEstimate || 0), 0
              ) / activeProblems.length
            )}
            color="green"
          />
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-3">
        {activeProblems.slice(0, 3).map((problem) => (
          <ProblemCard
            key={problem.id}
            problem={problem}
            linkedNeed={linkedNeeds.find(n => n.id === problem.linked_need_id)}
            onClick={() => router.push(`/organizations/irm09/${problem.id}`)}
          />
        ))}
      </div>

      {activeProblems.length > 3 && (
        <button
          onClick={() => router.push('/organizations/irm09')}
          className="w-full text-center text-sm text-cyan-400 hover:text-cyan-300 py-2"
        >
          View all {activeProblems.length} problems →
        </button>
      )}
    </div>
  );
}

function StatCard({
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
    purple: "border-purple-500/30 bg-purple-500/10 text-purple-400",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    green: "border-green-500/30 bg-green-500/10 text-green-400",
  };

  return (
    <div className={`rounded-xl border p-4 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <div className="text-xs font-medium">{label}</div>
      </div>
      <div className="text-3xl font-light">{value}</div>
    </div>
  );
}

function ProblemCard({
  problem,
  linkedNeed,
  onClick,
}: {
  problem: any;
  linkedNeed?: any;
  onClick: () => void;
}) {
  const problemData = problem.problem;
  const hiringProfile = problem.hiring_profile;

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="text-sm font-medium mb-1 line-clamp-2">
            {problemData.statement}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded">
              {problemData.category?.replace(/_/g, " ")}
            </span>
            <span>{problemData.complexity}</span>
          </div>
        </div>
        {hiringProfile && (
          <div className="text-right ml-4">
            <div className="text-2xl font-light text-cyan-400">
              {hiringProfile.candidatePoolEstimate}
            </div>
            <div className="text-xs text-slate-500">candidates</div>
          </div>
        )}
      </div>

      {linkedNeed && (
        <div className="flex items-center gap-2 pt-3 border-t border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-slate-400">
            Linked to: {linkedNeed.role_title}
          </span>
        </div>
      )}
    </button>
  );
}

