"use client";

import { copy, type Lang } from "@/lib/irm01Copy";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { deriveAlignmentStatus, type ConsequenceBearer, type DecisionAuthority } from "@/lib/irm01";
import { ensureSession, saveSession } from "./SessionStore";

export default function AlignmentClient() {
  const [s, setS] = useState(() => (typeof window === "undefined" ? null : ensureSession("en")));

  useEffect(() => {
    if (!s) setS(ensureSession("en"));
  }, [s]);

  const a = s?.inputs.responsibility_alignment;

  const status = useMemo(() => {
    if (!a) return null;
    return deriveAlignmentStatus(a);
  }, [a]);

  function setField<K extends keyof typeof a>(key: K, value: (typeof a)[K]) {
    if (!s || !a) return;
    const next = {
      ...s,
      inputs: { ...s.inputs, responsibility_alignment: { ...a, [key]: value } },
    };
    next.derived = { ...next.derived, alignment_status: deriveAlignmentStatus(next.inputs.responsibility_alignment) };
    saveSession(next);
    setS(next);
  }

  if (!s || !a) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Influence & Consequences</h1>
        <p className="opacity-80 text-sm">
          This checks whether decision influence and consequence-bearing are aligned.
        </p>
      </header>

      <section className="rounded-lg border p-5 space-y-4 text-sm">
        <div className="space-y-2">
          <div className="font-medium">Who has primary decision authority?</div>
          <select
            className="w-full rounded-md border px-3 py-2"
            value={a.decision_authority}
            onChange={(e) => setField("decision_authority", e.target.value as DecisionAuthority)}
          >
            <option value="board_executive">Board / Executive</option>
            <option value="management">Management</option>
            <option value="committee">Committee</option>
            <option value="unclear">Unclear</option>
          </select>
        </div>

        <div className="space-y-2">
          <div className="font-medium">Who bears the immediate consequences?</div>
          <select
            className="w-full rounded-md border px-3 py-2"
            value={a.direct_consequence_bearer}
            onChange={(e) => setField("direct_consequence_bearer", e.target.value as ConsequenceBearer)}
          >
            <option value="decision_makers">Decision-makers</option>
            <option value="employees">Employees</option>
            <option value="users_clients">Users / Clients</option>
            <option value="third_parties">Third parties</option>
            <option value="society_external">Society / External</option>
            <option value="unclear">Unclear</option>
          </select>
        </div>

        <div className="space-y-2">
          <div className="font-medium">Who bears the long-term consequences?</div>
          <select
            className="w-full rounded-md border px-3 py-2"
            value={a.long_term_consequence_bearer}
            onChange={(e) => setField("long_term_consequence_bearer", e.target.value as ConsequenceBearer)}
          >
            <option value="decision_makers">Decision-makers</option>
            <option value="employees">Employees</option>
            <option value="users_clients">Users / Clients</option>
            <option value="third_parties">Third parties</option>
            <option value="society_external">Society / External</option>
            <option value="unclear">Unclear</option>
          </select>
        </div>
      </section>

      <section className="rounded-lg border p-5 text-sm opacity-85">
        {status === "aligned" && "Influence and consequences appear aligned."}
        {status === "partial_mismatch" && "Partial responsibility mismatch detected."}
        {status === "significant_mismatch" &&
          "Decision influence and consequences are significantly misaligned. Risk is often underestimated in this condition."}
      </section>

      <div className="flex items-center justify-between">
        <Link className="underline underline-offset-4 text-sm" href="/mirror/irm-01/pace">
          Back
        </Link>
        <Link
          href="/mirror/irm-01/exit"
          className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
        >
          Continue
        </Link>
      </div>
    </main>
  );
}

