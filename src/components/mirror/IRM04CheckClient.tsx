// src/components/mirror/IRM04CheckClient.tsx
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/lang";
import { MIRROR_ROUTES } from "@/lib/mirror/routing";
import { upsertModule } from "@/lib/mirror/cockpitStorage";

/**
 * IRM-04 — Irreversibility Radar
 * 输出：
 *  I  = irreversibility (0..1) 不可逆强度
 *  B  = backup/optionality (0..1) 备选空间（越高越安全）
 *  CG = cognitive gravity (0..1) 认知引力/锁定强度（越高越难退出）
 *  PM = presence mode suggestion (boolean)
 *
 * ✅ 关键修复：
 * - Yes / No 都算 answered=true（完成该题）
 * - include=true 才纳入计算；No => include=false 但仍 answered=true
 */

type IRM04Q =
  | "importance"
  | "reversibility"
  | "exitCost"
  | "timeLock"
  | "stakeholders"
  | "backupPlan"
  | "trialPossible"
  | "commitmentSpeed";

type Answer = {
  value: number;      // 0..10
  answered: boolean;  // 是否已点 Yes/No
  include: boolean;   // 是否纳入计算（Yes=true / No=false）
};

const clamp10 = (n: number) => Math.max(0, Math.min(10, n));
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function getText(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "IRM-04 — 不可逆雷达",
      subtitle: "在你承诺之前，先看见不可逆性、退出成本与备选空间。",
      tip:
        "提示：每题点一次「是/否」即算完成。只有「是（纳入）」的信号会进入计算；「否」代表暂不纳入，但仍算已回答。",
      answered: "已回答",
      notAnswered: "未回答",
      include: "纳入",
      excluded: "不纳入",
      valueLabel: (v: number) => `强度：${v}`,
      yes: "是（纳入）",
      no: "否（暂不纳入）",
      back: "返回",
      unlock: "完成全部题目后解锁结果",
      see: "查看结果",
      count: (a: number, b: number) => `${a}/${b} 已回答`,
      preview: "雷达预览",
      presenceHint: "Presence Mode 建议",
      on: "建议开启",
      off: "暂不需要",
      metrics: {
        I: "不可逆 I",
        B: "备选 B",
        CG: "引力 CG",
      },
      questions: [
        { id: "importance" as const, text: "这件事对你的长期路径非常重要（影响很大）。" },
        { id: "reversibility" as const, text: "一旦做出决定，很难撤回或修正（不可逆）。" },
        { id: "exitCost" as const, text: "退出代价很高（时间/金钱/关系/声誉）。" },
        { id: "timeLock" as const, text: "它会把你锁进一个时间轨道（长期绑定）。" },
        { id: "stakeholders" as const, text: "牵涉的人很多，后续协调成本会快速上升。" },
        { id: "backupPlan" as const, text: "我没有清晰的第二方案/退路（备选不足）。" },
        { id: "trialPossible" as const, text: "我无法先做小规模试验（无法试错）。" },
        { id: "commitmentSpeed" as const, text: "外部节奏逼我尽快承诺（过快决定）。" },
      ],
    };
  }

  if (lang === "de") {
    return {
      title: "IRM-04 — Irreversibilitäts-Radar",
      subtitle: "Bevor du dich festlegst: Irreversibilität, Exit-Kosten und Backup-Raum sichtbar machen.",
      tip:
        "Tipp: Ein Klick auf Ja/Nein zählt als beantwortet. Nur „Ja (Aufnehmen)“ geht in die Berechnung; „Nein“ heißt: vorerst nicht aufnehmen, aber die Frage ist erledigt.",
      answered: "Beantwortet",
      notAnswered: "Nicht beantwortet",
      include: "Aufnehmen",
      excluded: "Nicht aufnehmen",
      valueLabel: (v: number) => `Wert: ${v}`,
      yes: "Ja (Aufnehmen)",
      no: "Nein (Nicht aufnehmen)",
      back: "Zurück",
      unlock: "Alle Fragen beantworten, um Ergebnis zu sehen",
      see: "Ergebnis ansehen",
      count: (a: number, b: number) => `${a}/${b} beantwortet`,
      preview: "Radar-Vorschau",
      presenceHint: "Presence Mode Hinweis",
      on: "Empfohlen",
      off: "Nicht nötig",
      metrics: {
        I: "Irreversibilität I",
        B: "Backup B",
        CG: "Kognitive Gravitation CG",
      },
      questions: [
        { id: "importance" as const, text: "Diese Entscheidung ist langfristig sehr wichtig (große Wirkung)." },
        { id: "reversibility" as const, text: "Nach der Entscheidung ist Rücknahme/Korrektur schwer (irreversibel)." },
        { id: "exitCost" as const, text: "Ein Exit ist teuer (Zeit/Geld/Beziehungen/Reputation)." },
        { id: "timeLock" as const, text: "Es bindet mich auf einen Zeitpfad (langfristige Bindung)." },
        { id: "stakeholders" as const, text: "Viele Stakeholder — Koordinationskosten steigen schnell." },
        { id: "backupPlan" as const, text: "Kein klarer Plan B / keine Rückfallebene." },
        { id: "trialPossible" as const, text: "Ich kann nicht klein testen (kaum Experiment-Option)." },
        { id: "commitmentSpeed" as const, text: "Externer Takt drängt zu schneller Festlegung." },
      ],
    };
  }

  // en
  return {
    title: "IRM-04 — Irreversibility Radar",
    subtitle: "Before you commit: make irreversibility, exit cost, and backup space visible.",
    tip:
      "Tip: clicking Yes/No counts as answered. Only “Yes (Include)” enters calculation; “No” means not included for now, but the question is completed.",
    answered: "Answered",
    notAnswered: "Not answered",
    include: "Included",
    excluded: "Excluded",
    valueLabel: (v: number) => `Value: ${v}`,
    yes: "Yes (Include)",
    no: "No (Not now)",
    back: "Back",
    unlock: "Answer all questions to unlock result",
    see: "See Result",
    count: (a: number, b: number) => `${a}/${b} answered`,
    preview: "Radar Preview",
    presenceHint: "Presence Mode suggestion",
    on: "Suggested",
    off: "Not needed",
    metrics: {
      I: "Irreversibility I",
      B: "Backup B",
      CG: "Cognitive Gravity CG",
    },
    questions: [
      { id: "importance" as const, text: "This decision is highly important for my long-term path." },
      { id: "reversibility" as const, text: "Once decided, it’s hard to undo or correct (irreversible)." },
      { id: "exitCost" as const, text: "Exiting would be costly (time/money/relationships/reputation)." },
      { id: "timeLock" as const, text: "It locks me into a trajectory over time (long-term binding)." },
      { id: "stakeholders" as const, text: "Many stakeholders are involved; coordination costs will rise." },
      { id: "backupPlan" as const, text: "I don’t have a clear Plan B / fallback." },
      { id: "trialPossible" as const, text: "I cannot run a small trial first (low experimentability)." },
      { id: "commitmentSpeed" as const, text: "External tempo pushes me to commit too quickly." },
    ],
  };
}

