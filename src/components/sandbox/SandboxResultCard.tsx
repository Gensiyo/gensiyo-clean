type SandboxResultCardProps = {
  result: any;
  labels: {
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
    cognitiveCapital: string;
    capabilityShift: string;
  };
};

export function SandboxResultCard({
  result,
  labels,
}: SandboxResultCardProps) {
  const challengeResult = result?.challengeResult;
  const updateResult = result?.updateResult;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard label={labels.context} value={challengeResult?.stepScores?.s1Context} />
        <MetricCard label={labels.problemFraming} value={challengeResult?.stepScores?.s2ProblemFraming} />
        <MetricCard label={labels.systemAnalysis} value={challengeResult?.stepScores?.s3SystemAnalysis} />
        <MetricCard label={labels.conceptDesign} value={challengeResult?.stepScores?.s4ConceptDesign} />
        <MetricCard label={labels.reflection} value={challengeResult?.stepScores?.s5Reflection} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm text-white/45">{labels.cognitiveCapital}</div>
        <div className="mt-2 text-2xl font-semibold text-white">
          {updateResult?.cognitiveCapitalScore?.toFixed?.(2) ?? "—"}
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
}: {
  label: string;
  value?: number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm text-white/45">{label}</div>
      <div className="mt-2 text-xl font-semibold text-white">
        {typeof value === "number" ? value.toFixed(1) : "—"}
      </div>
    </div>
  );
}

