"use client";

import { useMemo, useState } from "react";
import type { Lang, IRM01Session, IRM01Inputs, TriState, DecisionAuthority, ConsequenceBearer } from "@/lib/irm01";
import { deriveAll, emptyInputs } from "@/lib/irm01";
import { IRM_COPY, OPTIONS } from "./i18n";

type Step = "start" | "m1" | "m2" | "m3" | "m4" | "summary";

export default function IRM01Flow({ lang }: { lang: Lang }) {
  const t = IRM_COPY[lang];

  const [step, setStep] = useState<Step>("start");
  const [inputs, setInputs] = useState<IRM01Inputs>(() => emptyInputs());

  const derived = useMemo(() => deriveAll(inputs), [inputs]);

  const session: IRM01Session = useMemo(() => {
    const session_id =
      typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `sess_${Date.now()}`;
    return {
      session_id,
      created_at_iso: new Date().toISOString(),
      locale: lang,
      version: "IRM-01.v1",
      inputs,
      derived,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, inputs, derived.gate_status]); // gate_status change is enough; avoid new uuid too often

  function resetAll() {
    setInputs(emptyInputs());
    setStep("start");
  }

  function downloadJSON() {
    const blob = new Blob([JSON.stringify(session, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `IRM-01_${session.created_at_iso.replace(/[:.]/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const Card = ({ children }: { children: React.ReactNode }) => (
    <section className="rounded-xl border p-5 space-y-4">{children}</section>
  );

  const Nav = ({ back, next, nextLabel }: { back?: () => void; next?: () => void; nextLabel?: string }) => (
    <div className="flex items-center justify-between gap-3 pt-2">
      <button
        type="button"
        onClick={back}
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition disabled:opacity-50"
        disabled={!back}
      >
        {t.common.back}
      </button>
      <button
        type="button"
        onClick={next}
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition disabled:opacity-50"
        disabled={!next}
      >
        {nextLabel ?? t.m1.next}
      </button>
    </div>
  );

  function toggleFlag(path: "acceleration_flags" | "polarization_signals", key: string) {
    setInputs((prev) => ({
      ...prev,
      [path]: { ...prev[path], [key]: !(prev as any)[path][key] },
    }));
  }

  function setAlignment(key: "decision_authority" | "direct_consequence_bearer" | "long_term_consequence_bearer", value: any) {
    setInputs((prev) => ({
      ...prev,
      responsibility_alignment: { ...prev.responsibility_alignment, [key]: value },
    }));
  }

  function setTri(key: keyof IRM01Inputs["exit_reversibility"], value: TriState) {
    setInputs((prev) => ({
      ...prev,
      exit_reversibility: { ...prev.exit_reversibility, [key]: value },
    }));
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">IRM-01 · Irreversible Risk Mirror</h1>
        <p className="opacity-80 text-sm">{t.start.sub}</p>
      </header>

      {step === "start" && (
        <Card>
          <h2 className="text-lg font-medium">{t.start.title}</h2>
          <ul className="list-disc pl-5 text-sm opacity-85 space-y-1">
            {t.start.bullets.map((x: string) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStep("m1")}
              className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              {t.start.cta}
            </button>
          </div>
        </Card>
      )}

      {step === "m1" && (
        <Card>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">{t.m1.title}</h2>
            <p className="text-sm opacity-80">{t.m1.sub}</p>
          </div>

          <div className="space-y-2">
            {t.m1.items.map(([k, label]: [string, string]) => (
              <label key={k} className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={(inputs.acceleration_flags as any)[k]}
                  onChange={() => toggleFlag("acceleration_flags", k)}
                />
                <span className="opacity-90">{label}</span>
              </label>
            ))}
          </div>

          <p className="text-xs opacity-60">{t.m1.hint}</p>

          <Nav back={() => setStep("start")} next={() => setStep("m2")} nextLabel={t.m1.next} />
        </Card>
      )}

      {step === "m2" && (
        <Card>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">{t.m2.title}</h2>
            <p className="text-sm opacity-80">{t.m2.sub}</p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="space-y-1">
              <div className="opacity-85">{t.m2.q1}</div>
              <select
                className="w-full rounded-md border px-3 py-2 bg-transparent"
                value={inputs.responsibility_alignment.decision_authority}
                onChange={(e) => setAlignment("decision_authority", e.target.value as DecisionAuthority)}
              >
                {OPTIONS.authority.map(([v, labels]) => (
                  <option key={v} value={v}>
                    {(labels as any)[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <div className="opacity-85">{t.m2.q2}</div>
              <select
                className="w-full rounded-md border px-3 py-2 bg-transparent"
                value={inputs.responsibility_alignment.direct_consequence_bearer}
                onChange={(e) => setAlignment("direct_consequence_bearer", e.target.value as ConsequenceBearer)}
              >
                {OPTIONS.bearer.map(([v, labels]) => (
                  <option key={v} value={v}>
                    {(labels as any)[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <div className="opacity-85">{t.m2.q3}</div>
              <select
                className="w-full rounded-md border px-3 py-2 bg-transparent"
                value={inputs.responsibility_alignment.long_term_consequence_bearer}
                onChange={(e) => setAlignment("long_term_consequence_bearer", e.target.value as ConsequenceBearer)}
              >
                {OPTIONS.bearer.map(([v, labels]) => (
                  <option key={v} value={v}>
                    {(labels as any)[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Nav back={() => setStep("m1")} next={() => setStep("m3")} nextLabel={t.m2.next} />
        </Card>
      )}

      {step === "m3" && (
        <Card>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">{t.m3.title}</h2>
            <p className="text-sm opacity-80">{t.m3.sub}</p>
          </div>

          <TriQuestion
            label={t.m3.q1}
            value={inputs.exit_reversibility.reversible_within_6_12m}
            onChange={(v) => setTri("reversible_within_6_12m", v)}
            t={t}
          />
          <TriQuestion
            label={t.m3.q2}
            value={inputs.exit_reversibility.reversal_threatens_livelihood_or_survival}
            onChange={(v) => setTri("reversal_threatens_livelihood_or_survival", v)}
            t={t}
          />
          <TriQuestion
            label={t.m3.q3}
            value={inputs.exit_reversibility.exit_punished_morally_or_politically}
            onChange={(v) => setTri("exit_punished_morally_or_politically", v)}
            t={t}
          />

          <Nav back={() => setStep("m2")} next={() => setStep("m4")} nextLabel={t.m3.next} />
        </Card>
      )}

      {step === "m4" && (
        <Card>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">{t.m4.title}</h2>
            <p className="text-sm opacity-80">{t.m4.sub}</p>
          </div>

          <div className="space-y-2">
            {t.m4.items.map(([k, label]: [string, string]) => (
              <label key={k} className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={(inputs.polarization_signals as any)[k]}
                  onChange={() => toggleFlag("polarization_signals", k)}
                />
                <span className="opacity-90">{label}</span>
              </label>
            ))}
          </div>

          <Nav back={() => setStep("m3")} next={() => setStep("summary")} nextLabel={t.m4.next} />
        </Card>
      )}

      {step === "summary" && (
        <Card>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">{t.summary.title}</h2>
            <p className="text-sm opacity-80">{t.summary.sub}</p>
          </div>

          <div className="grid gap-3 text-sm">
            <ResultRow
              title={t.common.proceedable}
              desc={t.common.proceedable_desc}
              active={derived.gate_status === "proceedable"}
            />
            <ResultRow
              title={t.common.cooling}
              desc={t.common.cooling_desc}
              active={derived.gate_status === "cooling_recommended"}
            />
            <ResultRow
              title={t.common.safeguards}
              desc={t.common.safeguards_desc}
              active={derived.gate_status === "safeguards_required"}
            />
          </div>

          <p className="text-xs opacity-60 pt-2">{t.summary.foot}</p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              onClick={downloadJSON}
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              {t.summary.export}
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="rounded-md border px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              {t.summary.restart}
            </button>
          </div>

          <Nav back={() => setStep("m4")} />
        </Card>
      )}
    </main>
  );
}

function TriQuestion({
  label,
  value,
  onChange,
  t,
}: {
  label: string;
  value: TriState;
  onChange: (v: TriState) => void;
  t: any;
}) {
  return (
    <div className="space-y-2">
      <div className="text-sm opacity-85">{label}</div>
      <div className="flex items-center gap-2">
        <TriBtn active={value === "yes"} onClick={() => onChange("yes")} label={t.common.yes} />
        <TriBtn active={value === "no"} onClick={() => onChange("no")} label={t.common.no} />
        <TriBtn active={value === "unsure"} onClick={() => onChange("unsure")} label={t.common.unsure} />
      </div>
    </div>
  );
}

function TriBtn({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border px-3 py-1.5 text-sm transition ${
        active ? "opacity-100 font-medium" : "opacity-70 hover:opacity-100"
      }`}
    >
      {label}
    </button>
  );
}

function ResultRow({ title, desc, active }: { title: string; desc: string; active: boolean }) {
  return (
    <div className={`rounded-lg border p-4 ${active ? "opacity-100" : "opacity-70"}`}>
      <div className="font-medium">{title}</div>
      <div className="mt-1 text-sm opacity-80">{desc}</div>
    </div>
  );
}

