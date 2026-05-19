type StepScoreItem = {
  key: string;
  label: string;
  score: number;
  max: number;
};

export function SandboxStepScorePanel({
  stepScores,
}: {
  stepScores: StepScoreItem[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {stepScores.map((item) => {
        const percent = item.max > 0 ? (item.score / item.max) * 100 : 0;

        return (
          <div
            key={item.key}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="text-sm text-white/60">{item.label}</div>
            <div className="mt-2 text-2xl font-semibold text-white">
              {item.score}
              <span className="ml-1 text-sm font-normal text-white/40">
                / {item.max}
              </span>
            </div>

            <div className="mt-4 h-2 w-full rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-cyan-400"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="mt-2 text-xs text-white/40">
              {percent.toFixed(0)}% completion quality
            </div>
          </div>
        );
      })}
    </div>
  );
}

