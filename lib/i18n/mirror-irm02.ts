import type { Lang } from "@/lib/lang";

export type IRM02Factor =
  | "complexityShock"
  | "timePressure"
  | "infoUncertainty"
  | "narrativeDistortion"
  | "incentiveDistortion"
  | "socialPressure";

export const mirrorIRM02: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    start: string;
    submit: string;
    restart: string;

    primaryFactor: string;
    whyNow: string;

    factors: Record<IRM02Factor, { name: string; reason: string }>;
    questions: Array<{ id: IRM02Factor; text: string }>;

    noteLow: string;
    noteMid: string;
    noteHigh: string;
  }
> = {
  en: {
    title: "IRM-02 — Decision Environment",
    subtitle: "Detect complexity, pressure, and external distortion (Σ).",
    start: "Start Check",
    submit: "See Result",
    restart: "Restart",

    primaryFactor: "Primary Factor",
    whyNow: "Why this factor matters",

    factors: {
      complexityShock: {
        name: "Complexity Shock",
        reason: "When complexity rises faster than structure, errors become invisible.",
      },
      timePressure: {
        name: "Time Pressure",
        reason: "Artificial urgency compresses options and increases lock-in risk.",
      },
      infoUncertainty: {
        name: "Information Uncertainty",
        reason: "Low signal-to-noise pushes premature certainty and narrative grabbing.",
      },
      narrativeDistortion: {
        name: "Narrative Distortion",
        reason: "Dominant stories can replace reality checks with coherence illusions.",
      },
      incentiveDistortion: {
        name: "Incentive Distortion",
        reason: "Bad incentives can make wrong actions look rational in the short term.",
      },
      socialPressure: {
        name: "Social Pressure",
        reason: "Expectation, status, and conformity reduce cognitive sovereignty.",
      },
    },

    questions: [
      { id: "complexityShock", text: "The situation is changing faster than I can structure it." },
      { id: "timePressure", text: "I feel time pressure to decide sooner than is healthy." },
      { id: "infoUncertainty", text: "The information is noisy or incomplete in critical ways." },
      { id: "narrativeDistortion", text: "A dominant narrative is shaping what feels thinkable." },
      { id: "incentiveDistortion", text: "Incentives around me push toward a biased outcome." },
      { id: "socialPressure", text: "Others’ expectations make it harder to stay autonomous." },
    ],

    noteLow: "Environment distortion looks low. You can proceed with structured reflection.",
    noteMid: "Distortion is mixed. Add time, viewpoints, or safeguards before committing.",
    noteHigh: "Distortion is high. Protect optionality: pause or redesign the environment.",
  },

  de: {
    title: "IRM-02 — Entscheidungs-Umfeld",
    subtitle: "Erkennt Komplexität, Druck und externe Verzerrung (Σ).",
    start: "Check starten",
    submit: "Ergebnis ansehen",
    restart: "Neu starten",

    primaryFactor: "Primärer Faktor",
    whyNow: "Warum dieser Faktor wichtig ist",

    factors: {
      complexityShock: {
        name: "Komplexitätsschock",
        reason: "Wenn Komplexität schneller wächst als Struktur, werden Fehler unsichtbar.",
      },
      timePressure: {
        name: "Zeitdruck",
        reason: "Künstliche Dringlichkeit komprimiert Optionen und erhöht Lock-in-Risiko.",
      },
      infoUncertainty: {
        name: "Informations-Unsicherheit",
        reason: "Niedriges Signal-Rausch-Verhältnis fördert vorschnelle Gewissheit.",
      },
      narrativeDistortion: {
        name: "Narrativ-Verzerrung",
        reason: "Dominante Stories ersetzen Realitätschecks durch Kohärenz-Illusionen.",
      },
      incentiveDistortion: {
        name: "Anreiz-Verzerrung",
        reason: "Falsche Anreize lassen kurzfristig falsches Handeln rational erscheinen.",
      },
      socialPressure: {
        name: "Sozialer Druck",
        reason: "Erwartung, Status und Konformität reduzieren kognitive Souveränität.",
      },
    },

    questions: [
      { id: "complexityShock", text: "Die Lage verändert sich schneller, als ich sie strukturieren kann." },
      { id: "timePressure", text: "Ich spüre Zeitdruck, früher zu entscheiden als gesund ist." },
      { id: "infoUncertainty", text: "Informationen sind in wichtigen Punkten unvollständig oder verrauscht." },
      { id: "narrativeDistortion", text: "Ein dominantes Narrativ beeinflusst, was überhaupt denkbar wirkt." },
      { id: "incentiveDistortion", text: "Anreize um mich herum drücken in Richtung eines verzerrten Outcomes." },
      { id: "socialPressure", text: "Erwartungen anderer erschweren es, autonom zu bleiben." },
    ],

    noteLow: "Umfeld-Verzerrung wirkt niedrig. Strukturierte Reflexion ist möglich.",
    noteMid: "Verzerrung ist gemischt. Zeit/Ansichten/Schutzmechanismen ergänzen.",
    noteHigh: "Verzerrung ist hoch. Optionalität schützen: pausieren oder Umfeld redesignen.",
  },

  zh: {
    title: "IRM-02 — 决策环境",
    subtitle: "识别复杂性、压力与外部扭曲（Σ）。",
    start: "开始检测",
    submit: "查看结果",
    restart: "重新开始",

    primaryFactor: "主导因素",
    whyNow: "为什么它重要",

    factors: {
      complexityShock: {
        name: "复杂性冲击",
        reason: "当复杂性增长快于结构化能力，错误会变得不可见。",
      },
      timePressure: {
        name: "时间压力",
        reason: "人为紧迫会压缩选择空间，提高锁定风险。",
      },
      infoUncertainty: {
        name: "信息不确定",
        reason: "关键信息噪声大/缺失会诱发过早确定性。",
      },
      narrativeDistortion: {
        name: "叙事扭曲",
        reason: "主导叙事可能用“自洽感”替代现实检验。",
      },
      incentiveDistortion: {
        name: "激励扭曲",
        reason: "错误激励会让短期错误看起来“合理”。",
      },
      socialPressure: {
        name: "社会压力",
        reason: "期待、地位与从众会削弱认知主权。",
      },
    },

    questions: [
      { id: "complexityShock", text: "局势变化太快，超过了我结构化理解的速度。" },
      { id: "timePressure", text: "我感到被迫更快做决定，而这并不健康。" },
      { id: "infoUncertainty", text: "关键信息在重要方面存在噪声或缺失。" },
      { id: "narrativeDistortion", text: "某种主导叙事正在影响“什么是可想的”。" },
      { id: "incentiveDistortion", text: "周围的激励在推向一个偏置的结果。" },
      { id: "socialPressure", text: "他人的期待让我更难保持自主。" },
    ],

    noteLow: "环境扭曲较低，可以进入结构化反思。",
    noteMid: "环境扭曲参差。建议增加时间、视角或护栏再承诺。",
    noteHigh: "环境扭曲偏高。保护选择空间：暂停或重设计环境。",
  },
};

