// src/lib/i18n/mirror-irm01.ts
import type { Lang } from "@/lib/mdx";

export type IRM01Question = { id: string; text: string };
export type IRM01DriverKey = "pressure" | "attention" | "reversibility";

export type IRM01Dict = {
  title: string;
  subtitle: string;
  statusOnly: string;

  stepLabel: string;
  answeredLabel: string;

  yes: string;
  no: string;
  pause: string;
  back: string;
  exit: string;

  resultTitle: string;
  resultSubtitle: string;

  riskFlagGreen: string;
  riskFlagAmber: string;
  riskFlagRed: string;

  nextGreen: string;
  nextAmber: string;
  nextRed: string;

  // ✅ Green path (always Optionality)
  nextHrefGreen: string;
  nextCtaGreen: string;

  // ✅ Primary driver
  primaryDriverTitle: string;

  // ✅ NEW: driver reason line
  driverReasonTitle: string;
  driverReasonTpl: string; // uses {driver} {n} {max}

  // ✅ Driver routing (Amber/Red use these)
  drivers: Record<
    IRM01DriverKey,
    {
      label: string;
      href: string;
      cta: string;
    }
  >;

  boundaryNote: string;
  openMapHint: string;
  backToMirror: string;
  irreversibleHarmLink: string;

  questions: IRM01Question[];
};

const EN: IRM01Dict = {
  title: "IRM-01 · Decision Condition Check",
  subtitle: "Status only. No scoring shown.",
  statusOnly: "Check conditions, not people.",

  stepLabel: "Step {cur} / {total}",
  answeredLabel: "{n} answered",

  yes: "Yes",
  no: "No",
  pause: "Pause",
  back: "Back",
  exit: "Exit",

  resultTitle: "Decision State",
  resultSubtitle: "This reflects conditions, not judgment.",

  riskFlagGreen: "Conditions appear stable.",
  riskFlagAmber: "Proceed slowly.",
  riskFlagRed: "Delay strongly recommended.",

  nextGreen: "You may continue.",
  nextAmber: "Slow down before irreversible steps.",
  nextRed: "Stop. Return later when conditions are safer.",

  nextHrefGreen: "/learn/cognitive-economy/optionality",
  nextCtaGreen: "Go to Optionality →",

  primaryDriverTitle: "Primary driver",

  driverReasonTitle: "Why",
  driverReasonTpl: "{driver} has the most YES signals ({n} / {max}).",

  drivers: {
    pressure: {
      label: "Pressure",
      href: "/learn/decision-making-basics/triage",
      cta: "Go to Triage →",
    },
    attention: {
      label: "Attention",
      href: "/learn/cognitive-hygiene/attention",
      cta: "Go to Attention →",
    },
    reversibility: {
      label: "Reversibility",
      href: "/learn/foundations/irreversible-harm",
      cta: "Go to Irreversible Harm →",
    },
  },

  boundaryNote:
    "This mirror slows decisions. It should not be used to pressure agreement or assign blame.",

  openMapHint: "Open Cognitive Map →",
  backToMirror: "Back to Mirror",
  irreversibleHarmLink: "What is irreversible harm? →",

  questions: [
    { id: "pressure", text: "Is there pressure to decide quickly?" },
    { id: "urgency", text: "Does delay feel unusually dangerous right now?" },
    { id: "fear", text: "Is fear, threat, or anxiety influencing your thinking?" },
    {
      id: "attention",
      text: "Is your attention strongly pulled by external signals (news, authority, conflict)?",
    },
    { id: "narrative", text: "Are you compressing complexity into a single story or slogan?" },
    { id: "certainty", text: "Do you feel unusually certain (or morally certain) right now?" },
    { id: "info_gap", text: "Is key information missing or controlled by others?" },
    { id: "reversibility", text: "Could this step become hard to reverse once taken?" },
    { id: "responsibility", text: "Could consequences fall on others irreversibly?" },
  ],
};

