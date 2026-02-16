"use client";

import Link from "next/link";
import { ensureSession, updateInputs } from "./session";
import type { ConsequenceBearer, DecisionAuthority, Lang } from "@/lib/irm01";

const COPY = {
  en: {
    title: "Influence & Consequences",
    sub: "Check whether decision authority and consequence-bearing are aligned.",
    q1: "Who has primary decision authority?",
    q2: "Who bears the immediate consequences?",
    q3: "Who bears the long-term consequences?",
    back: "Back",
    next: "Continue",
    optsAuthority: {
      board_executive: "Board / Executive",
      management: "Management",
      committee: "Committee",
      unclear: "Unclear",
    },
    optsBearer: {
      decision_makers: "Decision-makers",
      employees: "Employees",
      users_clients: "Users / Clients",
      third_parties: "Third parties",
      society_external: "Society / External",
      unclear: "Unclear",
    },
  },
  de: {
    title: "Einfluss & Konsequenzen",
    sub: "Prüfe, ob Entscheidungsgewalt und Konsequenzträger zusammenfallen.",
    q1: "Wer hat die Haupt-Entscheidungsgewalt?",
    q2: "Wer trägt die unmittelbaren Folgen?",
    q3: "Wer trägt die langfristigen Folgen?",
    back: "Zurück",
    next: "Weiter",
    optsAuthority: {
      board_executive: "Vorstand / Geschäftsführung",
      management: "Management",
      committee: "Komitee",
      unclear: "Unklar",
    },
    optsBearer: {
      decision_makers: "Entscheidungsträger",
      employees: "Mitarbeitende",
      users_clients: "Nutzer / Kunden",
      third_parties: "Dritte",
      society_external: "Gesellschaft / Extern",
      unclear: "Unklar",
    },
  },
  zh: {
    title: "影响力与后果承担",
    sub: "检查：决策权 与 后果承担者 是否错位。",
    q1: "谁拥有主要决策权？",
    q2: "谁承担直接后果？",
    q3: "谁承担长期后果？",
    back: "返回",
    next: "继续",
    optsAuthority: {
      board_executive: "董事会 / 高层",
      management: "管理层",
      committee: "委员会",
      unclear: "不清楚",
    },
    optsBearer: {
      decision_makers: "决策者",
      employees: "员工",
      users_clients: "用户 / 客户",
      third_parties: "第三方",
      society_external: "社会 / 外部",
      unclear: "不清楚",
    },
  },
} as const;

export default function M2Alignment({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const s = ensureSession(lang);
  const a = s.inputs.responsibility_alignment;

  const setAuthority = (v: DecisionAuthority) =>
    updateInputs((inputs) => ({ ...inputs, responsibility_alignment: { ...inputs.responsibility_alignment, decision_authority: v } }));

  const setDirect = (v: ConsequenceBearer) =>
    updateInputs((inputs) => ({ ...inputs, responsibility_alignment: { ...inputs.responsibility_alignment, direct_consequence_bearer: v } }));

  const setLong = (v: ConsequenceBearer) =>
    updateInputs((inputs) => ({ ...inputs, responsibility_alignment: { ...inputs.responsibility_alignment, long_term_consequence_bearer: v } }));

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <div className="text-xs uppercase tracking-wide opacity-60">IRM-01 · Module 2</div>
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="opacity-80">{t.sub}</p>
      </header>

      <section className="rounded-xl border p-5 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium">{t.q1}</div>
          <select className="w-full rounded-md border px-3 py-2 text-sm bg-transparent" value={a.decision_authority} onChange={(e) => setAuthority(e.target.value as DecisionAuthority)}>
            {Object.entries(t.optsAuthority).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">{t.q2}</div>
          <select className="w-full rounded-md border px-3 py-2 text-sm bg-transparent" value={a.direct_consequence_bearer} onChange={(e) => setDirect(e.target.value as ConsequenceBearer)}>
            {Object.entries(t.optsBearer).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">{t.q3}</div>
          <select className="w-full rounded-md border px-3 py-2 text-sm bg-transparent" value={a.long_term_consequence_bearer} onChange={(e) => setLong(e.target.value as ConsequenceBearer)}>
            {Object.entries(t.optsBearer).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror/irm-01/m1-acceleration">
          {t.back}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/irm-01/m3-exit">
          {t.next}
        </Link>
      </div>
    </main>
  );
}

