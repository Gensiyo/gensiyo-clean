// src/lib/i18n/mirror-irm04.ts
import type { Lang } from "@/lib/lang";

export type IRM04Q =
  | "importance"
  | "reversibility"
  | "exitCost"
  | "timeLock"
  | "stakeholders"
  | "backupPlan"
  | "trialPossible"
  | "commitmentSpeed";

export const mirrorIRM04: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    tip: string;

    confirmed: string;
    notConfirmed: string;
    value: (v: number) => string;

    yes: string;
    no: string;

    back: string;
    unlock: string;
    see: string;
    count: (a: number, b: number) => string;

    previewTitle: string;
    suggestion: string;
    presence: string;

    high: string;
    mid: string;
    low: string;

    labels: { I: string; B: string; CG: string };
    presenceOn: string;
    presenceOff: string;

    questions: Array<{ id: IRM04Q; text: string }>;
  }
> = {
  zh: {
    title: "IRM-04 — 不可逆雷达",
    subtitle: "在你承诺之前，先看见不可逆性、退出成本与备选空间。",
    tip: "提示：对每题选择 是/否（纳入/暂不纳入）后，才会解锁结果，并可锁定到驾驶舱。",

    confirmed: "已确认",
    notConfirmed: "未确认",
    value: (v) => `强度：${v}`,

    yes: "是（纳入）",
    no: "否（暂不纳入）",

    back: "返回",
    unlock: "完成全部题目后解锁结果",
    see: "查看结果",
    count: (a, b) => `${a}/${b} 已确认`,

    previewTitle: "○ ⟳ ● 预览",
    suggestion: "触发建议",
    presence: "Presence Mode",

    high: "高",
    mid: "中",
    low: "低",

    labels: { I: "不可逆 I", B: "备选 B", CG: "引力 CG" },
    presenceOn: "建议触发：是",
    presenceOff: "建议触发：否",

    questions: [
      { id: "importance", text: "这件事对你的长期路径非常重要（影响很大）。" },
      { id: "reversibility", text: "一旦做出决定，很难撤回或修正（不可逆）。" },
      { id: "exitCost", text: "退出的代价很高（时间/金钱/关系/声誉）。" },
      { id: "timeLock", text: "它会把你锁进一个时间轨道（长期绑定）。" },
      { id: "stakeholders", text: "牵涉的人很多，后续协调成本会快速上升。" },
      { id: "backupPlan", text: "我没有清晰的第二方案/退路（备选不足）。" },
      { id: "trialPossible", text: "我无法先做小规模试验（无法试错）。" },
      { id: "commitmentSpeed", text: "外部节奏逼我尽快承诺（过快决定）。" },
    ],
  },

  de: {
    title: "IRM-04 — Irreversibilitäts-Radar",
    subtitle:
      "Bevor du dich festlegst: Irreversibilität, Exit-Kosten und Backup-Raum sichtbar machen.",
    tip: "Tipp: Pro Frage Ja/Nein (Aufnehmen/Nicht aufnehmen) bestätigen. Erst dann wird das Ergebnis freigeschaltet und kann ins Cockpit gelockt werden.",

    confirmed: "Bestätigt",
    notConfirmed: "Nicht bestätigt",
    value: (v) => `Wert: ${v}`,

    yes: "Ja (Aufnehmen)",
    no: "Nein (Nicht aufnehmen)",

    back: "Zurück",
    unlock: "Alle Fragen bestätigen, um Ergebnis zu sehen",
    see: "Ergebnis ansehen",
    count: (a, b) => `${a}/${b} bestätigt`,

    previewTitle: "○ ⟳ ● Vorschau",
    suggestion: "Trigger-Hinweis",
    presence: "Presence Mode",

    high: "hoch",
    mid: "mittel",
    low: "niedrig",

    labels: { I: "Irreversibilität I", B: "Backup B", CG: "Gravity CG" },
    presenceOn: "Trigger empfohlen: Ja",
    presenceOff: "Trigger empfohlen: Nein",

    questions: [
      { id: "importance", text: "Das ist langfristig sehr wichtig (große Wirkung)." },
      { id: "reversibility", text: "Nach der Entscheidung ist Rücknahme/Korrektur schwer (irreversibel)." },
      { id: "exitCost", text: "Ein Exit ist teuer (Zeit/Geld/Beziehungen/Reputation)." },
      { id: "timeLock", text: "Es bindet mich auf einen Zeitpfad (langfristige Bindung)." },
      { id: "stakeholders", text: "Viele Stakeholder — Koordinationskosten steigen schnell." },
      { id: "backupPlan", text: "Ich habe keinen klaren Plan B / keine Rückfallebene." },
      { id: "trialPossible", text: "Ich kann nicht klein testen (kaum Experiment-Option)." },
      { id: "commitmentSpeed", text: "Externer Takt drängt zu schneller Festlegung." },
    ],
  },

  en: {
    title: "IRM-04 — Irreversibility Radar",
    subtitle:
      "Before you commit: make irreversibility, exit cost, and backup space visible.",
    tip: "Tip: confirm each question Yes/No (Include/Not now). Result unlocks only after all are confirmed, then you can lock it into the cockpit.",

    confirmed: "Confirmed",
    notConfirmed: "Not confirmed",
    value: (v) => `Value: ${v}`,

    yes: "Yes (Include)",
    no: "No (Not now)",

    back: "Back",
    unlock: "Complete all questions to unlock result",
    see: "See Result",
    count: (a, b) => `${a}/${b} confirmed`,

    previewTitle: "○ ⟳ ● Preview",
    suggestion: "Trigger suggestion",
    presence: "Presence Mode",

    high: "high",
    mid: "mid",
    low: "low",

    labels: { I: "Irreversibility I", B: "Backup B", CG: "Gravity CG" },
    presenceOn: "Trigger suggested: Yes",
    presenceOff: "Trigger suggested: No",

    questions: [
      { id: "importance", text: "This decision is highly important for my long-term path." },
      { id: "reversibility", text: "Once decided, it’s hard to undo or correct (irreversible)." },
      { id: "exitCost", text: "Exiting would be costly (time/money/relationships/reputation)." },
      { id: "timeLock", text: "It locks me into a trajectory over time (long-term binding)." },
      { id: "stakeholders", text: "Many stakeholders are involved; coordination costs will rise." },
      { id: "backupPlan", text: "I don’t have a clear Plan B / fallback." },
      { id: "trialPossible", text: "I cannot run a small trial first (low experimentability)." },
      { id: "commitmentSpeed", text: "External tempo pushes me to commit too quickly." },
    ],
  },
};

