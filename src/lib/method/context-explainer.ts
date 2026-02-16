type ContextInput = {
  from?: string;
  cooled?: boolean;
  boundary?: boolean;
  guard?: string;
  lock?: string;
};

export function buildContextExplanation(c: ContextInput): string | null {
  // Guard has highest priority
  if (c.guard === "stop") {
    return "Irreversible exposure detected. Repairability is prioritized before commitment.";
  }

  if (c.from === "irm-03") {
    if (c.boundary === false) {
      return "Exit permission may be limited. Decisions should remain reversible before commitment.";
    }
    return "Exit conditions appear present. Structured decision reasoning can begin.";
  }

  if (c.from === "irm-02") {
    if (!c.cooled) {
      return "Psychological distance may still be compressed. Slowing down improves decision stability.";
    }
    return "Psychological distance restored. Structured reasoning becomes usable.";
  }

  return null;
}

