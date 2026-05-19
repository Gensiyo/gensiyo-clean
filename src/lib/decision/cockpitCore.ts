// src/lib/decision/cockpitCore.ts
import type { DecisionScale } from "./cockpitBus";

export type { DecisionScale };

export interface CockpitView {
  scale: DecisionScale; // ⭐ Explicit scale tracking
  trajectory: TrajectoryState;
  maturity: MaturityAssessment;
  modules: CockpitModule[];
  advisor: CockpitAdvisor;
  presenceMode: boolean;
  nextUpdate: number;
}

// ... (其余代码相同)

export const COCKPIT_SYMBOLS = {
  individual: {
    irm01: "○",  // Decision Driver
    irm02: "⟳",  // Environment
    irm03: "●",  // Stability
  },
  organizational: {
    irm04: "🎯", // Irreversibility (Omega)
    irm05: "◆",  // Structural
    irm06: "⬡",  // Reversibility
    irm07: "⚡",  // Inertia
    irm08: "◉",  // Reality
  },
} as const;

