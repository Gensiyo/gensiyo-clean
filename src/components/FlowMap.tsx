// src/components/FlowMap.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/mdx";

type StepKey = "learn" | "mirror" | "method" | "governance";

type Step = {
  key: StepKey;
  title: string;
  subtitle: string;
  href: string;
  purpose: string[];
  doNot: string[];
};

const copy = {
  en: {
    heading: "Flow Map",
    sub: "You cannot skip steps. Each layer prevents a different class of irreversible failure.",
    note: "Hover or tap a card to see constraints. This is structure, not motivation.",
  },
  de: {
    heading: "Flow Map",
    sub: "Schritte dürfen nicht übersprungen werden. Jede Ebene verhindert eine andere Klasse irreversibler Fehler.",
    note: "Hover oder Tippen zeigt die Begrenzungen. Das ist Struktur, keine Motivation.",
  },
  zh: {
    heading: "Flow Map",
    sub: "不能跳级。每一层防止的是不同类型的不可逆失败。",
    note: "悬停或点击卡片查看“禁止事项”。这是结构，不是动员。",
  },
} satisfies Record<Lang, { heading: string; sub: string; note: string }>;

export default function FlowMap({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState<StepKey | null>(null);

  const steps: Step[] = useMemo(() => {
    const base: Record<Lang, Step[]> = {
      en: [
        {
          key: "learn",
          title: "Learn",
          subtitle: "Rational education for irreversible risk",
          href: "/learn",
          purpose: [
            "Define irreversible harm (repairability matters more than size).",
            "Understand decision distortions (biases, narratives, urgency).",
            "Build a stable mental model for later interpretation of Mirror outputs.",
          ],
          doNot: [
            "Do not treat learning as ideology training.",
            "Do not use Learn to justify action.",
            "Do not confuse information with readiness.",
          ],
        },
        {
          key: "mirror",
          title: "Mirror",
          subtitle: "State reflection before decisions",
          href: "/mirror",
          purpose: [
            "Reflect decision conditions (pressure, alignment, reversibility, polarization).",
            "Provide a calm, non-judgmental status mirror.",
            "Create the precondition for using Method responsibly.",
          ],
          doNot: [
            "Do not label personality or intent.",
            "Do not output motivational “go faster” signals.",
            "Do not allow Mirror to become persuasion or blame.",
          ],
        },
        {
          key: "method",
          title: "Method",
          subtitle: "C3R for irreversible consequences",
          href: "/method",
          purpose: [
            "Force worst-case confrontation (not narratives).",
            "Bind authority to consequences (no externalized cost).",
            "Require cooling + exit paths when repairability is low.",
          ],
          doNot: [
            "Do not treat Method as advice.",
            "Do not compress time under moral pressure.",
            "Do not proceed when repairability is absent.",
          ],
        },
        {
          key: "governance",
          title: "Governance",
          subtitle: "Structural safeguards at system scale",
          href: "/about/governance",
          purpose: [
            "Make irreversible harm hard to produce at scale.",
            "Prevent ‘ordinary limits + unchecked power’ failures.",
            "Institutionalize accountability, dissent recording, and repair loops.",
          ],
          doNot: [
            "Do not rely on heroic individuals.",
            "Do not let procedure justify irreversible harm.",
            "Do not allow accountability to dissolve over time.",
          ],
        },
      ],
      de: [
        {
          key: "learn",
          title: "Learn",
          subtitle: "Rationale Bildung für irreversibles Risiko",
          href: "/learn",
          purpose: [
            "Irreversiblen Schaden definieren (Reparierbarkeit ist entscheidend).",
            "Entscheidungsverzerrungen verstehen (Biases, Narrative, Dringlichkeit).",
            "Stabile Denkmodelle aufbauen, um Mirror-Ergebnisse sauber zu deuten.",
          ],
          doNot: [
            "Learn nicht als Ideologie-Training nutzen.",
            "Learn nicht zur Handlungsrechtfertigung missbrauchen.",
            "Information nicht mit Entscheidungsreife verwechseln.",
          ],
        },
        {
          key: "mirror",
          title: "Mirror",
          subtitle: "Zustands-Spiegel vor Entscheidungen",
          href: "/mirror",
          purpose: [
            "Entscheidungsbedingungen spiegeln (Druck, Alignment, Reversibilität, Polarisierung).",
            "Ruhigen, nicht-wertenden Zustands-Output liefern.",
            "Voraussetzung schaffen, um Method verantwortlich anwenden zu können.",
          ],
          doNot: [
            "Keine Persönlichkeits- oder Intent-Labels.",
            "Keine motivierenden „schneller“-Signale.",
            "Mirror nicht als Überredung oder Schuldzuweisung einsetzen.",
          ],
        },
        {
          key: "method",
          title: "Method",
          subtitle: "C3R für irreparable Konsequenzen",
          href: "/method",
          purpose: [
            "Worst-Case erzwingen (nicht Narrative).",
            "Macht an Konsequenz binden (kein externalisierter Schaden).",
            "Cooling + Exit-Pfade verlangen, wenn Reparierbarkeit niedrig ist.",
          ],
          doNot: [
            "Method nicht als Ratschlag behandeln.",
            "Zeit nicht unter moralischem Druck komprimieren.",
            "Nicht handeln, wenn Reparierbarkeit fehlt.",
          ],
        },
        {
          key: "governance",
          title: "Governance",
          subtitle: "Strukturelle Schutzmechanismen im System",
          href: "/about/governance",
          purpose: [
            "Irreparablen Schaden im Maßstab schwer produzierbar machen.",
            "„Normale Grenzen + ungeprüfte Macht“ abfangen.",
            "Accountability, Dissens-Dokumentation und Repair-Loops institutionalisieren.",
          ],
          doNot: [
            "Nicht auf Helden verlassen.",
            "Prozess darf Schaden nicht legitimieren.",
            "Verantwortung darf nicht über Zeit verdampfen.",
          ],
        },
      ],
      zh: [
        {
          key: "learn",
          title: "Learn",
          subtitle: "不可逆风险的长期理性教育",
          href: "/learn",
          purpose: [
            "给出不可逆伤害定义（关键是可修复性，而非大小）。",
            "理解决策扭曲来源（偏差、叙事、紧迫感）。",
            "为正确解读 Mirror 输出建立稳定认知地基。",
          ],
          doNot: [
            "不要把 Learn 变成价值灌输。",
            "不要用 Learn 为行动找理由。",
            "不要把信息量等同于准备度。",
          ],
        },
        {
          key: "mirror",
          title: "Mirror",
          subtitle: "在决策之前给出“状态镜像”",
          href: "/mirror",
          purpose: [
            "映射决策条件（压力、责任错位、可逆性、极化）。",
            "用不评判的方式输出状态。",
            "为 Method 的使用提供合适的认知前提。",
          ],
          doNot: [
            "不要做人格/动机标签。",
            "不要输出“更快/更激昂”的信号。",
            "不要让 Mirror 成为说服或追责工具。",
          ],
        },
        {
          key: "method",
          title: "Method",
          subtitle: "面向不可逆后果的 C3R 框架",
          href: "/method",
          purpose: [
            "强制面对最坏可行失败路径（不是叙事）。",
            "让权力与后果绑定（不能外部化成本）。",
            "当可逆性低时，必须冷却与保留退出路径。",
          ],
          doNot: [
            "不要把 Method 当建议。",
            "不要在道德压力下压缩时间。",
            "不可修复时，不要继续推进。",
          ],
        },
        {
          key: "governance",
          title: "Governance",
          subtitle: "系统级不可逆防护与自我约束",
          href: "/about/governance",
          purpose: [
            "让不可逆伤害在规模化系统中更难发生。",
            "吸收“普通人类极限 + 未约束权力”的系统失败。",
            "固化问责、异议记录与修复回路。",
          ],
          doNot: [
            "不要依赖英雄个体。",
            "不要让流程为伤害背书。",
            "不要让责任随时间消失。",
          ],
        },
      ],
    };

    return base[lang];
  }, [lang]);

  return (
    <section className="rounded-xl border p-5 space-y-4">
      <header className="space-y-1">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">
          {t.heading}
        </h2>
        <p className="text-sm opacity-80">{t.sub}</p>
        <p className="text-xs opacity-60">{t.note}</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {steps.map((s) => {
          const isOpen = open === s.key;
          return (
            <div
              key={s.key}
              className="rounded-xl border p-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition"
              onMouseEnter={() => setOpen(s.key)}
              onMouseLeave={() => setOpen(null)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-medium">{s.title}</div>
                  <div className="text-sm opacity-75">{s.subtitle}</div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : s.key)}
                    className="text-xs border rounded px-2 py-1 opacity-80 hover:opacity-100"
                    aria-expanded={isOpen}
                  >
                    {lang === "zh" ? "展开" : lang === "de" ? "Details" : "Details"}
                  </button>
                  <Link
                    href={s.href}
                    className="text-xs border rounded px-2 py-1 opacity-80 hover:opacity-100"
                  >
                    {lang === "zh" ? "进入 →" : "Open →"}
                  </Link>
                </div>
              </div>

              {isOpen && (
                <div className="mt-4 grid gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      {lang === "zh" ? "作用" : lang === "de" ? "Purpose" : "Purpose"}
                    </div>
                    <ul className="mt-2 list-disc pl-5 text-sm opacity-85 space-y-1">
                      {s.purpose.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide opacity-60">
                      {lang === "zh" ? "禁止事项" : lang === "de" ? "Do-Not" : "Do-Not"}
                    </div>
                    <ul className="mt-2 list-disc pl-5 text-sm opacity-85 space-y-1">
                      {s.doNot.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

