// src/components/shared/MetricCard.tsx
type Tone = "positive" | "warning" | "neutral";

const toneMap: Record<Tone, string> = {
  positive: "border-emerald-400/30 bg-emerald-400/10",
  warning: "border-amber-400/30 bg-amber-400/10",
  neutral: "border-white/10 bg-white/5",
};

type MetricCardProps = {
  label: string;
  score: number;
  summary: string;
  tone?: Tone;
};

export function MetricCard({
  label,
  score,
  summary,
  tone = "neutral",
}: MetricCardProps) {
  return (
    <div className={`rounded-2xl border p-4 ${toneMap[tone]}`}>
      <div className="text-sm text-white/70">{label}</div>
      <div className="mt-2 text-3xl font-semibold text-white">{score.toFixed(1)}</div>
      <p className="mt-2 text-sm text-white/60">{summary}</p>
    </div>
  );
}

