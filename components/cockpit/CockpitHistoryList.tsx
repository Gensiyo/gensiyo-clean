export function CockpitHistoryList({
  items,
  emptyText,
  labels,
}: {
  items: Array<{
    decisionId: string;
    title: string;
    futureFreedom: number;
    lockInRisk: number;
    fragility: number;
  }>;
  emptyText: string;
  labels: {
    freedom: string;
    lockIn: string;
    fragility: string;
  };
}) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.decisionId}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="font-medium text-white">{item.title}</div>
          <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
            <div>
              <div className="text-white/40">{labels.freedom}</div>
              <div className="mt-1 text-white">{item.futureFreedom.toFixed(1)}</div>
            </div>
            <div>
              <div className="text-white/40">{labels.lockIn}</div>
              <div className="mt-1 text-white">{item.lockInRisk.toFixed(1)}</div>
            </div>
            <div>
              <div className="text-white/40">{labels.fragility}</div>
              <div className="mt-1 text-white">{item.fragility.toFixed(1)}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

