// src/lib/mirror/routing.ts

export type Locale = "en" | "de" | "zh";

// 统一路由常量（不带语言前缀；语言由 cookie 决定，所以这里保持纯路径）
export const MIRROR_ROUTES = {
  mirrorHome: "/mirror",
  cockpit: "/mirror/cockpit",
  presence: "/mirror/presence",

  // MVP / Questions（如果你有这两个页面）
  mvp: "/mirror/mvp",
  questions: "/mirror/questions",

  // IRM-01
  irm01Home: "/mirror/irm-01",
  irm01Check: "/mirror/irm-01/check",
  irm01Result: "/mirror/irm-01/result",

  // IRM-02
  irm02Home: "/mirror/irm-02",
  irm02Check: "/mirror/irm-02/check",
  irm02Result: "/mirror/irm-02/result",

  // IRM-03
  irm03Home: "/mirror/irm-03",
  irm03Check: "/mirror/irm-03/check",
  irm03Result: "/mirror/irm-03/result",

  // IRM-04 (Irreversibility Radar / Presence Mode trigger)
  irm04Home: "/mirror/irm-04",
  irm04Check: "/mirror/irm-04/check",
  irm04Result: "/mirror/irm-04/result",
} as const;

// 可选：给 UI 用的 module labels（OpenCognitiveMapButton / cards）
export const MIRROR_LABELS: Record<
  Locale,
  {
    cockpit: string;
    modules: {
      irm01: { title: string; subtitle: string };
      irm02: { title: string; subtitle: string };
      irm03: { title: string; subtitle: string };
      irm04: { title: string; subtitle: string };
    };
  }
> = {
  en: {
    cockpit: "Cockpit",
    modules: {
      irm01: { title: "IRM-01", subtitle: "Decision Driver (∇Φ)" },
      irm02: { title: "IRM-02", subtitle: "Decision Environment (Σ)" },
      irm03: { title: "IRM-03", subtitle: "Cognitive Stability (●)" },
      irm04: { title: "IRM-04", subtitle: "Irreversibility Radar (Presence)" },
    },
  },
  de: {
    cockpit: "Cockpit",
    modules: {
      irm01: { title: "IRM-01", subtitle: "Entscheidungs-Treiber (∇Φ)" },
      irm02: { title: "IRM-02", subtitle: "Entscheidungs-Umfeld (Σ)" },
      irm03: { title: "IRM-03", subtitle: "Kognitive Stabilität (●)" },
      irm04: { title: "IRM-04", subtitle: "Irreversibilitäts-Radar (Presence)" },
    },
  },
  zh: {
    cockpit: "驾驶舱",
    modules: {
      irm01: { title: "IRM-01", subtitle: "决策驱动力（∇Φ）" },
      irm02: { title: "IRM-02", subtitle: "决策环境（Σ）" },
      irm03: { title: "IRM-03", subtitle: "认知稳定性（●）" },
      irm04: { title: "IRM-04", subtitle: "不可逆雷达（在场模式）" },
    },
  },
};

// ✅ 兼容旧代码：你现在不做路径语言前缀，这个函数就原样返回
export function withLocalePath(path: string, _locale: Locale) {
  return path;
}

