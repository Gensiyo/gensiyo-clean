// src/lib/gen-invest/storage.ts
"use client";

import type { Lang } from "@/lib/lang";

export type Horizon = "now" | "near" | "mid" | "long";

export type InvestItem = {
  id: string;
  title: string;
  note?: string;

  horizon: Horizon;        // 时间尺度档位
  lockIn: number;          // 0..1（锁定强度，越高越难退出）

  // optional: 来自 Mirror/Cockpit 的摘要（可逐步接入）
  irm?: {
    irm01?: number; // motion proxy 0..1
    irm02?: number; // world proxy  0..1
    irm03?: number; // kernel proxy 0..1
    irm04?: { I: number; B: number; CG: number; presence: boolean };
  };

  planB?: string;          // 第二方案一句话
  exit?: string;           // 退出路径一句话

  createdAt: number;
  updatedAt: number;
};

export type InvestState = {
  v: 1;
  items: InvestItem[];
};

const KEY = "gensiyo_time_alloc_v1";

export function defaultInvestState(): InvestState {
  return { v: 1, items: [] };
}

export function readInvestState(): InvestState {
  if (typeof window === "undefined") return defaultInvestState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultInvestState();
    const parsed = JSON.parse(raw) as InvestState;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.items)) return defaultInvestState();
    return parsed;
  } catch {
    return defaultInvestState();
  }
}

export function writeInvestState(next: InvestState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("gensiyo_invest_change"));
}

export function onInvestChange(cb: () => void) {
  const fn = () => cb();
  window.addEventListener("gensiyo_invest_change", fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener("gensiyo_invest_change", fn);
    window.removeEventListener("storage", fn);
  };
}

export function newId() {
  // 足够稳定的本地 id（避免 Date.now 冲突）
  return "i_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
}

export function upsertItem(item: InvestItem) {
  const st = readInvestState();
  const idx = st.items.findIndex((x) => x.id === item.id);
  const next: InvestState = {
    v: 1,
    items:
      idx >= 0
        ? st.items.map((x, i) => (i === idx ? item : x))
        : [item, ...st.items],
  };
  writeInvestState(next);
}

export function removeItem(id: string) {
  const st = readInvestState();
  writeInvestState({ v: 1, items: st.items.filter((x) => x.id !== id) });
}

export function horizonLabel(lang: Lang, h: Horizon) {
  const map = {
    en: { now: "Now (0–14d)", near: "Near (2–12w)", mid: "Mid (3–12m)", long: "Long (1–10y)" },
    de: { now: "Jetzt (0–14T)", near: "Nah (2–12W)", mid: "Mittel (3–12M)", long: "Lang (1–10J)" },
    zh: { now: "现在（0–14天）", near: "近期（2–12周）", mid: "中期（3–12月）", long: "长期（1–10年）" },
  } as const;
  return map[lang][h];
}

