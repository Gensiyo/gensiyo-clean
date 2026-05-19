type LearningsPanelProps = {
  items: Array<{
    id: string;
    title: string;
    message: string;
    timestamp: string;
    kind: string;
  }>;
};

export function LearningsPanel({
  items,
}: LearningsPanelProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No learning signals yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-cyan-400/15 bg-cyan-400/5 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-white">{item.title}</div>
            <div className="text-xs uppercase tracking-wide text-white/35">
              {item.kind}
            </div>
          </div>
          <div className="mt-2 text-sm text-white/65">{item.message}</div>
          <div className="mt-2 text-xs text-white/35">
            {new Date(item.timestamp).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
}

