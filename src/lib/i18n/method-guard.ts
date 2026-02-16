// src/lib/i18n/method-guard.ts
export type Lang = "en" | "de" | "zh";

export type MethodGuardDict = {
  title: string;
  subtitle: string;

  statusOnly: string;
  why: string;

  q1: string;
  q2: string;
  q3: string;

  yes: string;
  no: string;

  riskStopTitle: string;
  riskStopBody1: string;
  riskStopBody2: string;

  okTitle: string;
  okBody: string;

  goIRM02: string;
  goIRM03: string;
  continueC3R: string;
};

const en: MethodGuardDict = {
  title: "Irreversibility Guard",
  subtitle: "A small gate inside Method. It protects reversibility before structured reasoning.",
  statusOnly: "Status only. No scoring.",
  why: "If any lock-in signal is present, do not optimize. Restore reversibility first.",

  q1: "Could this create a permanent record or public stance that is hard to undo?",
  q2: "Is exit permission unclear or punished (pressure, threats, moral blame)?",
  q3: "Could consequences fall on someone else irreversibly?",

  yes: "Yes",
  no: "No",

  riskStopTitle: "Stop: lock-in risk detected",
  riskStopBody1: "Do not proceed into optimization under lock-in pressure.",
  riskStopBody2: "Return to Mirror to restore time, distance, and boundary.",

  okTitle: "OK: no lock-in signal detected",
  okBody: "You may continue into C³R. Proceed carefully.",

  goIRM02: "Go to IRM-02 (Cooling) →",
  goIRM03: "Go to IRM-03 (Boundary) →",
  continueC3R: "Continue →",
};

const de: MethodGuardDict = {
  title: "Irreversibilitäts-Schutz",
  subtitle: "Ein kleines Gate in Method. Es schützt Reversibilität vor strukturierter Optimierung.",
  statusOnly: "Nur Status. Keine Scores.",
  why: "Wenn ein Lock-in-Signal aktiv ist: nicht optimieren. Erst Reversibilität wiederherstellen.",

  q1: "Entsteht ein dauerhafter Eintrag oder eine öffentliche Position, die schwer rückgängig ist?",
  q2: "Ist Ausstieg unklar oder wird bestraft (Druck, Drohung, Moralvorwurf)?",
  q3: "Könnten Folgen andere irreversibel treffen?",

  yes: "Ja",
  no: "Nein",

  riskStopTitle: "Stopp: Lock-in-Risiko erkannt",
  riskStopBody1: "Nicht unter Lock-in-Druck optimieren.",
  riskStopBody2: "Zurück zu Mirror: Zeit, Distanz und Grenze wiederherstellen.",

  okTitle: "OK: kein Lock-in-Signal erkannt",
  okBody: "Du kannst in C³R weitergehen. Vorsichtig fortfahren.",

  goIRM02: "Zu IRM-02 (Cooling) →",
  goIRM03: "Zu IRM-03 (Boundary) →",
  continueC3R: "Weiter →",
};

const zh: MethodGuardDict = {
  title: "不可逆锁定检测",
  subtitle: "Method 内部的小门槛：在进入结构化决策之前，先保护可逆性。",
  statusOnly: "仅状态，不显示评分。",
  why: "只要出现锁定信号，就不要进入优化；先恢复可逆性。",

  q1: "这一步会产生难以撤回的“公开立场/永久记录”吗？",
  q2: "离开许可是否不清楚，或退出会被惩罚（压力、威胁、道德指责）？",
  q3: "后果是否可能不可逆地落在他人身上？",

  yes: "是",
  no: "否",

  riskStopTitle: "暂停：检测到锁定风险",
  riskStopBody1: "在锁定压力下不要进入优化。",
  riskStopBody2: "回到 Mirror：恢复时间、距离与边界。",

  okTitle: "通过：未检测到锁定信号",
  okBody: "你可以继续进入 C³R，但仍请谨慎推进。",

  goIRM02: "进入 IRM-02（冷却）→",
  goIRM03: "进入 IRM-03（边界）→",
  continueC3R: "继续 →",
};

export function getMethodGuardDict(lang: Lang): MethodGuardDict {
  if (lang === "de") return de;
  if (lang === "zh") return zh;
  return en;
}

