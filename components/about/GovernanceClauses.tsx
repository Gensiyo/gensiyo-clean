// src/components/about/GovernanceClauses.tsx
"use client";

import type { Lang } from "@/lib/mdx";

type Clause = {
  id: string; // used for anchor
  title: Record<Lang, string>;
  lead?: Record<Lang, string>;
  bullets?: Record<Lang, string[]>;
  note?: Record<Lang, string>;
};

const T = {
  heading: {
    en: "Governance Core · Structured Clauses",
    de: "Governance Core · Strukturierte Klauseln",
    zh: "Governance Core · 结构化条款",
  },
  sub: {
    en: "Collapsible, linkable clauses (frozen).",
    de: "Einklappbare, verlinkbare Klauseln (frozen).",
    zh: "可折叠、可引用的条款（冻结版）。",
  },
  copyLink: {
    en: "Copy link",
    de: "Link kopieren",
    zh: "复制链接",
  },
} satisfies Record<string, Record<Lang, string>>;

const CLAUSES: Clause[] = [
  {
    id: "gc-01-scope",
    title: {
      en: "GC-01 · Scope",
      de: "GC-01 · Geltungsbereich",
      zh: "GC-01 · 适用范围",
    },
    lead: {
      en: "Governance Core applies wherever power, asymmetry, and irreversible consequences exist.",
      de: "Governance Core gilt überall dort, wo Macht, Asymmetrie und irreversible Folgen existieren.",
      zh: "Governance Core 适用于任何存在权力、不对称与不可逆后果的场景。",
    },
    bullets: {
      en: ["Organizations", "Institutions", "Platforms", "Committees / Boards"],
      de: ["Organisationen", "Institutionen", "Plattformen", "Gremien / Boards"],
      zh: ["组织", "机构", "平台", "委员会 / 董事会"],
    },
    note: {
      en: "This is not ideology; it is decision-mechanism constraint.",
      de: "Das ist keine Ideologie, sondern eine Beschränkung von Entscheidungsmechanismen.",
      zh: "这不是意识形态，而是对决策机制的约束。",
    },
  },
  {
    id: "gc-02-principle",
    title: {
      en: "GC-02 · Core Principle",
      de: "GC-02 · Kernprinzip",
      zh: "GC-02 · 核心原则",
    },
    lead: {
      en: "Decisions determine destiny—governance constrains how decisions are allowed to happen.",
      de: "Entscheidungen bestimmen Schicksale—Governance begrenzt, wie Entscheidungen stattfinden dürfen.",
      zh: "决定塑造命运——治理约束“决策如何被允许发生”。",
    },
    bullets: {
      en: ["Intent is not immunity", "Power must be bound to consequence", "Irreversibility raises thresholds"],
      de: ["Absicht ist keine Immunität", "Macht muss an Konsequenz gebunden sein", "Irreversibilität erhöht Schwellen"],
      zh: ["动机不构成免疫", "权力必须与后果绑定", "不可逆性必须提高门槛"],
    },
  },
  {
    id: "gc-03-failure-pattern",
    title: {
      en: "GC-03 · System Failure Pattern",
      de: "GC-03 · Typisches Systemversagen",
      zh: "GC-03 · 系统失效模式",
    },
    lead: {
      en: "Authority grows, accountability weakens, moral justification rises, reversibility disappears.",
      de: "Autorität wächst, Verantwortlichkeit sinkt, moralische Rechtfertigung steigt, Reversibilität verschwindet.",
      zh: "决策权扩大、责任削弱、道德正当性增强、可逆性消失。",
    },
    bullets: {
      en: ["Errors become uncorrectable", "Harm becomes normalized", "Dissent becomes dangerous", "Repair becomes impossible"],
      de: ["Fehler werden unkorrigierbar", "Schaden wird normalisiert", "Widerspruch wird gefährlich", "Reparatur wird unmöglich"],
      zh: ["错误无法纠正", "伤害被常态化", "异议变得危险", "修复变得不可能"],
    },
  },
  {
    id: "gc-04-four-layers",
    title: {
      en: "GC-04 · Four-Layer Constraint Model",
      de: "GC-04 · Vier-Schichten-Modell",
      zh: "GC-04 · 四层约束模型",
    },
    bullets: {
      en: [
        "Layer 1: Psychological reality (humans are not consistently clear)",
        "Layer 2: Ethical binding (authority inseparable from consequence)",
        "Layer 3: Method safeguards (cooling, exits, failure paths)",
        "Layer 4: System design (guardrails over heroes)",
      ],
      de: [
        "Schicht 1: Psychologische Realität (Menschen sind nicht dauerhaft klar)",
        "Schicht 2: Ethische Bindung (Autorität untrennbar von Konsequenz)",
        "Schicht 3: Methodische Sicherungen (Cooling, Exit, Fehlpfade)",
        "Schicht 4: Systemdesign (Leitplanken statt Helden)",
      ],
      zh: [
        "第一层：心理现实（人不可能持续清醒）",
        "第二层：伦理绑定（权力与后果不可分离）",
        "第三层：方法护栏（冷却、退出、失败路径）",
        "第四层：系统设计（护栏优先于英雄）",
      ],
    },
    note: {
      en: "Failure in any layer propagates irreversible harm risk.",
      de: "Versagen in einer Schicht kann irreversiblen Schaden eskalieren.",
      zh: "任何一层失效都会放大不可逆伤害风险。",
    },
  },
  {
    id: "gc-05-prevents",
    title: {
      en: "GC-05 · What It Prevents",
      de: "GC-05 · Was Es Verhindert",
      zh: "GC-05 · 它防止什么",
    },
    bullets: {
      en: [
        "Moral absolutism backed by power",
        "Administrative violence justified as care",
        "Irreversible harm hidden behind procedures",
        "Out-group targeting through standards",
        "Systems that cannot admit error",
      ],
      de: [
        "Moralischer Absolutismus mit Macht im Rücken",
        "Administrative Gewalt, legitimiert als Fürsorge",
        "Irreversibler Schaden hinter Verfahren verborgen",
        "Out-Group-Targeting über Standards",
        "Systeme, die keinen Fehler eingestehen können",
      ],
      zh: [
        "权力支持下的道德绝对化",
        "以“照顾”为名的行政暴力",
        "以程序掩盖不可逆伤害",
        "通过标准系统性针对外群体",
        "无法承认错误的系统",
      ],
    },
    note: {
      en: "Governance Core does not guarantee good outcomes; it makes catastrophic outcomes harder to produce.",
      de: "Governance Core garantiert keine guten Ergebnisse; es macht katastrophale Ergebnisse schwerer.",
      zh: "Governance Core 不保证好结果；它让灾难性结果更难被制造。",
    },
  },
];

