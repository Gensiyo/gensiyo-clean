import type { CockpitPageContract } from "@/lib/contracts";
import { CapabilityRadar } from "@/components/visuals/CapabilityRadar";

export function CockpitCapabilityCard({
  capability,
}: {
  capability: CockpitPageContract["capability"];
}) {
  return (
    <div className="space-y-5">
      <CapabilityRadar vector={capability.vector} />
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm text-white/60">Cognitive Capital Score</div>
        <div className="mt-2 text-3xl font-semibold text-white">
          {capability.cognitiveCapitalScore.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

