// =====================================================
// GENSIYO — Civilizational Navigation Equation (CNE)
// Single math core for Cockpit + Presence Mode
// =====================================================

export type CockpitBars = {
  world: number;   // ○ complexity pressure
  motion: number;  // ⟳ adaptive motion
  kernel: number;  // ● cognitive stability
};

export type PresenceState = {
  presence: number;     // 0..1
  presenceMode: boolean;
};

// -----------------------------------------------------
// Math utilities (DECLARE ONLY ONCE)
// -----------------------------------------------------

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

function avg(values: number[]) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// -----------------------------------------------------
// IRM inputs → Bars mapping
// -----------------------------------------------------

export function computeBars(data: {
  irm01?: Record<string, number>;
  irm02?: Record<string, number>;
  irm03?: Record<string, number>;
  irm04?: Record<string, number>;
}): CockpitBars {
  const irm01 = data.irm01 ?? {};
  const irm02 = data.irm02 ?? {};
  const irm03 = data.irm03 ?? {};

  // ○ WORLD = external pressure (IRM-02)
  const world = clamp01(avg(Object.values(irm02)) / 10);

  // ● KERNEL = stability inverse (IRM-03 signals reduce stability)
  const instability = avg(Object.values(irm03)) / 10;
  const kernel = clamp01(1 - instability);

  // ⟳ MOTION = internal drivers balanced by stability
  const driverEnergy = avg(Object.values(irm01)) / 10;
  const motion = clamp01(driverEnergy * kernel);

  return { world, motion, kernel };
}

// -----------------------------------------------------
// Presence computation
// -----------------------------------------------------

export function computePresence(bars: CockpitBars): PresenceState {
  const { world, motion, kernel } = bars;

  /**
   Presence emerges when:
   - kernel is strong
   - motion is moderate (not impulsive)
   - world pressure is acknowledged but not dominant
  */

  const presence =
    clamp01(
      0.5 * kernel +
      0.3 * (1 - Math.abs(motion - 0.5)) +
      0.2 * (1 - world)
    );

  const presenceMode = presence > 0.65;

  return {
    presence,
    presenceMode,
  };
}

// -----------------------------------------------------
// Unified CNE evaluation
// -----------------------------------------------------

export function computeCNE(data: {
  irm01?: Record<string, number>;
  irm02?: Record<string, number>;
  irm03?: Record<string, number>;
  irm04?: Record<string, number>;
}) {
  const bars = computeBars(data);
  const presence = computePresence(bars);

  return {
    bars,
    presence,
  };
}