function pick<T>(o: Record<Lang, T>, lang: Lang): T {
  return o[lang] ?? o.en;
}

export default function GovernanceClauses({ lang }: { lang: Lang }) {
  function copyAnchor(id: string) {
    try {
      const url = new URL(window.location.href);
      url.hash = id;
      navigator.clipboard?.writeText(url.toString());
    } catch {
      // ignore
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 pb-10 space-y-4">
      <header className="space-y-1">
        <h2 className="text-base font-semibold">{pick(T.heading, lang)}</h2>
        <p className="text-sm opacity-75">{pick(T.sub, lang)}</p>
      </header>

      <div className="space-y-3">
        {CLAUSES.map((c) => (
          <div key={c.id} id={c.id} className="rounded-xl border">
            <details className="group">
              <summary className="cursor-pointer list-none px-5 py-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-medium">{pick(c.title, lang)}</div>
                  {c.lead && <div className="text-sm opacity-80">{pick(c.lead, lang)}</div>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      copyAnchor(c.id);
                    }}
                    className="text-xs rounded border px-2 py-1 opacity-70 hover:opacity-100"
                    title={pick(T.copyLink, lang)}
                  >
                    {pick(T.copyLink, lang)}
                  </button>
                  <span className="text-sm opacity-60 group-open:rotate-90 transition">→</span>
                </div>
              </summary>

              <div className="px-5 pb-5 space-y-3">
                {c.bullets && (
                  <ul className="list-disc pl-5 space-y-1 text-sm opacity-90">
                    {pick(c.bullets, lang).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {c.note && <p className="text-sm opacity-75">{pick(c.note, lang)}</p>}
              </div>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}

