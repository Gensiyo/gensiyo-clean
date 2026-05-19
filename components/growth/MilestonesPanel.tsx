type MilestonesPanelProps = {
  items: Array<{
    id: string;
    title: string;
    description: string;
    timestamp: string;
    kind: string;
  }>;
};

export function MilestonesPanel({
  items,
}: MilestonesPanelProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No milestones yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-white">{item.title}</div>
            <div className="text-xs uppercase tracking-wide text-white/35">
              {item.kind}
            </div>
          </div>
          <div className="mt-2 text-sm text-white/60">{item.description}</div>
          <div className="mt-2 text-xs text-white/35">
            {new Date(item.timestamp).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
}

