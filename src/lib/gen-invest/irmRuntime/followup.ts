// src/lib/gen-invest/irmRuntime/followup.ts
import type { IRMRuntimeResult } from "./types";

const KEY = "gensiyo:irm:followups:v1";

export type FollowupTask = {
  id: string;
  createdAt: number;
  dueAt: number;
  base: {
    omega: number;
    muNow: number;
    scale: string;
  };
  status: "open" | "done" | "dismissed";
};

function readAll(): FollowupTask[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? (JSON.parse(raw) as FollowupTask[]) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function writeAll(tasks: FollowupTask[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

export function schedule7dFollowupFrom(result: IRMRuntimeResult) {
  if (typeof window === "undefined") return;

  const tasks = readAll();
  const id = `fu_${result.ts}`;
  const dueAt = result.ts + 7 * 24 * 60 * 60 * 1000;

  tasks.unshift({
    id,
    createdAt: result.ts,
    dueAt,
    base: {
      omega: result.irm06_2.omega,
      muNow: result.muNow,
      scale: result.scale,
    },
    status: "open",
  });

  writeAll(tasks.slice(0, 50)); // keep small
}

export function getDueFollowups(now = Date.now()) {
  return readAll().filter((t) => t.status === "open" && t.dueAt <= now);
}

export function markFollowupDone(id: string) {
  const tasks = readAll();
  const next = tasks.map((t) => (t.id === id ? { ...t, status: "done" as const } : t));
  writeAll(next);
}

