"use client";

import Link from "next/link";
import { ensureSession, updateInputs } from "./session";
import type { Lang } from "@/lib/irm01";

const COPY = {
  en: {
    title: "Decision Pace & Pressure",
    sub: "Check whether urgency or emotional acceleration is pushing the decision.",
    items: [
      ["urgent_framing", "The decision is framed as urgent / time-critical"],
      ["now_or_never", "There is repeated emphasis on “now or never”"],
      ["uncertainty_stigmatized", "Uncertainty is treated as delay or lack of commitment"],
      ["emotional_language_dominant", "Emotional language dominates recent discussions"],
      ["pressure_before_info", "There is pressure to conclude before full information is available"],
    ],
    hint: "Selecting items does not block decisions. It reflects current pace conditions.",
    back: "Back",
    next: "Continue",
  },
  de: {
    title: "Tempo & Druck",
    sub: "Prüfe, ob Zeitdruck oder emotionale Beschleunigung die Entscheidung treibt.",
    items: [
      ["urgent_framing", "Die Entscheidung wird als dringend / zeitkritisch gerahmt"],
      ["now_or_never", "Es gibt wiederholt „jetzt oder nie“-Formulierungen"],
      ["uncertainty_stigmatized", "Unsicherheit gilt als Verzögerung oder mangelnde Loyalität"],
      ["emotional_language_dominant", "Emotionale Sprache dominiert die Diskussion"],
      ["pressure_before_info", "Es gibt Druck, bevor alle Informationen vorliegen, abzuschließen"],
    ],
    hint: "Auswahl blockiert nichts. Sie spiegelt nur die aktuellen Bedingungen wider.",
    back: "Zurück",
    next: "Weiter",
  },
  zh: {
    title: "决策速度与压力",
    sub: "检查是否被紧迫感、情绪或时间压缩推动。",
    items: [
      ["urgent_framing", "决策被描述为“紧急/必须马上”"],
      ["now_or_never", "反复出现“现在不做就来不及”"],
      ["uncertainty_stigmatized", "不确定性被视为拖延或不忠"],
      ["emotional_language_dominant", "讨论中情绪性语言明显增加"],
      ["pressure_before_info", "信息不充分仍被要求尽快定案"],
    ],
    hint: "勾选不会阻止决策，只反映当前推进节奏是否在加速。",
    back: "返回",
    next: "继续",
  },
} as const;

type Key =
  | "urgent_framing"
  | "now_or_never"
  | "uncertainty_stigmatized"
  | "emotional_language_dominant"
  | "pressure_before_info";

export default function M1Acceleration({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const s = ensureSession(lang);

  const flags = s.inputs.acceleration_flags;

  const toggle = (k: Key) => {
    updateInputs((inputs) => ({
      ...inputs,
      acceleration_flags: { ...inputs.acceleration_flags, [k]: !inputs.acceleration_flags[k] },
    }));
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-8">
      <header className="space-y-2">
        <div className="text-xs uppercase tracking-wide opacity-60">IRM-01 · Module 1</div>
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
        <p className="opacity-80">{t.sub}</p>
      </header>

      <section className="rounded-xl border p-5 space-y-3">
        {t.items.map(([k, label]) => (
          <label key={k} className="flex gap-3 items-start text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={Boolean(flags[k as Key])}
              onChange={() => toggle(k as Key)}
            />
            <span>{label}</span>
          </label>
        ))}
        <p className="text-xs opacity-70 pt-2">{t.hint}</p>
      </section>

      <div className="flex gap-3 flex-wrap">
        <Link className="rounded-md border px-4 py-2 text-sm opacity-80 hover:opacity-100 transition" href="/mirror/irm-01">
          {t.back}
        </Link>
        <Link className="rounded-md border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition" href="/mirror/irm-01/m2-alignment">
          {t.next}
        </Link>
      </div>
    </main>
  );
}

