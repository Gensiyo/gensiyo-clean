type IRMScoreSummaryProps = {
  scoring: any;
  labels: {
    freedom: string;
    lockIn: string;
    fragility: string;
  };
};

export function IRMScoreSummary({
  scoring,
  labels,
}: IRMScoreSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm text-white/45">{labels.freedom}</div>
        <div className="mt-2 text-2xl font-semibold text-white">
          {scoring.futureFreedom.score.toFixed(1)}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm text-white/45">{labels.lockIn}</div>
        <div className="mt-2 text-2xl font-semibold text-white">
          {scoring.lockInRisk.score.toFixed(1)}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="text-sm text-white/45">{labels.fragility}</div>
        <div className="mt-2 text-2xl font-semibold text-white">
          {scoring.fragility.score.toFixed(1)}
        </div>
      </div>
    </div>
  );
}

