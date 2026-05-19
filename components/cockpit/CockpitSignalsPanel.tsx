import type { CockpitSignalsResult } from "@/lib/cockpit/types";
import { ActionCard } from "@/components/shared/ActionCard";

function SignalList({
  title,
  items,
}: {
  title: string;
  items: Array<{
    id: string;
    title: string;
    message: string;
    severity?: string;
  }>;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-4 font-medium text-white">{title}</div>

      {items.length === 0 ? (
        <div className="text-sm text-white/45">No signals right now.</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/10 bg-black/10 p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="font-medium text-white">{item.title}</div>
                {item.severity ? (
                  <span className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/50">
                    {item.severity}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-white/60">{item.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CockpitSignalsPanel({
  signals,
}: {
  signals: CockpitSignalsResult;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-3">
        <SignalList title="Risk Signals" items={signals.riskSignals} />
        <SignalList title="Growth Signals" items={signals.growthSignals} />
        <SignalList title="Decision Alerts" items={signals.decisionAlerts} />
      </div>

      <div>
        <div className="mb-4 text-sm font-medium text-white">Recommended Actions</div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {signals.nextActions.map((item) => (
            <ActionCard
              key={item.id}
              title={item.title}
              message={item.message}
              target={item.target}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

