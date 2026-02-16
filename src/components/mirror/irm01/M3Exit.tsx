"use client";

import Link from "next/link";
import { ensureSession, updateInputs } from "./session";
import type { Lang, TriState } from "@/lib/irm01";

const COPY = {
  en: {
    title: "Exit & Reversibility",
    sub: "Check whether reversal or exit is realistically available if outcomes are unfavorable.",
    q1: "Can the decision be reversed within 6–12 months without severe damage?",
    q2: "Would reversal threaten livelihoods, legal status, or core operational survival?",
    q3: "Would exiting lead to moral, political, or reputational punishment?",
    back: "Back",
    next: "Continue",
    yes: "Yes",
    no: "No",
    unsure: "Unsure",
  },
  de: {
    title: "Ausstieg & Reversibilität",
    sub: "Prüfe, ob Rücknahme/Ausstieg realistisch möglich ist, falls es schlecht läuft.",
    q1: "Kann die Entscheidung innerhalb von 6–12 Monaten ohne schweren Schaden rückgängig gemacht werden?",
    q2: "Würde eine Rücknahme Lebensgrundlagen, Rechtsstatus oder das Überleben der Organisation gefährden?",
    q3: "Würde ein Ausstieg moralisch, politisch oder reputativ bestraft?",
    back: "Zurück",
    next: "Weiter",
    yes: "Ja",
    no: "Nein",
    unsure: "Unsicher",
  },
  zh: {
    title: "退出与可逆性",
    sub: "检查：如果结果不利，是否存在真实可行的回滚/退出路径。",
    q1: "能否在 6–12 个月内撤回且不造成生存性损害？",
    q2: "撤回是否会威胁生计、法律身份或核心生存？",
    q3: "退出是否伴随道德、政治或声誉惩罚？",
    back: "返回",
    next: "继续",
    yes: "是",
    no: "否",
    unsure: "不确定",
  },
} as const;

export default function M3Exit({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const s = ensureSession(lang);
  const r = s.inputs.exit_reversibility;

  const set = (k: keyof typeof r, v: TriState) =>
    updateInputs((inputs) => ({
      ...inputs,
      exit_reversibility: { ...inputs.exit_reversibility, [k]: v },
    }));

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <div className="text-xs uppercase tracking-wide opacity-60">IRM-01 · Module 3</div>
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="opacity-80">{t.sub}</p>
      </header>

      <section className="rounded-xl border p-5 space-y-6">
        <Question
          label={t.q1}
          value={r.reversible_within_6_12m}
          onChange={(v) => set("reversible_within_6_12m", v)}
          t={t}
        />
        <Question
          label={t.q2}
          value={r.reversal_threatens_livelihood_or_survival}
          onChange={(v) => set("reversal_threatens_livelihood_or_survival", v)}
          t={t}
        />
        <Question
          label={t.q3}
          value={r.exit_punished_morally_or_politically}
          onChange={(v) => set("exit_punished_morally_or_politically", v)}
          t={t}
        />
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror/irm-01/m2-alignment">
          {t.back}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror

