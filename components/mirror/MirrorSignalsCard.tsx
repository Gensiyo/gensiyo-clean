type MirrorSignalsCardProps = {
  signals: any[];
  emptyText: string;
};

export function MirrorSignalsCard({
  signals,
  emptyText,
}: MirrorSignalsCardProps) {
  if (!signals?.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {signals.map((signal, index) => (
        <div
          key={signal.id ?? index}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="font-medium text-white">{signal.title}</div>
          <div className="mt-2 text-sm text-white/65">{signal.message}</div>
        </div>
      ))}
    </div>
  );
}

