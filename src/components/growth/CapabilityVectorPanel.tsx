type CapabilityVectorPanelProps = {
  vector?: Record<string, number> | null;
};

export function CapabilityVectorPanel({
  vector,
}: CapabilityVectorPanelProps) {
  if (!vector) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No capability data yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {Object.entries(vector).map(([key, value]) => (
        <div key={key}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <div className="text-white/65">{key}</div>
            <div className="text-white">{value.toFixed(0)}</div>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-cyan-300"
              style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