const DE: IRM01Dict = {
  ...EN,
  title: "IRM-01 · Entscheidungsbedingungen-Check",
  subtitle: "Nur Status. Keine Scores.",
  statusOnly: "Bedingungen prüfen, nicht Menschen.",

  stepLabel: "Schritt {cur} / {total}",
  answeredLabel: "{n} beantwortet",

  yes: "Ja",
  no: "Nein",
  pause: "Pause",
  back: "Zurück",
  exit: "Beenden",

  resultTitle: "Entscheidungszustand",
  resultSubtitle: "Das spiegelt Bedingungen, kein Urteil.",

  riskFlagGreen: "Bedingungen wirken stabil.",
  riskFlagAmber: "Langsam vorgehen.",
  riskFlagRed: "Starke Empfehlung: verschieben.",

  nextGreen: "Du kannst fortfahren.",
  nextAmber: "Tempo reduzieren, bevor es irreversibel wird.",
  nextRed: "Stopp. Später zurückkehren, wenn es sicherer ist.",

  nextCtaGreen: "Weiter zu Optionalität →",

  primaryDriverTitle: "Haupttreiber",

  driverReasonTitle: "Warum",
  driverReasonTpl: "{driver} hat die meisten JA-Signale ({n} / {max}).",

  drivers: {
    pressure: {
      label: "Druck",
      href: "/learn/decision-making-basics/triage",
      cta: "Weiter zu Triage →",
    },
    attention: {
      label: "Aufmerksamkeit",
      href: "/learn/cognitive-hygiene/attention",
      cta: "Weiter zu Aufmerksamkeit →",
    },
    reversibility: {
      label: "Irreversibilität",
      href: "/learn/foundations/irreversible-harm",
      cta: "Weiter zu irreversiblen Schäden →",
    },
  },

  irreversibleHarmLink: "Was ist irreversibler Schaden? →",

  questions: [
    { id: "pressure", text: "Besteht Druck, schnell zu entscheiden?" },
    { id: "urgency", text: "Fühlt sich Verzögerung gerade ungewöhnlich gefährlich an?" },
    { id: "fear", text: "Beeinflussen Angst, Bedrohung oder Unruhe dein Denken?" },
    {
      id: "attention",
      text: "Wird deine Aufmerksamkeit stark von außen gezogen (News, Autorität, Konflikt)?",
    },
    { id: "narrative", text: "Reduzierst du Komplexität auf eine einzige Geschichte oder Parole?" },
    { id: "certainty", text: "Fühlst du dich ungewöhnlich sicher (oder moralisch sicher)?" },
    { id: "info_gap", text: "Fehlen entscheidende Informationen oder werden sie von anderen kontrolliert?" },
    { id: "reversibility", text: "Könnte dieser Schritt schwer rückgängig zu machen sein?" },
    { id: "responsibility", text: "Könnten irreversible Folgen andere treffen?" },
  ],
};

const ZH: IRM01Dict = {
  ...EN,
  title: "IRM-01 · 决策条件检查",
  subtitle: "仅状态，不显示分数。",
  statusOnly: "检查条件，而不是评判人。",

  stepLabel: "第 {cur} / {total} 题",
  answeredLabel: "已回答 {n} 题",

  yes: "是",
  no: "否",
  pause: "暂停",
  back: "返回",
  exit: "退出",

  resultTitle: "决策状态",
  resultSubtitle: "这反映条件，而非评判。",

  riskFlagGreen: "条件看起来较稳定。",
  riskFlagAmber: "建议放慢推进。",
  riskFlagRed: "强烈建议延迟决策。",

  nextGreen: "你可以继续。",
  nextAmber: "先降压，再做不可逆步骤。",
  nextRed: "先停止。待条件更安全时再回来。",

  nextCtaGreen: "进入 Optionality →",

  primaryDriverTitle: "主要驱动",

  driverReasonTitle: "原因",
  driverReasonTpl: "{driver} 的 YES 信号最多（{n} / {max}）。",

  drivers: {
    pressure: {
      label: "压力",
      href: "/learn/decision-making-basics/triage",
      cta: "进入 Triage →",
    },
    attention: {
      label: "注意力",
      href: "/learn/cognitive-hygiene/attention",
      cta: "进入 注意力 →",
    },
    reversibility: {
      label: "可逆性",
      href: "/learn/foundations/irreversible-harm",
      cta: "进入 不可逆伤害 →",
    },
  },

  irreversibleHarmLink: "什么是不可逆伤害？→",

  questions: [
    { id: "pressure", text: "是否存在必须快速决定的压力？" },
    { id: "urgency", text: "延迟是否在此刻显得异常危险？" },
    { id: "fear", text: "恐惧、威胁或焦虑是否正在影响你的判断？" },
    { id: "attention", text: "你的注意力是否被外部信号强烈牵引（新闻/权威/冲突）？" },
    { id: "narrative", text: "你是否把复杂性压缩成单一叙事或口号？" },
    { id: "certainty", text: "你是否感到异常确定（或道德确定）？" },
    { id: "info_gap", text: "关键信息是否缺失，或被他人控制？" },
    { id: "reversibility", text: "这一步一旦做出，是否可能难以撤回？" },
    { id: "responsibility", text: "后果是否可能对他人造成不可逆影响？" },
  ],
};

export function getIRM01Dict(lang: Lang): IRM01Dict {
  if (lang === "de") return DE;
  if (lang === "zh") return ZH;
  return EN;
}

