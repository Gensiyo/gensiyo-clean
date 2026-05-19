import type { Lang } from "@/lib/lang";

export type IRM03Signal =
  | "sleepDebt"
  | "emotionalLoad"
  | "cognitiveOverload"
  | "reactivity"
  | "rigidity"
  | "agencyDrop";

export const mirrorIRM03: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    start: string;
    submit: string;
    restart: string;

    primarySignal: string;
    whyNow: string;

    signals: Record<IRM03Signal, { name: string; reason: string }>;
    questions: Array<{ id: IRM03Signal; text: string }>;

    noteLow: string;
    noteMid: string;
    noteHigh: string;
  }
> = {
  en: {
    title: "IRM-03 — Cognitive Stability",
    subtitle:
      "Check whether your current state supports irreversible action (●).",
    start: "Start Check",
    submit: "See Result",
    restart: "Restart",

    primarySignal: "Primary Signal",
    whyNow: "Why this signal matters",

    signals: {
      sleepDebt: {
        name: "Sleep Debt",
        reason:
          "Sleep loss reduces judgment quality and increases emotional volatility.",
      },
      emotionalLoad: {
        name: "Emotional Load",
        reason: "High affect intensity biases interpretation and narrows options.",
      },
      cognitiveOverload: {
        name: "Cognitive Overload",
        reason:
          "Too many inputs reduce structure recognition and slow correction.",
      },
      reactivity: {
        name: "Reactivity",
        reason: "High reactivity increases the chance of regret under pressure.",
      },
      rigidity: {
        name: "Rigidity",
        reason: "Inability to revise is a warning sign of lock-in.",
      },
      agencyDrop: {
        name: "Agency Drop (DFL↓)",
        reason:
          "When perceived choices collapse, irreversible actions become more likely.",
      },
    },

    questions: [
      {
        id: "sleepDebt",
        text: "My sleep/rest is insufficient for serious decisions.",
      },
      {
        id: "emotionalLoad",
        text: "My emotions are strong enough to bias my judgment.",
      },
      {
        id: "cognitiveOverload",
        text: "I am handling too many inputs to think clearly.",
      },
      { id: "reactivity", text: "I feel reactive and easily triggered right now." },
      {
        id: "rigidity",
        text: "I find it hard to revise my view even with new evidence.",
      },
      {
        id: "agencyDrop",
        text: "It feels like I have fewer choices than I actually do.",
      },
    ],

    noteLow:
      "Stability looks adequate. You can proceed with structured reflection.",
    noteMid: "Stability is mixed. Consider delaying irreversible steps.",
    noteHigh: "Stability is low. Protect the kernel: pause before committing.",
  },

  de: {
    title: "IRM-03 — Kognitive Stabilität",
    subtitle:
      "Prüft, ob dein aktueller Zustand irreversible Schritte trägt (●).",
    start: "Check starten",
    submit: "Ergebnis ansehen",
    restart: "Neu starten",

    primarySignal: "Primäres Signal",
    whyNow: "Warum dieses Signal wichtig ist",

    signals: {
      sleepDebt: {
        name: "Schlafdefizit",
        reason:
          "Schlafmangel senkt Urteilsqualität und erhöht emotionale Schwankung.",
      },
      emotionalLoad: {
        name: "Emotionale Last",
        reason: "Hohe Intensität verzerrt Interpretation und verengt Optionen.",
      },
      cognitiveOverload: {
        name: "Kognitive Überlastung",
        reason:
          "Zu viele Inputs reduzieren Struktur-Erkennung und verlangsamen Korrektur.",
      },
      reactivity: {
        name: "Reaktivität",
        reason: "Hohe Reaktivität erhöht Reue-Risiko unter Druck.",
      },
      rigidity: {
        name: "Rigidität",
        reason: "Nicht revidieren zu können ist ein Warnsignal für Lock-in.",
      },
      agencyDrop: {
        name: "Handlungsfähigkeit sinkt (DFL↓)",
        reason:
          "Wenn Wahlmöglichkeiten subjektiv kollabieren, werden irreversible Schritte wahrscheinlicher.",
      },
    },

    questions: [
      {
        id: "sleepDebt",
        text: "Mein Schlaf/Erholung ist für wichtige Entscheidungen unzureichend.",
      },
      {
        id: "emotionalLoad",
        text: "Meine Emotionen sind stark genug, um mein Urteil zu verzerren.",
      },
      {
        id: "cognitiveOverload",
        text: "Ich habe zu viele Inputs, um klar zu denken.",
      },
      { id: "reactivity", text: "Ich bin gerade reaktiv und leicht triggerbar." },
      {
        id: "rigidity",
        text: "Es fällt mir schwer, meine Sicht trotz neuer Evidenz zu ändern.",
      },
      {
        id: "agencyDrop",
        text: "Es fühlt sich an, als hätte ich weniger Optionen als tatsächlich.",
      },
    ],

    noteLow:
      "Stabilität wirkt ausreichend. Strukturierte Reflexion ist möglich.",
    noteMid: "Stabilität ist gemischt. Irreversible Schritte ggf. verschieben.",
    noteHigh: "Stabilität ist niedrig. Kernel schützen: vor Commitment pausieren.",
  },

  zh: {
    title: "IRM-03 — 认知稳定性",
    subtitle: "检查你当前状态是否支持不可逆行动（●）。",
    start: "开始检测",
    submit: "查看结果",
    restart: "重新开始",

    primarySignal: "主导信号",
    whyNow: "为什么它重要",

    signals: {
      sleepDebt: {
        name: "睡眠负债",
        reason: "睡眠不足会降低判断质量，并放大情绪波动。",
      },
      emotionalLoad: {
        name: "情绪负载",
        reason: "情绪强度过高会扭曲解释框架，压缩选择空间。",
      },
      cognitiveOverload: {
        name: "认知过载",
        reason: "输入过多会削弱结构识别能力，降低纠错速度。",
      },
      reactivity: {
        name: "反应性过强",
        reason: "反应性越强，压力下后悔概率越高。",
      },
      rigidity: {
        name: "僵硬性",
        reason: "难以修正观点是“锁定”的早期信号。",
      },
      agencyDrop: {
        name: "选择感下降（DFL↓）",
        reason: "当选择空间主观坍缩，不可逆行为更容易发生。",
      },
    },

    questions: [
      { id: "sleepDebt", text: "我的睡眠/休息不足以支撑严肃决策。" },
      { id: "emotionalLoad", text: "我的情绪强到足以影响判断。" },
      { id: "cognitiveOverload", text: "我同时处理的信息太多，难以清晰思考。" },
      { id: "reactivity", text: "我现在很容易被触发、反应过快。" },
      { id: "rigidity", text: "即使有新证据，我也很难修正观点。" },
      { id: "agencyDrop", text: "我感觉自己“别无选择”，比现实更强烈。" },
    ],

    noteLow: "稳定性基本足够，可以进入结构化反思。",
    noteMid: "稳定性参差。建议推迟不可逆步骤。",
    noteHigh: "稳定性偏低。保护内核：暂停再承诺。",
  },
};

