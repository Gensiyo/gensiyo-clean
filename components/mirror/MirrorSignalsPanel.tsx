import type { MirrorDriverSignal } from "@/lib/mirror/driverSignals";
import { ActionCard } from "@/components/shared/ActionCard";

export function MirrorSignalsPanel({
  signals,
  actions,
}: {
  signals: MirrorDriverSignal[];
  actions: Array<{
    id: string;
    title: string;
    message: string;
    target?: string;
  }>;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        {signals.map((signal) => (
          <div
            key={signal.key}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="font-medium text-white">{signal.title}</div>
            <p className="mt-2 text-sm text-white/60">{signal.message}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {actions.map((item) => (
          <ActionCard
            key={item.id}
            title={item.title}
            message={item.message}
            target={item.target}
          />
        ))}
      </div>
    </div>
  );
}

