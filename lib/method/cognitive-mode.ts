export type CognitiveMode = "stop" | "slow" | "proceed";

export function getCognitiveMode(input: {
  from?: string;
  cooled?: boolean;
  boundary?: boolean;
  guard?: string;
  lock?: string;
}): CognitiveMode {
  const { cooled, boundary, guard, lock } = input;

  // Highest priority: explicit lock / stop
  if (guard === "stop") return "stop";
  if (lock && lock.trim() !== "") return "stop";

  // If coming from Mirror and signals are not restored → slow/stop
  // - IRM-02: cooled=false means still narrow → slow
  // - IRM-03: boundary=false means exit permission missing → stop
  if (boundary === false) return "stop";
  if (cooled === false) return "slow";

  // Default
  return "proceed";
}

export function recommendedC3RSlug(mode: CognitiveMode): "calm" | "clarity" | "cost" | "repairability" {
  if (mode === "stop") return "repairability";
  if (mode === "slow") return "calm";
  return "clarity";
}

export function modeCopy(mode: CognitiveMode, lock?: string) {
  if (mode === "stop") {
    return {
      title: "STOP",
      subtitle: lock
        ? `Irreversibility lock detected (${lock}). Restore reversibility first.`
        : "Exit permission / reversibility is not safe. Restore reversibility first.",
      ctaLabel: "Open Repairability →",
      ctaHref: "/method/c3r/repairability",
    };
  }

  if (mode === "slow") {
    return {
      title: "SLOW",
      subtitle: "Pressure is still shaping perception. Reduce pressure before reasoning.",
      ctaLabel: "Open Calm →",
      ctaHref: "/method/c3r/calm",
    };
  }

  return {
    title: "PROCEED",
    subtitle: "Conditions look usable. Enter structured reasoning carefully.",
    ctaLabel: "Open Clarity →",
    ctaHref: "/method/c3r/clarity",
  };
}

