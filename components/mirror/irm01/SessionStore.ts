"use client";

import type { IRM01Session } from "./types";
import type { Lang } from "@/lib/irm01Copy";

const KEY = "gensiyo:irm01:session";

function newId() {
  return crypto.randomUUID?.() ?? `sess_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function ensureSession(locale: Lang): IRM01Session {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const s = JSON.parse(raw) as IRM01Session;
    // keep locale in sync
    if (s.locale !== locale) {
      const next = { ...s, locale };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    }
    return s;
  }

  const init: IRM01Session = {
    session_id: newId(),
    created_at_iso: new Date().toISOString(),
    locale,
    version: "IRM-01.v1",
    inputs: {
      acceleration_flags: {},
      responsibility_alignment: {},
      exit_reversibility: {},
      polarization_signals: {},
    },
    derived: {
      pace_status: "stable",
      alignment_status: "partial_mismatch",
      reversibility_status: "reversible",
      polarization_status: "normal",
      gate_status: "proceedable",
    },
  };

  localStorage.setItem(KEY, JSON.stringify(init));
  return init;
}

export function getSession(): IRM01Session | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  return JSON.parse(raw) as IRM01Session;
}

export function setSession(s: IRM01Session) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function resetSession(locale: Lang) {
  localStorage.removeItem(KEY);
  ensureSession(locale);
}

export function exportSessionJson(filenameBase = "irm-01-session") {
  const s = getSession();
  if (!s) return;

  const blob = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filenameBase}.${s.locale}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

