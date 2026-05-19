type StructuralErrorsPanelProps = {
  items: Array<{
    id: string;
    label: string;
    count: number;
    severity: "low" | "medium" | "high";
  }>;
};

export function StructuralErrorsPanel({
  items,
}: StructuralErrorsPanelProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No recurring structural errors yet.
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
            <div className="font-medium text-white">{item.label}</div>
            <div className="text-xs uppercase tracking-wide text-white/35">
              {item.severity}
            </div>
          </div>
          <div className="mt-2 text-sm text-white/60">
            Seen {item.count} time{item.count === 1 ? "" : "s"}
          </div>
        </div>
      ))}
    </div>
  );
}

