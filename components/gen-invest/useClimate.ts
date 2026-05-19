"use client";

import { useEffect, useMemo, useState } from "react";
import * as climate from "@/lib/gen-invest/climateStorage";

export type ClimateMemory = climate.ClimateState & {
  // ✅ backward-compat alias: old UI expects history[]
  history: climate.ClimateSnapshot[];
};

function toMemory(state: climate.ClimateState): ClimateMemory {
  return {
    ...state,
    history: Array.isArray((state as any).history)
      ? ((state as any).history as climate.ClimateSnapshot[])
      : state.snapshots ?? [],
  };
}

export function useClimate() {
  // ✅ first render stable
  const [raw, setRaw] = useState<climate.ClimateState>(() => climate.defaultClimate());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRaw(climate.readClimate());
    setHydrated(true);

    return climate.onClimateChange(() => {
      setRaw(climate.readClimate());
    });
  }, []);

  // ✅ always expose memory.history for UI that still uses it
  const memory = useMemo(() => toMemory(raw), [raw]);

  return { memory, hydrated };
}

