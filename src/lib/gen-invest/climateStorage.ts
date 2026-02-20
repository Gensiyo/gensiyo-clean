// src/lib/gen-invest/climateStorage.ts
// Client-only localStorage store for "Temporal Weather / Climate snapshots"

export type ClimateWeatherKind = "clear" | "fog" | "storm" | "drought";

export type Allocation = {
  world: number;  // 0..100
  motion: number; // 0..100
  kernel: number; // 0..100
};

export type ClimateSnapshot = {
  ts: number; // Date.now()
  allocation: Allocation;
  weather: ClimateWeatherKind;
};

export type ClimateState = {
  version: 1;
  snapshots: ClimateSnapshot[];
  updatedAt: number;
};

const KEY = "gensiyo_climate_v1";
const EVT = "gensiyo_climate_change";

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function emitChange() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(EVT));
}

/** ✅ default state (this is what your code expects) */
export function defaultClimate(): ClimateState {
  return {
    version: 1,
    snapshots: [],
    updatedAt: Date.now(),
  };
}

/** read from localStorage (client-only) */
export function readClimate(): ClimateState {
  if (typeof window === "undefined") return defaultClimate();
  const raw = window.localStorage.getItem(KEY);
  const parsed = safeParse<ClimateState>(raw);
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.snapshots)) return defaultClimate();
  return parsed;
}

/** write to localStorage (client-only) */
export function writeClimate(next: ClimateState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(next));
  emitChange();
}

/** append a snapshot (bounded) */
export function pushClimateSnapshot(s: ClimateSnapshot, keepLast: number = 60) {
  const cur = readClimate();
  const snapshots = [...cur.snapshots, s].slice(-keepLast);

  writeClimate({
    version: 1,
    snapshots,
    updatedAt: Date.now(),
  });
}

/** clear all */
export function resetClimate() {
  writeClimate(defaultClimate());
}

/** subscribe changes */
export function onClimateChange(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener(EVT, handler);
  return () => window.removeEventListener(EVT, handler);
}

/** helpers (optional) */
export function latestSnapshot(): ClimateSnapshot | null {
  const cur = readClimate();
  return cur.snapshots.length ? cur.snapshots[cur.snapshots.length - 1] : null;
}

export const __CLIMATE_STORAGE_VERSION__ = "v1-2026-02-20";

