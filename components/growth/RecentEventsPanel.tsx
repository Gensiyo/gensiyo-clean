type RecentEventsPanelProps = {
  events: Array<{
    type: string;
    summary: string;
    timestamp: string;
  }>;
};

export function RecentEventsPanel({
  events,
}: RecentEventsPanelProps) {
  if (!events.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        No recent events yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {events.map((event, index) => (
        <div
          key={`${event.timestamp}-${index}`}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-white">{event.summary}</div>
            <div className="text-xs text-white/35">{event.type}</div>
          </div>
          <div className="mt-2 text-xs text-white/35">
            {new Date(event.timestamp).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}

