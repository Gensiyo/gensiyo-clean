"use client";

import { copy, type Lang } from "@/lib/irm01Copy";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { derivePolarizationStatus } from "@/lib/irm01";
import { ensureSession, saveSession } from "./SessionStore";

export default function PolarizationClient() {
  const [s, setS] = useState(() => (typeof window === "undefined" ? null : ensureSession("en")));

  useEffect(() => {
    if (!s) setS(ensureSession("en"));
  }, [s]);

  const p = s?.inputs.polarization_signals;

  const status = useMemo(() => {
    if (!p) return null;
    return derivePolarizationStatus(p);
  }, [p]);

  function toggle(key: keyof typeof p) {
    if (!s || !p) return;
    const next = { ...s, inputs: { ...s.inputs, polarization_signals: { ...p, [key]: !p[key] } } };
    next.derived = { ...next.derived, polarization_status: derivePolarizationStatus(next.inputs.polarization_signals) };
    saveSession(next);
    setS(next);
  }

  if (!s || !p) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Polarization Signals</h1>
        <p className="opacity-80 text-sm">
          These signals indicate whether disagreement is shifting into system-level escalation.
        </p>
      </header>

      <section className="rounded-lg border p-5 space-y-3 text-sm">
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={p.emotional_tone_intensified} onChange={() => toggle("emotional_tone_intensified")} />
          <span>Emotional tone has intensified</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={p.language_simplified_binary} onChange={() => toggle("language_simplified_binary")} />
          <span>Language has become simplified or binary</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={p.responsibility_abstracted} onChange={() => toggle("responsibility_abstracted")} />
          <span>Responsibility is framed abstractly (“circumstances”, “history”)</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={p.neutrality_stigmatized} onChange={() => toggle("neutrality_stigmatized")} />
          <span>Neutral or cautious positions are stigmatized</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={p.speed_over_deliberation} onChange={() => toggle("speed_over_deliberation")} />
          <span>Decision speed is emphasized over deliberation</span>
        </label>
      </section>

      <section className="rounded-lg border p-5 text-sm opacity-85">
        {status === "normal" && "Normal disagreement conditions."}
        {status === "warming" && "Warming phase detected."}
        {status === "escalation_risk" && "Escalation risk detected. System reversibility may be degrading."}
      </section>

      <div className="flex items-center justify-between">
        <Link className="underline underline-offset-4 text-sm" href="/mirror/irm-01/exit">
          Back
        </Link>
        <Link
          href="/mirror/irm-01/gate"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Continue
        </Link>
      </div>
    </main>
  );
}

