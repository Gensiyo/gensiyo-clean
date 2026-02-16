// src/lib/i18n/mirror-irm02.ts
import type { Lang } from "@/lib/mdx";

export type IRM02Choice = { id: string; text: string };

export type IRM02Dict = {
  title: string;
  subtitle: string;
  statusOnly: string;

  stepLabel: string;

  yes: string; // （保留字段，IRM02不一定用到）
  no: string;
  next: string;
  pause: string;
  back: string;
  exit: string;

  boundaryNote: string;
  backToMirror: string;
  goLearn: string;
  goMethod: string;

  hrefMirror: string;
  hrefLearn: string;
  hrefMethod: string;

  // Steps
  s1Title: string;
  s1Prompt: string;
  s1Choices: IRM02Choice[];

  s2Title: string;
  s2Prompt: string;
  s2Choices: IRM02Choice[];

  s3Title: string;
  s3Prompt: string;
  s3Hint: string;
  s3Choices: IRM02Choice[];

  s4Title: string;
  s4Prompt: string;
  s4Choices: IRM02Choice[];

  // Result
  resultTitle: string;
  resultSubtitle: string;

  cooledYes: string;
  cooledNo: string;

  statusLine1: string;
  statusLine2: string;
};

const COMMON = {
  hrefMirror: "/mirror",
  hrefLearn: "/learn/cognitive-economy",
  hrefMethod: "/method",
};

const EN: IRM02Dict = {
  title: "IRM-02 · Cooling Layer",
  subtitle: "Restore psychological distance before irreversible steps.",
  statusOnly: "Status only. No scoring.",

  stepLabel: "Step {cur} / {total}",

  yes: "Yes",
  no: "No",
  next: "Next",
  pause: "Pause",
  back: "Back",
  exit: "Exit",

  boundaryNote:
    "This layer is designed to slow the moment. Do not use it to pressure agreement or assign blame.",
  backToMirror: "Back to Mirror",
  goLearn: "Go to Learn",
  goMethod: "Go to Method",

  ...COMMON,

  s1Title: "Time perception",
  s1Prompt: "Does it feel less urgent than before?",
  s1Choices: [
    { id: "no_change", text: "Still feels urgent" },
    { id: "some_doubt", text: "Slightly less urgent" },
    { id: "feels_different", text: "Noticeably calmer" },
  ],

  s2Title: "Distance",
  s2Prompt: "Can you hold uncertainty for a moment without forcing closure?",
  s2Choices: [
    { id: "yes_speed", text: "No — I feel pushed to decide now" },
    { id: "unsure", text: "Not sure yet" },
    { id: "no_slow", text: "Yes — I can slow down" },
  ],

  s3Title: "Irreversible surface",
  s3Prompt: "Name what could become irreversible (select any that apply).",
  s3Hint: "Naming the surface often restores caution.",
  s3Choices: [
    { id: "reputation", text: "Reputation / record" },
    { id: "relationship", text: "Relationship / trust" },
    { id: "legal", text: "Legal / compliance" },
    { id: "options", text: "Exit path / options" },
    { id: "financial", text: "Financial damage" },
    { id: "unknown", text: "Not sure / unclear" },
  ],

  s4Title: "Next step",
  s4Prompt: "Choose the safest next action that preserves reversibility.",
  s4Choices: [
    { id: "pause", text: "Pause the decision (protect reversibility)" },
    { id: "proceed", text: "Proceed carefully (with safeguards)" },
    { id: "return", text: "Return to Mirror (re-check conditions)" },
  ],

  resultTitle: "Cooling status",
  resultSubtitle: "This reflects readiness, not judgment.",

  cooledYes: "Cooling signals present.",
  cooledNo: "Cooling not established yet.",

  statusLine1: "If the downside is irreversible, your threshold should rise.",
  statusLine2: "Your goal here is distance — not certainty.",
};

