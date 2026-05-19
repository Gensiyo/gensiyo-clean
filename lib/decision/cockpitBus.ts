// src/lib/decision/cockpitBus.ts
"use client";

/**
 * Decision Kernel Bus
 *
 * Single runtime state for Human Decision Operating System.
 *
 * Critical addition: `scale` parameter to distinguish individual vs organizational
 */

const COCKPIT_KEY = "gensiyo_cockpit_v2";

// =====================================
// Type Definitions
// =====================================

export type DecisionScale = "individual" | "organizational";

export interface CockpitModule {
  locked: boolean;
  updatedAt: number;
  payload: Record<string, any>;
  scale: DecisionScale; // ⭐ NEW: Track which scale this module belongs to
}

export interface CockpitState {
  ts: number;
  presenceActive: boolean;
  modules: Record<string, CockpitModule>;
  context?: Record<string, any>;
  homework?: HomeworkItem[];
  
  // Layer-specific namespaces
  mirror?: MirrorState;
  genInvest?: GenInvestState;
}

export interface MirrorState {
  // Individual modules (IRM 01-03)
  irm01_last?: any;
  irm02_last?: any;
  irm03_last?: any;
}

export interface GenInvestState {
  // Organizational modules (IRM 04-08)
  irm04_last?: any; // Omega (Irreversibility)
  irm05_last?: any;
  irm06_last?: any;
  irm07_last?: any;
  irm08_last?: any;
  
  // Organizational metrics
  omega?: number;
  muNow?: number;
  muSustain?: number;
  trajectory?: string;
  realityClimate?: string;
}

export interface HomeworkItem {
  id: string;
  kind: string;
  title?: string;
  createdTs: number;
  dueTs: number;
  status: "open" | "done" | "archived";
  source?: { moduleKey: string; updatedAt: number };
  payload?: any;
  scale?: DecisionScale; // ⭐ NEW: Track which scale generated this
}

