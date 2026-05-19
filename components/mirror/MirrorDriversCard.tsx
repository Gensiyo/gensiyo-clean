type MirrorDriversCardProps = {
  scoring: any;
  labels: Record<string, string>;
  emptyText: string;
};

export function MirrorDriversCard({
  scoring,
  labels,
  emptyText,
}: MirrorDriversCardProps) {
  const vector = scoring?.vector;
  if (!vector) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  const items = Object.entries(vector) as Array<[string, number]>;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map(([key, value]) => (
        <div
          key={key}
          className="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <div className="text-sm text-white/45">{labels[key] ?? key}</div>
          <div className="mt-2 text-2xl font-semibold text-white">
            {value.toFixed(1)}
          </div>
        </div>
      ))}
    </div>
  );
}

