// src/lib/sandbox/levels.ts

import type { CapabilityLevel } from "./types";

export function getCapabilityLevel(score: number): CapabilityLevel {
  if (score < 3) return "emerging";
  if (score < 5) return "developing";
  if (score < 7) return "practicing";
  if (score < 8.5) return "strong";
  return "advanced";
}