export default function IRM04CheckClient({ lang }: { lang: Lang }) {
  const router = useRouter();
  const dict = getText(lang);

  const [answers, setAnswers] = useState<Record<IRM04Q, Answer>>(() => {
    const init = {} as Record<IRM04Q, Answer>;
    for (const q of dict.questions) {
      init[q.id] = { value: 5, answered: false, include: false };
    }
    return init;
  });

  const ids = useMemo(() => dict.questions.map((q) => q.id), [dict.questions]);

  const allAnswered = ids.every((id) => answers[id]?.answered);
  const answeredCount = useMemo(
    () => ids.reduce((s, id) => s + (answers[id]?.answered ? 1 : 0), 0),
    [answers, ids]
  );

  function setValue(id: IRM04Q, value: number) {
    setAnswers((prev) => ({
      ...prev,
      [id]: { ...prev[id], value: clamp10(value) },
    }));
  }

  // ✅ Yes/No 都算 answered=true；Yes 才 include=true
  function answer(id: IRM04Q, include: boolean) {
    setAnswers((prev) => ({
      ...prev,
      [id]: { ...prev[id], answered: true, include },
    }));
  }

  function computeRadar() {
    // 只计算 include=true 的题；其他当 0
    const v = (id: IRM04Q) => (answers[id]?.include ? answers[id].value : 0);

    // I: importance + reversibility + exitCost + timeLock（越高越不可逆）
    const Iraw = v("importance") + v("reversibility") + v("exitCost") + v("timeLock");
    const I = clamp01(Iraw / 40);

    // B: 备选空间。这里题目是“缺乏备选/无法试验”，分数越高越糟
    // Brisk ∈ [0,1]，B = 1 - Brisk
    const Brisk = (v("backupPlan") + v("trialPossible")) / 20;
    const B = clamp01(1 - Brisk);

    // CG: 轨道锁定强度（stakeholders + speed + (1-B) + I）
    const CGraw =
      ((v("stakeholders") + v("commitmentSpeed")) / 20) * 0.45 +
      (1 - B) * 0.30 +
      I * 0.25;
    const CG = clamp01(CGraw);

    // Presence Mode: 高引力 or 高不可逆且低备选
    const presence = CG >= 0.6 || (I >= 0.6 && B <= 0.4);

    return { I, B, CG, presence };
  }

  function onSeeResult() {
    if (!allAnswered) return;

    const radar = computeRadar();

    // ✅ lock into cockpit
    upsertModule("irm04", {
      locked: true,
      updatedAt: Date.now(),
      payload: {
        I: radar.I,
        B: radar.B,
        CG: radar.CG,
        presence: radar.presence,
      },
    });

    const params = new URLSearchParams();
    params.set("I", String(radar.I));
    params.set("B", String(radar.B));
    params.set("CG", String(radar.CG));
    params.set("PM", radar.presence ? "1" : "0");

    router.push(`${MIRROR_ROUTES.irm04Result}?${params.toString()}`);
  }

  const radarPreview = useMemo(() => computeRadar(), [answers]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-7">
        <div className="text-2xl font-semibold">{dict.title}</div>
        <div className="mt-2 text-sm opacity-80">{dict.subtitle}</div>

        <div className="mt-4 text-xs opacity-70">{dict.tip}</div>
        <div className="mt-3 text-xs opacity-70">{dict.count(answeredCount, ids.length)}</div>

        {/* Preview strip */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-semibold opacity-80">{dict.preview}</div>
            <div className="text-[11px] opacity-70">
              {dict.presenceHint}:{" "}
              <span className="font-semibold">
                {radarPreview.presence ? dict.on : dict.off}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <div className="opacity-70">{dict.metrics.I}</div>
              <div className="mt-1 font-semibold">{radarPreview.I.toFixed(2)}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <div className="opacity-70">{dict.metrics.B}</div>
              <div className="mt-1 font-semibold">{radarPreview.B.toFixed(2)}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <div className="opacity-70">{dict.metrics.CG}</div>
              <div className="mt-1 font-semibold">{radarPreview.CG.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {dict.questions.map((q, idx) => {
          const a = answers[q.id];

          const yesActive = a.answered && a.include;
          const noActive = a.answered && !a.include;

          return (
            <div key={q.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-sm font-semibold opacity-90">Q{idx + 1}</div>
                <div className="text-xs opacity-60">
                  {a.answered ? dict.answered : dict.notAnswered}
                  {a.answered ? (
                    <span className="opacity-70">
                      {" "}
                      · {a.include ? dict.include : dict.excluded}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-2 text-base">{q.text}</div>

              <div className="mt-4">
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={a.value}
                  onChange={(e) => setValue(q.id, Number(e.target.value))}
                  className="w-full"
                />
                <div className="mt-2 flex items-center justify-between text-xs opacity-70">
                  <span>0</span>
                  <span>{dict.valueLabel(a.value)}</span>
                  <span>10</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => answer(q.id, true)}
                  className={
                    "rounded-2xl px-4 py-2 text-sm font-semibold transition " +
                    (yesActive
                      ? "bg-cyan-500/90 text-black"
                      : "border border-white/10 bg-white/5 hover:bg-white/10")
                  }
                >
                  {dict.yes}
                </button>

                <button
                  type="button"
                  onClick={() => answer(q.id, false)}
                  className={
                    "rounded-2xl px-4 py-2 text-sm font-semibold transition " +
                    (noActive
                      ? "bg-white/10"
                      : "border border-white/10 bg-white/5 hover:bg-white/10")
                  }
                >
                  {dict.no}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
        >
          {dict.back}
        </button>

        <button
          type="button"
          disabled={!allAnswered}
          onClick={onSeeResult}
          className={
            "rounded-2xl px-5 py-3 text-sm font-semibold transition " +
            (allAnswered
              ? "bg-cyan-500/90 text-black hover:bg-cyan-400"
              : "bg-white/10 text-white/50 cursor-not-allowed")
          }
        >
          {allAnswered ? dict.see : dict.unlock}
        </button>
      </div>
    </main>
  );
}

