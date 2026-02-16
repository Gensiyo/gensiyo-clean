// src/lib/mirror/routing.ts
import type { Lang } from "@/lib/mdx";

export type MirrorSignals = {
  // IRM-01 clusters (0..3)
  pressure?: number;
  attention?: number;
  reversibility?: number;

  // IRM-02
  cooled?: boolean;

  // IRM-03
  boundaryOk?: boolean; // false = boundary risk
};

export type LearnRouteId =
  | "irreversible-harm"
  | "triage"
  | "attention"
  | "metacognition"
  | "biases"
  | "optionality"
  | "exit";

export type LearnRoute = {
  id: LearnRouteId;
  title: string;
  desc: string;
  href: string;
  priority: number; // bigger = more important
};

function i18n(lang: Lang) {
  const EN = {
    titles: {
      irreversible: "What Is Irreversible Harm",
      triage: "Triage",
      attention: "Attention",
      metacognition: "Metacognition",
      biases: "Biases Overview",
      optionality: "Optionality",
      exit: "Exit",
    },
    desc: {
      irreversible: "When downside is irreversible, thresholds must rise.",
      triage: "Stabilize the situation before choosing direction.",
      attention: "Protect attention before decisions are made.",
      metacognition: "Recover self-observation under pressure.",
      biases: "Why smart people underestimate risk under narratives.",
      optionality: "Think in options, not outcomes.",
      exit: "Preserve reversibility and leave room to repair.",
    },
  };

  const DE = {
    titles: {
      irreversible: "Was ist irreversibler Schaden?",
      triage: "Triage",
      attention: "Aufmerksamkeit",
      metacognition: "Metakognition",
      biases: "Biases Überblick",
      optionality: "Optionalität",
      exit: "Exit",
    },
    desc: {
      irreversible: "Wenn die Kehrseite irreversibel ist, müssen Schwellen steigen.",
      triage: "Stabilisieren, bevor du Richtung wählst.",
      attention: "Aufmerksamkeit schützen, bevor Entscheidungen fallen.",
      metacognition: "Selbstbeobachtung unter Druck zurückgewinnen.",
      biases: "Warum Kluge Risiko unter Narrativen unterschätzen.",
      optionality: "In Optionen denken, nicht in Outcomes.",
      exit: "Reversibilität schützen und Reparaturraum bewahren.",
    },
  };

  const ZH = {
    titles: {
      irreversible: "什么是不可逆伤害",
      triage: "Triage（分流）",
      attention: "注意力",
      metacognition: "元认知",
      biases: "偏差总览",
      optionality: "Optionality（可选性）",
      exit: "Exit（退出）",
    },
    desc: {
      irreversible: "当代价不可逆，阈值就必须提高。",
      triage: "先稳态与分流，再决定方向。",
      attention: "在决策前先保护注意力。",
      metacognition: "在压力下恢复自我观察能力。",
      biases: "为什么聪明人也会系统性低估风险。",
      optionality: "用可选性思考，而不是用结果思考。",
      exit: "守住可逆性，保留修复空间。",
    },
  };

  if (lang === "de") return DE;
  if (lang === "zh") return ZH;
  return EN;
}

function pushOnce(list: LearnRoute[], item: LearnRoute) {
  if (list.some((x) => x.id === item.id)) return;
  list.push(item);
}

export function buildLearnRecommendations(lang: Lang, s: MirrorSignals): LearnRoute[] {
  const t = i18n(lang);
  const recs: LearnRoute[] = [];

  const p = s.pressure ?? 0;
  const a = s.attention ?? 0;
  const r = s.reversibility ?? 0;

  const boundaryRisk = s.boundaryOk === false;
  const revHigh = r >= 2 || boundaryRisk;

  // 0) Highest-stakes first
  if (revHigh) {
    pushOnce(recs, {
      id: "irreversible-harm",
      title: t.titles.irreversible,
      desc: t.desc.irreversible,
      href: "/learn/foundations/irreversible-harm",
      priority: 100,
    });
    pushOnce(recs, {
      id: "exit",
      title: t.titles.exit,
      desc: t.desc.exit,
      href: "/learn/decision-making-basics/exit",
      priority: 90,
    });
  }

  // 1) Pressure cluster → Triage
  if (p >= 2) {
    pushOnce(recs, {
      id: "triage",
      title: t.titles.triage,
      desc: t.desc.triage,
      href: "/learn/decision-making-basics/triage",
      priority: 80,
    });
  }

  // 2) Attention cluster → Attention + Metacognition
  if (a >= 2) {
    pushOnce(recs, {
      id: "attention",
      title: t.titles.attention,
      desc: t.desc.attention,
      href: "/learn/cognitive-hygiene/attention",
      priority: 75,
    });
    pushOnce(recs, {
      id: "metacognition",
      title: t.titles.metacognition,
      desc: t.desc.metacognition,
      href: "/learn/cognitive-hygiene/metacognition",
      priority: 70,
    });
  }

  // 3) If not cooled (IRM-02), emphasize Optionality (space) + Biases (narratives)
  if (s.cooled === false) {
    pushOnce(recs, {
      id: "optionality",
      title: t.titles.optionality,
      desc: t.desc.optionality,
      href: "/learn/cognitive-economy/optionality",
      priority: 65,
    });
    pushOnce(recs, {
      id: "biases",
      title: t.titles.biases,
      desc: t.desc.biases,
      href: "/learn/biases",
      priority: 60,
    });
  }

  // 4) Default always include Optionality (navigation entry) if nothing else strong
  if (recs.length === 0) {
    pushOnce(recs, {
      id: "optionality",
      title: t.titles.optionality,
      desc: t.desc.optionality,
      href: "/learn/cognitive-economy/optionality",
      priority: 50,
    });
    pushOnce(recs, {
      id: "biases",
      title: t.titles.biases,
      desc: t.desc.biases,
      href: "/learn/biases",
      priority: 45,
    });
  }

  // sort desc priority
  return recs.sort((x, y) => y.priority - x.priority);
}

