// src/lib/mirror/cockpitStorage.ts
export type ModuleKey = "irm01" | "irm02" | "irm03" | "irm04";

export type CockpitModule = {
  locked: boolean;
  updatedAt?: number;
  payload?: any;
};

export type PresenceState = {
  active: boolean;
  enteredAt: number;
  until: number; // ms timestamp
  reason?: string;
};

export type CockpitState = {
  version: 1;
  modules: Record<ModuleKey, CockpitModule>;
  presence: PresenceState;
  context: Record<string, any>;
};

const KEY = "gensiyo_cockpit_v1";
const EVT = "gensiyo_cockpit_change";

export function defaultCockpit(): CockpitState {
  return {
    version: 1,
    modules: {
      irm01: { locked: false },
      irm02: { locked: false },
      irm03: { locked: false },
      irm04: { locked: false },
    },
    presence: { active: false, enteredAt: 0, until: 0 },
    context: {},
  };
}

export function readCockpit(): CockpitState {
  if (typeof window === "undefined") return defaultCockpit();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultCockpit();
    const parsed = JSON.parse(raw) as Partial<CockpitState>;

    const base = defaultCockpit();
    return {
      ...base,
      ...parsed,
      modules: { ...base.modules, ...(parsed.modules ?? {}) },
      presence: { ...base.presence, ...(parsed.presence ?? {}) },
      context: { ...(parsed.context ?? {}) },
    };
  } catch {
    return defaultCockpit();
  }
}

export function writeCockpit(next: CockpitState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVT));
}

export function onCockpitChange(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const fn = () => cb();
  window.addEventListener(EVT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVT, fn);
    window.removeEventListener("storage", fn);
  };
}

/** 可选：给 IRM 结果页 lock 用 */
export function upsertModule(key: ModuleKey, patch: Partial<CockpitModule>) {
  const s = readCockpit();
  s.modules[key] = { ...s.modules[key], ...patch };
  writeCockpit(s);
  return s;
}

/** Presence API */
export function enterPresence(reason = "manual", durationMs = 10 * 60 * 1000) {
  const s = readCockpit();
  const now = Date.now();
  s.presence = { active: true, enteredAt: now, until: now + durationMs, reason };
  writeCockpit(s);
  return s;
}

export function isPresenceActive(s?: CockpitState) {
  const state = s ?? readCockpit();
  const p = state.presence;
  return !!p?.active && Date.now() < (p.until ?? 0);
}

export function exitPresence() {
  const s = readCockpit();
  s.presence = { active: false, enteredAt: 0, until: 0 };
  writeCockpit(s);
  return s;
}

/** 给 CockpitMini 用 */
export function cockpitCompleteness(state: CockpitState) {
  const keys: ModuleKey[] = ["irm01", "irm02", "irm03", "irm04"];
  const lockedCount = keys.reduce((n, k) => n + (state.modules?.[k]?.locked ? 1 : 0), 0);
  return { lockedCount, total: keys.length };
}

