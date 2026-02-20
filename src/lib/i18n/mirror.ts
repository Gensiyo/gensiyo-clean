// src/lib/i18n/mirror.ts
export type Locale = "en" | "de" | "zh";

export const mirrorDict: Record<
  Locale,
  {
    title: string;
    line: string;
    hint: string;
    modules: {
      irm01: { subtitle: string; description: string };
      irm02: { subtitle: string; description: string };
      irm03: { subtitle: string; description: string };
    };
    cta: { mvp: string; questions: string };
    footer: string;
  }
> = {
  en: {
    title: "Mirror",
    line: "Before irreversible steps: check conditions, not people.",
    hint: "Before irreversible steps, evaluate drivers, environment, and stability.",
    modules: {
      irm01: {
        subtitle: "Decision Driver",
        description: "Identify what is currently steering your decision.",
      },
      irm02: {
        subtitle: "Decision Environment",
        description: "Detect complexity, pressure, and external distortion.",
      },
      irm03: {
        subtitle: "Cognitive Stability",
        description: "Check whether your current state supports irreversible action.",
      },
    },
    cta: { mvp: "Open MVP", questions: "Mirror Questions" },
    footer: "No scoring. No ranking. Human judgment remains final.",
  },

  de: {
    title: "Mirror",
    line: "Vor irreversiblen Schritten: Bedingungen prüfen, nicht Menschen.",
    hint: "Vor irreversiblen Schritten: Treiber, Umfeld und Stabilität prüfen.",
    modules: {
      irm01: {
        subtitle: "Entscheidungs-Treiber",
        description: "Erkenne, was deine Entscheidung gerade steuert.",
      },
      irm02: {
        subtitle: "Entscheidungs-Umfeld",
        description: "Erkenne Komplexität, Druck und externe Verzerrungen.",
      },
      irm03: {
        subtitle: "Kognitive Stabilität",
        description: "Prüfe, ob dein Zustand irreversibles Handeln trägt.",
      },
    },
    cta: { mvp: "MVP öffnen", questions: "Mirror Fragen" },
    footer: "Kein Scoring. Kein Ranking. Menschliches Urteil bleibt final.",
  },

  zh: {
    title: "Mirror",
    line: "在不可逆之前：检查条件，而不是评判人。",
    hint: "在不可逆之前：评估驱动力、环境与稳定性。",
    modules: {
      irm01: {
        subtitle: "决策驱动力",
        description: "识别当前正在牵引你的内在吸引子。",
      },
      irm02: {
        subtitle: "决策环境",
        description: "识别复杂性、压力与外部扭曲源。",
      },
      irm03: {
        subtitle: "认知稳定性",
        description: "检查当前状态是否支持不可逆行动。",
      },
    },
    cta: { mvp: "打开 MVP", questions: "Mirror 问题" },
    footer: "不评分、不排名。最终判断权始终属于你。",
  },
};