// =====================================
// Browser Safety
// =====================================

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function readRaw(): any | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(COCKPIT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeRaw(data: any): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(COCKPIT_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

// =====================================
// Default State Factory
// =====================================

export function defaultCockpit(): CockpitState {
  return {
    ts: Date.now(),
    presenceActive: false,
    modules: {},
    context: {},
    homework: [],
    mirror: {
      irm01_last: null,
      irm02_last: null,
      irm03_last: null,
    },
    genInvest: {
      irm04_last: null,
      irm05_last: null,
      irm06_last: null,
      irm07_last: null,
      irm08_last: null,
    },
  };
}

function ensureShape(input: any): CockpitState {
  const base = defaultCockpit();
  const x = input && typeof input === "object" ? input : {};

  return {
    ts: typeof x.ts === "number" ? x.ts : base.ts,
    presenceActive: !!x.presenceActive,
    modules: x.modules && typeof x.modules === "object" ? x.modules : {},
    context: x.context && typeof x.context === "object" ? x.context : {},
    homework: Array.isArray(x.homework) ? x.homework : [],
    mirror: x.mirror && typeof x.mirror === "object" ? { ...base.mirror, ...x.mirror } : { ...base.mirror },
    genInvest: x.genInvest && typeof x.genInvest === "object" ? { ...base.genInvest, ...x.genInvest } : { ...base.genInvest },
  };
}

// =====================================
// Core State Operations
// =====================================

export function readCockpit(): CockpitState {
  const raw = readRaw();
  return ensureShape(raw);
}

export function saveCockpit(state: CockpitState): void {
  const shaped = ensureShape(state);
  writeRaw(shaped);
  emit();
}

export function clearCockpit(): void {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(COCKPIT_KEY);
    emit();
  } catch {
    // ignore
  }
}

// =====================================
// Module Operations (with scale support)
// =====================================

export function upsertModule(
  moduleKey: string,
  patch: Partial<CockpitModule>,
  scale?: DecisionScale // ⭐ NEW: Optional scale parameter
): void {
  const state = readCockpit();
  const prev = state.modules[moduleKey] || {};

  // Auto-detect scale from moduleKey if not provided
  const detectedScale = scale || detectScaleFromModuleKey(moduleKey);

  state.modules[moduleKey] = {
    locked: patch.locked ?? prev.locked ?? false,
    updatedAt: patch.updatedAt ?? Date.now(),
    payload: { ...prev.payload, ...patch.payload },
    scale: detectedScale,
  };

  state.ts = Date.now();
  saveCockpit(state);
}

export function getModule(moduleKey: string): CockpitModule | null {
  const state = readCockpit();
  return state.modules[moduleKey] || null;
}

export function isModuleLocked(moduleKey: string): boolean {
  const module = getModule(moduleKey);
  return module?.locked || false;
}

/**
 * Get modules by scale
 */
export function getModulesByScale(scale: DecisionScale): Record<string, CockpitModule> {
  const state = readCockpit();
  const filtered: Record<string, CockpitModule> = {};
  
  for (const [key, module] of Object.entries(state.modules)) {
    if (module.scale === scale) {
      filtered[key] = module;
    }
  }
  
  return filtered;
}

/**
 * Auto-detect scale from module key
 */
function detectScaleFromModuleKey(moduleKey: string): DecisionScale {
  // IRM 01-03 = individual
  if (["irm01", "irm02", "irm03"].includes(moduleKey)) {
    return "individual";
  }
  
  // IRM 04-08 = organizational
  if (["irm04", "irm05", "irm06", "irm07", "irm08"].includes(moduleKey)) {
    return "organizational";
  }
  
  // Default fallback
  return "individual";
}

// =====================================
// Context Operations
// =====================================

export function upsertContext(patch: Record<string, any>, scale?: DecisionScale): void {
  const state = readCockpit();
  
  // Write to appropriate namespace based on scale
  if (scale === "individual" || !scale) {
    state.mirror = { ...state.mirror, ...patch };
  }
  
  if (scale === "organizational") {
    state.genInvest = { ...state.genInvest, ...patch };
  }
  
  state.context = { ...state.context, ...patch };
  state.ts = Date.now();
  
  saveCockpit(state);
}

export function getContext(scale?: DecisionScale): Record<string, any> {
  const state = readCockpit();
  
  if (scale === "individual") {
    return { ...state.context, ...state.mirror };
  }
  
  if (scale === "organizational") {
    return { ...state.context, ...state.genInvest };
  }
  
  return state.context || {};
}

// =====================================
// Homework Operations (with scale support)
// =====================================

export function appendHomework(item: HomeworkItem, scale?: DecisionScale): void {
  const state = readCockpit();
  const homework = state.homework || [];

  const itemWithScale = {
    ...item,
    scale: scale || item.scale || "individual",
  };

  const idx = homework.findIndex(x => x.id === item.id);
  if (idx >= 0) {
    homework[idx] = itemWithScale;
  } else {
    homework.unshift(itemWithScale);
  }

  state.homework = homework;
  state.ts = Date.now();
  saveCockpit(state);
}

export function readHomework(scale?: DecisionScale): HomeworkItem[] {
  const state = readCockpit();
  const homework = state.homework || [];
  
  if (scale) {
    return homework.filter(item => item.scale === scale);
  }
  
  return homework;
}

export function updateHomework(id: string, patch: Partial<HomeworkItem>): HomeworkItem | null {
  const state = readCockpit();
  const homework = state.homework || [];
  
  const idx = homework.findIndex(x => x.id === id);
  if (idx < 0) return null;
  
  homework[idx] = { ...homework[idx], ...patch };
  state.homework = homework;
  state.ts = Date.now();
  
  saveCockpit(state);
  return homework[idx];
}

// =====================================
// Event System
// =====================================

type Listener = (state: CockpitState) => void;
const _listeners = new Set<Listener>();

function emit(): void {
  const state = readCockpit();
  _listeners.forEach(fn => {
    try {
      fn(state);
    } catch {
      // ignore
    }
  });
}

export function onCockpitChange(callback: Listener): () => void {
  _listeners.add(callback);
  return () => _listeners.delete(callback);
}

export function subscribe(callback: Listener): () => void {
  return onCockpitChange(callback);
}

// =====================================
// Utility Functions
// =====================================

export function getCockpitSnapshot(): CockpitState {
  return readCockpit();
}

export function getCompleteness(scale: DecisionScale): { completed: number; total: number } {
  const modules = getModulesByScale(scale);
  
  const moduleKeys = scale === "individual" 
    ? ["irm01", "irm02", "irm03"]
    : ["irm04", "irm05", "irm06", "irm07", "irm08"];
  
  const completed = moduleKeys.filter(key => modules[key]?.locked).length;
  
  return { completed, total: moduleKeys.length };
}

// =====================================
// Presence Mode Operations
// =====================================

export function isPresenceActive(): boolean {
  const state = readCockpit();
  return state.presenceActive || false;
}

export function enterPresence(): void {
  const state = readCockpit();
  state.presenceActive = true;
  state.ts = Date.now();
  saveCockpit(state);
}

export function exitPresence(): void {
  const state = readCockpit();
  state.presenceActive = false;
  state.ts = Date.now();
  saveCockpit(state);
}

export function setPresence(active: boolean): void {
  const state = readCockpit();
  state.presenceActive = active;
  state.ts = Date.now();
  saveCockpit(state);
}

export function onPresenceChange(callback: (active: boolean) => void): () => void {
  const listener = (state: CockpitState) => {
    callback(state.presenceActive);
  };
  return onCockpitChange(listener);
}

// =====================================
// Homework Helper Functions
// =====================================

export function readHomeworkById(id: string): HomeworkItem | null {
  const state = readCockpit();
  const homework = state.homework || [];
  return homework.find(item => item.id === id) || null;
}

export function getHomeworkStats(): {
  total: number;
  open: number;
  done: number;
  archived: number;
} {
  const state = readCockpit();
  const homework = state.homework || [];
  
  return {
    total: homework.length,
    open: homework.filter(h => h.status === "open").length,
    done: homework.filter(h => h.status === "done").length,
    archived: homework.filter(h => h.status === "archived").length,
  };
}

export function appendRealityLog(entry: any): void {
  const state = readCockpit();
  const log = (state.context?.realityLog || []) as any[];
  
  state.context = {
    ...state.context,
    realityLog: [...log, entry].slice(-50), // Keep last 50
  };
  
  saveCockpit(state);
}

export function getRealityHistory(): any[] {
  const state = readCockpit();
  return (state.context?.realityLog || []) as any[];
}

