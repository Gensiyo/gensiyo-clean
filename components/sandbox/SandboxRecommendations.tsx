import { ActionCard } from "@/components/shared/ActionCard";

type RecommendationItem = {
  title: string;
  reason: string;
  target?: string;
};

type GrowthSignal = {
  capability: string;
  delta: number;
};

export function SandboxRecommendations({
  items,
  growthSignals,
}: {
  items: RecommendationItem[];
  growthSignals: GrowthSignal[];
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mb-3 font-medium text-white">Top Growth Signals</div>
        <div className="grid gap-3 md:grid-cols-3">
          {growthSignals.map((item) => (
            <div
              key={item.capability}
              className="rounded-xl border border-white/10 bg-black/10 p-3"
            >
              <div className="text-sm text-white/70">{item.capability}</div>
              <div className="mt-1 text-xl font-semibold text-cyan-200">
                +{item.delta.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <ActionCard
            key={`${item.title}-${item.target ?? "none"}`}
            title={item.title}
            message={item.reason}
            target={item.target}
          />
        ))}
      </div>
    </div>
  );
}

