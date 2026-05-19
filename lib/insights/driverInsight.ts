// src/lib/insights/driverInsight.ts

import type { DriverInsight } from "./types";
import type { MirrorDriverKey, MirrorDriverVector } from "@/lib/mirror/driverTypes";

function driverLabel(driver: MirrorDriverKey): string {
  switch (driver) {
    case "urgencyBias":
      return "urgency";
    case "narrativeInfluence":
      return "external narratives";
    case "riskSensitivity":
      return "risk sensitivity";
    case "controlOrientation":
      return "control preference";
    case "identityCommitment":
      return "identity commitment";
    case "externalValidation":
      return "external validation";
  }
}

export function generateDriverInsight(input: {
  vector: MirrorDriverVector;
  topDrivers: MirrorDriverKey[];
}): DriverInsight {
  const top = input.topDrivers.slice(0, 2);
  const labels = top.map(driverLabel);

  if (top.length === 0) {
    return {
      topDrivers: [],
      title: "No strong driver pattern detected",
      message:
        "No single driver appears unusually dominant in your current decision state.",
    };
  }

  return {
    topDrivers: input.topDrivers,
    title: "These drivers may be shaping your decision",
    message:
      `Your current decision state appears strongly influenced by ${labels.join(
        " and ",
      )}.`,
  };
}

