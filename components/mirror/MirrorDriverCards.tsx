// src/components/mirror/MirrorDriverCards.tsx
import type { MirrorPageContract } from "@/lib/contracts";
import { DriverBars } from "@/components/visuals/DriverBars";

export function MirrorDriverCards({
  cards,
}: {
  cards: MirrorPageContract["driverCards"];
  topDrivers: MirrorPageContract["topDrivers"];
}) {
  const vector = Object.fromEntries(
    cards.map((item) => [item.key, item.score]),
  ) as any;

  return <DriverBars vector={vector} />;
}

