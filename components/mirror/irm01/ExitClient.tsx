"use client";

import { copy, type Lang } from "@/lib/irm01Copy";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { deriveReversibilityStatus, type TriState } from "@/lib/irm01";
import { ensureSession, saveSession } from "./SessionStore";

export default function ExitClient() {
  const [s, setS] = useState(() => (typeof window === "undefined" ? null : ensureSession("en")));

  useEffect(() => {
    if (!s) setS(ensureSession("en"));
  }, [s]);

  const r = s?.inputs.exit_reversibility;

  const status = useMemo(() => {
    if (!r) return null;
    return deriveReversibilityStatus(r);
  }, [r]);

  function setField<K extends keyof typeof r>(key: K, value: (typeof r)[K]) {
    if (!s || !r) return;
    const next = { ...s, inputs: { ...s.inputs, exit_reversibility: { ...r, [key]: value } } };
    next.derived = { ...next.derived, reversibility_status: deriveReversibilityStatus(next.inputs.exit_reversibility) };
    saveSession(next);
    setS(next);
  }

  function triSelect(value: TriState, onChange: (v: TriState) => void) {
    return (
      <select className="w-full rounded-md border px-3 py-2" value={value} onChange={(e) => onChange(e.target.value as TriState)}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
        <option value="unsure">Unsure</option>
      </select>
    );
  }

  if (!s || !r) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Exit & Reversibility</h1>
        <p className="opacity-80 text-sm">
          These items check whether reversal or exit is realistically available if outcomes are unfavorable.
        </p>
      </header>

      <section className="rounded-lg border p-5 space-y-4 text-sm">
        <div className="space-y-2">
          <div className="font-medium">Can the decision be reversed within 6–12 months without severe damage?</div>
          {triSelect(r.reversible_within_6_12m, (v) => setField("reversible_within_6_12m", v))}
        </div>

        <div className="space-y-2">
          <div className="font-medium">Would reversal threaten livelihoods, legal status, or core survival?</div>
          {triSelect(r.reversal_threatens_livelihood_or_survival, (v) => setField("reversal_threatens_livelihood_or_survival", v))}
        </div>

        <div className="space-y-2">
          <div className="font-medium">Would exiting this decision lead to moral, political, or reputational punishment?</div>
          {triSelect(r.exit_punished_morally_or_politically, (v) => setField("exit_punished_morally_or_politically", v))}
        </div>
      </section>

      <section className="rounded-lg border p-5 text-sm opacity-85">
        {status === "reversible" && "Reversal appears feasible."}
        {status === "costly_reversible" && "Reversal is possible but costly."}
        {status === "practically_irreversible" &&
          "Practical exit or reversal is not available. Irreversible risk conditions detected."}
      </section>

      <div className="flex items-center justify-between">
        <Link className="underline underline-offset-4 text-sm" href="/mirror/irm-01/alignment">
          Back
        </Link>
        <Link
          href="/mirror/irm-01/polarization"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Continue
        </Link>
      </div>
    </main>
  );
}

