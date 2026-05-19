"use client";

import { copy, type Lang } from "@/lib/irm01Copy";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { derivePaceStatus } from "@/lib/irm01";
import { ensureSession, saveSession } from "./SessionStore";

export default function PaceClient() {
  const [s, setS] = useState(() => (typeof window === "undefined" ? null : ensureSession("en")));

  useEffect(() => {
    if (!s) setS(ensureSession("en"));
  }, [s]);

  const flags = s?.inputs.acceleration_flags;

  const status = useMemo(() => {
    if (!flags) return null;
    return derivePaceStatus(flags);
  }, [flags]);

  function toggle(key: keyof typeof flags) {
    if (!s || !flags) return;
    const next = {
      ...s,
      inputs: {
        ...s.inputs,
        acceleration_flags: { ...flags, [key]: !flags[key] },
      },
    };
    next.derived = { ...next.derived, pace_status: derivePaceStatus(next.inputs.acceleration_flags) };
    saveSession(next);
    setS(next);
  }

  if (!s || !flags) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Decision Pace & Pressure</h1>
        <p className="opacity-80 text-sm">
          These items reflect urgency, pressure, and emotional acceleration.
        </p>
      </header>

      <section className="rounded-lg border p-5 space-y-3 text-sm">
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={flags.urgent_framing} onChange={() => toggle("urgent_framing")} />
          <span>The decision is framed as urgent or time-critical</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={flags.now_or_never} onChange={() => toggle("now_or_never")} />
          <span>There is repeated emphasis on “now or never”</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={flags.uncertainty_stigmatized} onChange={() => toggle("uncertainty_stigmatized")} />
          <span>Uncertainty is treated as delay or lack of commitment</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={flags.emotional_language_dominant} onChange={() => toggle("emotional_language_dominant")} />
          <span>Emotional language dominates recent discussions</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" checked={flags.pressure_before_info} onChange={() => toggle("pressure_before_info")} />
          <span>There is pressure to conclude before full information is available</span>
        </label>
      </section>

      <section className="rounded-lg border p-5 text-sm opacity-85">
        {status === "stable" && "Pace appears stable."}
        {status === "accelerating" && "Decision pace is accelerating. Slower conditions may improve clarity."}
        {status === "high_acceleration" &&
          "High acceleration detected. This condition is not suitable for irreversible decisions."}
      </section>

      <div className="flex items-center justify-between">
        <Link className="underline underline-offset-4 text-sm" href="/mirror/irm-01">
          Back
        </Link>
        <Link
          href="/mirror/irm-01/alignment"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Continue
        </Link>
      </div>
    </main>
  );
}


