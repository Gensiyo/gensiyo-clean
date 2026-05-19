// src/lib/gen-invest/civilizationScaleDict.ts
import type { Lang } from "@/lib/lang";
import type { ClimateWeatherKind } from "@/lib/gen-invest/climateStorage";

export type CivScaleBand = "micro" | "meso" | "macro";

export type CivScaleCopy = {
  title: string;
  bandLabel: string;
  band: Record<CivScaleBand, { name: string; desc: string }>;
  mappingTitle: string;
  mapping: Record<
    ClimateWeatherKind,
    {
      label: string;
      personal: string;
      civilizational: string;
      governanceHint: string;
      actionWindow: string;
    }
  >;
  muTitle: string;
  muBands: {
    low: { name: string; hint: string };
    mid: { name: string; hint: string };
    high: { name: string; hint: string };
  };
};

export const CIV_SCALE_DICT: Record<Lang, CivScaleCopy> = {
  zh: {
    title: "Civilization Scale Mapping（文明尺度映射）",
    bandLabel: "尺度",
    band: {
      micro: { name: "Micro（个体）", desc: "注意力/情绪/关系修复窗口。目标：可修正。"},
      meso: { name: "Meso（组织）", desc: "流程/协作/激励与失真。目标：可追责且不惩罚提问。"},
      macro:{ name: "Macro（文明）", desc: "动量管理、风险扩散与不可逆阈值。目标：稳态与自修复。"},
    },
    mappingTitle: "时间气候 → 文明含义",
    mapping: {
      clear: {
        label: "晴 / Clear",
        personal: "注意力场稳定：可以推进，但仍保留可修正。",
        civilizational: "稳定文明往往更安静：它在管理动量，而非展示力量。",
        governanceHint: "治理提示：允许试验，但保持回滚路径与记录。",
        actionWindow: "行动窗口：推进/建设/学习（可小步快跑）。",
      },
      fog: {
        label: "雾 / Fog",
        personal: "信息密度高但可见度低：先澄清，再推进。",
        civilizational: "雾态文明容易被叙事替代事实：误判会累积为系统性偏航。",
        governanceHint: "治理提示：提升透明度/可解释性；减少一次性大承诺。",
        actionWindow: "行动窗口：问清楚、补证据、先做可逆试验。",
      },
      storm: {
        label: "风暴 / Storm",
        personal: "压力+噪声在拉扯：先稳定 Kernel，再谈推进。",
        civilizational: "风暴态文明最危险：速度替代审慎，强度替代正确。",
        governanceHint: "治理提示：触发“暂停环”；把决策拆成可逆子步。",
        actionWindow: "行动窗口：暂停、降噪、减少暴露面（先保可修正）。",
      },
      drought: {
        label: "干旱 / Drought",
        personal: "能量与恢复不足：推进会变成透支。",
        civilizational: "干旱态文明会失去学习能力：只能靠强制维持动量。",
        governanceHint: "治理提示：优先恢复与再生能力；降低外部承诺。",
        actionWindow: "行动窗口：修复/补给/恢复关系与睡眠（先回稳态）。",
      },
    },
    muTitle: "μ(t) 时间粘度（纠错阻力）",
    muBands: {
      low: { name: "低 μ：可快速推进", hint: "但要保留回滚。避免一次性不可逆承诺。" },
      mid: { name: "中 μ：稳态推进", hint: "用小步试验替代大跃迁。保持记录与复盘。" },
      high:{ name: "高 μ：治理模式", hint: "优先降噪与恢复。把选择拆成可逆子步。" },
    },
  },

  de: {
    title: "Civilization Scale Mapping",
    bandLabel: "Skala",
    band: {
      micro: { name: "Micro (Individuum)", desc: "Aufmerksamkeits-/Emotionsfenster. Ziel: Korrigierbarkeit."},
      meso: { name: "Meso (Organisation)", desc: "Prozesse, Anreize, Verzerrungen. Ziel: Verantwortung ohne Bestrafung fürs Fragen."},
      macro:{ name: "Macro (Zivilisation)", desc: "Momentum, Risikoausbreitung, Irreversibilitäts-Schwellen. Ziel: Stabilität & Selbstreparatur."},
    },
    mappingTitle: "Temporal Weather → Bedeutung",
    mapping: {
      clear: {
        label: "Clear",
        personal: "Stabil: Du kannst vorangehen – mit Korrekturmöglichkeit.",
        civilizational: "Stabile Systeme sind leise: Sie managen Momentum, nicht Show.",
        governanceHint: "Hinweis: Experimente ja, aber mit Rollback + Protokoll.",
        actionWindow: "Window: Bauen/Lernen/Vortrieb (kleine Schritte).",
      },
      fog: {
        label: "Fog",
        personal: "Dichte Infos, geringe Sicht: erst klären, dann handeln.",
        civilizational: "Im Nebel ersetzt Narrativ Fakten: Drift akkumuliert.",
        governanceHint: "Hinweis: Transparenz/Erklärbarkeit hoch; große Commitments runter.",
        actionWindow: "Window: Fragen, Evidenz, reversible Tests.",
      },
      storm: {
        label: "Storm",
        personal: "Stress+Noise: Kernel stabilisieren, dann erst Momentum.",
        civilizational: "Sturm: Tempo ersetzt Umsicht, Intensität ersetzt Wahrheit.",
        governanceHint: "Hinweis: Pause-Ring; Entscheidung in reversible Teil-Schritte zerlegen.",
        actionWindow: "Window: Pause, Noise runter, Exposure reduzieren.",
      },
      drought: {
        label: "Drought",
        personal: "Zu wenig Regeneration: Vortrieb wird zum Raubbau.",
        civilizational: "Dürre: Lernfähigkeit sinkt, Zwang hält Momentum künstlich.",
        governanceHint: "Hinweis: Regeneration priorisieren; externe Verpflichtungen senken.",
        actionWindow: "Window: Erholen, aufladen, Beziehungen reparieren.",
      },
    },
    muTitle: "μ(t) Zeit-Viscosity",
    muBands: {
      low: { name: "Low μ: schneller Vortrieb", hint: "Rollback behalten. Keine großen irreversiblen Wetten." },
      mid: { name: "Mid μ: stabiler Vortrieb", hint: "Experimente statt Sprünge. Protokoll + Review." },
      high:{ name: "High μ: Governance Mode", hint: "Noise runter, Regeneration hoch. In reversible Schritte zerlegen." },
    },
  },

  en: {
    title: "Civilization Scale Mapping",
    bandLabel: "Scale",
    band: {
      micro: { name: "Micro (individual)", desc: "Attention/emotion/relationship repair windows. Goal: corrigibility."},
      meso: { name: "Meso (organization)", desc: "Processes, incentives, distortions. Goal: accountability without penalizing questioning."},
      macro:{ name: "Macro (civilization)", desc: "Momentum management, risk diffusion, irreversibility thresholds. Goal: stability & self-repair."},
    },
    mappingTitle: "Temporal Weather → Meaning",
    mapping: {
      clear: {
        label: "Clear",
        personal: "Stable field: you can push forward while staying corrigible.",
        civilizational: "Stable systems are often quiet: they manage momentum, not display power.",
        governanceHint: "Hint: experiment, but keep rollback paths and logs.",
        actionWindow: "Window: build/learn/advance (small steps).",
      },
      fog: {
        label: "Fog",
        personal: "High information density, low visibility: clarify first, then move.",
        civilizational: "In fog, narratives replace facts; drift accumulates systemically.",
        governanceHint: "Hint: increase transparency/explainability; reduce one-shot commitments.",
        actionWindow: "Window: ask, verify, run reversible trials.",
      },
      storm: {
        label: "Storm",
        personal: "Stress + noise: stabilize kernel before momentum.",
        civilizational: "In storms, speed replaces prudence; intensity replaces truth.",
        governanceHint: "Hint: trigger pause ring; break decisions into reversible sub-steps.",
        actionWindow: "Window: pause, reduce noise, reduce exposure.",
      },
      drought: {
        label: "Drought",
        personal: "Low recovery: progress becomes depletion.",
        civilizational: "In drought, learning capacity collapses; coercion fakes momentum.",
        governanceHint: "Hint: prioritize regeneration; lower external obligations.",
        actionWindow: "Window: recover, refuel, repair relationships/sleep.",
      },
    },
    muTitle: "μ(t) Time Viscosity",
    muBands: {
      low: { name: "Low μ: fast push", hint: "Keep rollback. Avoid one-shot irreversible commitments." },
      mid: { name: "Mid μ: steady push", hint: "Experiments over leaps. Logging + review." },
      high:{ name: "High μ: governance mode", hint: "Reduce noise, increase recovery. Split choices into reversible steps." },
    },
  },
};

