import type { Lang } from "@/lib/lang";

export type IRM01Driver =
  | "certaintySeeking"
  | "lossAvoidance"
  | "identityProtection"
  | "opportunityPull"
  | "externalPressure"
  | "explorationDrive";

export const mirrorIRM01: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    start: string;
    submit: string;
    restart: string;

    primaryDriver: string;
    whyNow: string;

    drivers: Record<IRM01Driver, { name: string; reason: string }>;
    questions: Array<{ id: IRM01Driver; text: string }>;

    noteLow: string;
    noteMid: string;
    noteHigh: string;
  }
> = {
  en: {
    title: "IRM-01 — Decision Driver",
    subtitle: "Detect the dominant internal attractor (∇Φ).",
    start: "Start Check",
    submit: "See Result",
    restart: "Restart",

    primaryDriver: "Primary Driver",
    whyNow: "Why this driver matters",

    drivers: {
      certaintySeeking: {
        name: "Certainty Seeking",
        reason: "Desire to reduce ambiguity may push premature closure.",
      },
      lossAvoidance: {
        name: "Loss Avoidance",
        reason: "Fear of loss often amplifies irreversible commitments.",
      },
      identityProtection: {
        name: "Identity Protection",
        reason: "Decisions may defend self-image rather than reality.",
      },
      opportunityPull: {
        name: "Opportunity Pull",
        reason: "Strong upside attraction can hide structural risks.",
      },
      externalPressure: {
        name: "External Pressure",
        reason: "Social or institutional expectations distort autonomy.",
      },
      explorationDrive: {
        name: "Exploration Drive",
        reason: "Curiosity expands options but may reduce focus.",
      },
    },

    questions: [
      { id: "certaintySeeking", text: "I want clarity quickly, even if information is incomplete." },
      { id: "lossAvoidance", text: "I feel pressure to avoid loss more than to pursue gain." },
      { id: "identityProtection", text: "This decision feels tied to how I see myself." },
      { id: "opportunityPull", text: "The opportunity feels hard to ignore." },
      { id: "externalPressure", text: "Others’ expectations strongly influence this decision." },
      { id: "explorationDrive", text: "Part of me wants to explore rather than decide." },
    ],

    noteLow: "Drivers appear balanced. Internal attractor pressure is moderate.",
    noteMid: "A dominant attractor is forming. Consider alternative framings before commitment.",
    noteHigh: "A strong attractor is present. Pause before irreversible steps.",
  },

  de: {
    title: "IRM-01 — Entscheidungs-Treiber",
    subtitle: "Erkennt den dominanten inneren Attraktor (∇Φ).",
    start: "Check starten",
    submit: "Ergebnis ansehen",
    restart: "Neu starten",

    primaryDriver: "Primärer Treiber",
    whyNow: "Warum dieser Treiber wichtig ist",

    drivers: {
      certaintySeeking: { name: "Sicherheitsbedürfnis", reason: "Der Wunsch nach Klarheit kann zu vorschnellem Abschluss führen." },
      lossAvoidance: { name: "Verlustvermeidung", reason: "Verlustangst verstärkt irreversible Commitments." },
      identityProtection: { name: "Identitätsschutz", reason: "Entscheidungen verteidigen ggf. Selbstbilder statt Realität." },
      opportunityPull: { name: "Chancenanziehung", reason: "Starker Upside kann strukturelle Risiken verdecken." },
      externalPressure: { name: "Externer Druck", reason: "Erwartungen verzerren Autonomie." },
      explorationDrive: { name: "Explorationsdrang", reason: "Neugier erweitert Optionen, reduziert aber Fokus." },
    },

    questions: [
      { id: "certaintySeeking", text: "Ich möchte schnell Klarheit, auch bei unvollständigen Informationen." },
      { id: "lossAvoidance", text: "Ich vermeide Verlust stärker, als ich Gewinn suche." },
      { id: "identityProtection", text: "Diese Entscheidung ist mit meinem Selbstbild verbunden." },
      { id: "opportunityPull", text: "Die Chance ist schwer zu ignorieren." },
      { id: "externalPressure", text: "Erwartungen anderer beeinflussen mich stark." },
      { id: "explorationDrive", text: "Ein Teil von mir möchte eher erkunden als entscheiden." },
    ],

    noteLow: "Treiber wirken ausgeglichen. Der innere Druck ist moderat.",
    noteMid: "Ein Attraktor beginnt zu dominieren. Alternative Rahmungen prüfen.",
    noteHigh: "Ein starker Attraktor ist aktiv — vor irreversiblen Schritten pausieren.",
  },

  zh: {
    title: "IRM-01 — 决策驱动力",
    subtitle: "识别主导你的内在吸引子（∇Φ）。",
    start: "开始检测",
    submit: "查看结果",
    restart: "重新开始",

    primaryDriver: "主导驱动力",
    whyNow: "为什么它重要",

    drivers: {
      certaintySeeking: { name: "确定性追求", reason: "急于消除不确定可能导致过早决策。" },
      lossAvoidance: { name: "损失规避", reason: "对损失的恐惧会放大不可逆承诺。" },
      identityProtection: { name: "身份保护", reason: "决策可能在维护自我形象而非现实。" },
      opportunityPull: { name: "机会吸引", reason: "强烈机会感可能掩盖结构风险。" },
      externalPressure: { name: "外部压力", reason: "社会或制度期待可能扭曲自主判断。" },
      explorationDrive: { name: "探索驱动", reason: "好奇扩大可能性但降低聚焦。" },
    },

    questions: [
      { id: "certaintySeeking", text: "我希望尽快获得确定性，即使信息不足。" },
      { id: "lossAvoidance", text: "我更想避免损失，而不是追求收益。" },
      { id: "identityProtection", text: "这个决定与我如何看待自己有关。" },
      { id: "opportunityPull", text: "这个机会让我难以忽视。" },
      { id: "externalPressure", text: "他人的期待强烈影响我。" },
      { id: "explorationDrive", text: "我更想探索，而不是立即决定。" },
    ],

    noteLow: "驱动力较为平衡。内在吸引子压力较低。",
    noteMid: "某个吸引子开始占主导。建议先换一个解释框架再承诺。",
    noteHigh: "强吸引子存在。建议暂停不可逆行动。",
  },
};

