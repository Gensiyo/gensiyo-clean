// src/lib/mirror/persistMirror.ts
"use client";

import type { Scale } from "@/lib/decision/cockpitBus";
import { setMirrorSnapshot } from "@/lib/decision/cockpitBus";
import { upsertContext, appendHomework } from "@/lib/decision/cockpitBus";

type MirrorKey = "irm01_last" | "irm02_last" | "irm03_last" | "irm04_last";

function keyToHomeworkKind(key: MirrorKey) {
  if (key === "irm01_last") return "irm01_followup";
  if (key === "irm02_last") return "irm02_followup";
  if (key === "irm03_last") return "irm03_followup";
  return "irm04_followup";
}

appendHomework({
  id: `hw_${key}_${ts}`,
  createdTs: ts,
  dueTs: ts + days * 24 * 3600 * 1000,
  kind: keyToHomeworkKind(key) as any,
  status: "open",
  payload: { key, record },
});

type PersistOptions = {
  lang?: string;
  scale?: Scale;
  locked?: boolean;
  suggestPresence?: boolean;
  vector?: Record<string, any>;     // e.g. { I,B,CG,PM }
  payload?: Record<string, any>;    // any extra for later analysis
  makeHomework?: boolean;           // default: false
  homeworkDays?: number;            // default: 7
};

export function persistMirrorModule(key: MirrorKey, opts: PersistOptions) {
  const ts = Date.now();
  const scale = (opts.scale ?? "micro") as Scale;

  const record = {
    ts,
    scale,
    locked: opts.locked ? 1 : 0,
    suggestPresence: opts.suggestPresence ? 1 : 0,
    vector: opts.vector ?? null,
    payload: opts.payload ?? null,
  };

  // 1) storage
  try {
    upsertContext({ [key]: record });
  } catch {
    // ignore
  }

  // 2) bus (instant Cockpit refresh)
  try {
    setMirrorSnapshot({
      ts,
      reason: "change",
      // mirror snapshot holds “last results”
      // @ts-ignore (we intentionally index by dynamic key)
      [key]: record,
    } as any);
  } catch {
    // ignore
  }

  // 3) optional follow-up homework
  if (opts.makeHomework) {
    const days = Number.isFinite(opts.homeworkDays) ? (opts.homeworkDays as number) : 7;
    try {
      appendHomework({
        id: `hw_${key}_${ts}`,
        createdTs: ts,
        dueTs: ts + days * 24 * 3600 * 1000,
        kind: "irm04_followup", // 你也可以扩展成 irm01_followup 等
        status: "open",
        payload: { key, record },
      });
    } catch {
      // ignore
    }
  }

  return record;
}

