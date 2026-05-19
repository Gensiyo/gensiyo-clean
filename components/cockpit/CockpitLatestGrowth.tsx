export function CockpitLatestGrowth({
  growth,
  emptyText,
  title,
}: {
  growth?: {
    title: string;
    items: Array<{
      capability: string;
      delta: number;
    }>;
  };
  emptyText: string;
  title: string;
}) {
  if (!growth || !growth.items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="font-medium text-white">{title}</div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {growth.items.map((item) => (
          <div
            key={item.capability}
            className="rounded-xl border border-white/10 bg-black/10 p-3"
          >
            <div className="text-sm text-white/65">{item.capability}</div>
            <div className="mt-1 text-xl font-semibold text-cyan-200">
              +{item.delta.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