const DE: IRM02Dict = {
  ...EN,
  title: "IRM-02 · Abkühl-Schicht",
  subtitle: "Psychologische Distanz herstellen – bevor es irreversibel wird.",
  statusOnly: "Nur Status. Keine Scores.",

  stepLabel: "Schritt {cur} / {total}",

  next: "Weiter",
  pause: "Pause",
  back: "Zurück",
  exit: "Beenden",

  boundaryNote:
    "Diese Schicht verlangsamt den Moment. Nicht nutzen, um Zustimmung zu erzwingen oder Schuld zuzuweisen.",
  backToMirror: "Zurück zu Mirror",
  goLearn: "Weiter zu Learn",
  goMethod: "Weiter zu Method",

  s1Title: "Zeitgefühl",
  s1Prompt: "Fühlt es sich weniger dringend an als zuvor?",
  s1Choices: [
    { id: "no_change", text: "Es fühlt sich weiterhin dringend an" },
    { id: "some_doubt", text: "Etwas weniger dringend" },
    { id: "feels_different", text: "Spürbar ruhiger" },
  ],

  s2Title: "Distanz",
  s2Prompt: "Kannst du Unsicherheit kurz halten, ohne sofort „abschließen“ zu müssen?",
  s2Choices: [
    { id: "yes_speed", text: "Nein – ich fühle mich zum Jetzt-Entscheiden gedrängt" },
    { id: "unsure", text: "Noch unklar" },
    { id: "no_slow", text: "Ja – ich kann verlangsamen" },
  ],

  s3Title: "Irreversible Oberfläche",
  s3Prompt: "Benenne, was irreversibel werden könnte (mehrfach möglich).",
  s3Hint: "Benennen stellt oft Vorsicht wieder her.",
  s3Choices: [
    { id: "reputation", text: "Ruf / Akte" },
    { id: "relationship", text: "Beziehung / Vertrauen" },
    { id: "legal", text: "Recht / Compliance" },
    { id: "options", text: "Exit-Pfad / Optionen" },
    { id: "financial", text: "Finanzieller Schaden" },
    { id: "unknown", text: "Unklar / nicht sicher" },
  ],

  s4Title: "Nächster Schritt",
  s4Prompt: "Wähle den sichersten nächsten Schritt, der Reversibilität schützt.",
  s4Choices: [
    { id: "pause", text: "Entscheidung pausieren (Reversibilität schützen)" },
    { id: "proceed", text: "Vorsichtig fortfahren (mit Sicherungen)" },
    { id: "return", text: "Zurück zu Mirror (Bedingungen neu prüfen)" },
  ],
};

const ZH: IRM02Dict = {
  ...EN,
  title: "IRM-02 · 冷却层",
  subtitle: "在不可逆步骤前，先恢复心理距离。",
  statusOnly: "仅状态，不显示分数。",

  stepLabel: "第 {cur} / {total} 步",

  next: "下一步",
  pause: "暂停",
  back: "返回",
  exit: "退出",

  boundaryNote:
    "本冷却层用于降低冲动、恢复距离感；不得用于施压同意或归咎责任。",
  backToMirror: "返回 Mirror",
  goLearn: "进入 Learn",
  goMethod: "进入 Method",

  s1Title: "时间感",
  s1Prompt: "现在是否比刚才感觉没那么紧急？",
  s1Choices: [
    { id: "no_change", text: "仍然很紧急" },
    { id: "some_doubt", text: "稍微没那么紧急" },
    { id: "feels_different", text: "明显更平静" },
  ],

  s2Title: "心理距离",
  s2Prompt: "你能否暂时容纳不确定，而不急于“锁定结论”？",
  s2Choices: [
    { id: "yes_speed", text: "不能——我感觉必须立刻决定" },
    { id: "unsure", text: "还不确定" },
    { id: "no_slow", text: "可以——我能放慢节奏" },
  ],

  s3Title: "不可逆表面",
  s3Prompt: "点名：哪些东西一旦发生会很难修复？（可多选）",
  s3Hint: "把“不可逆表面”说清楚，往往能恢复谨慎。",
  s3Choices: [
    { id: "reputation", text: "声誉 / 记录" },
    { id: "relationship", text: "关系 / 信任" },
    { id: "legal", text: "法律 / 合规" },
    { id: "options", text: "退出通道 / 可选性" },
    { id: "financial", text: "财务伤害" },
    { id: "unknown", text: "不确定 / 仍不清晰" },
  ],

  s4Title: "下一步选择",
  s4Prompt: "选择一个最安全的下一步：优先保护可逆性。",
  s4Choices: [
    { id: "pause", text: "暂停决策（保护可逆性）" },
    { id: "proceed", text: "谨慎推进（带防护措施）" },
    { id: "return", text: "回到 Mirror（重新检查条件）" },
  ],

  resultTitle: "冷却状态",
  resultSubtitle: "这反映准备度，而非评判。",

  cooledYes: "已出现冷却信号。",
  cooledNo: "冷却尚未建立。",

  statusLine1: "若代价不可逆，你的阈值必须提高。",
  statusLine2: "此处目标是“距离感”，不是“确定性”。",
};

export function getIRM02Dict(lang: Lang): IRM02Dict {
  if (lang === "de") return DE;
  if (lang === "zh") return ZH;
  return EN;
}

