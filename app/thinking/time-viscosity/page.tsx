// app/thinking/time-viscosity/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-05 · Gen-Invest',
    title: 'μ — Time Viscosity',
    subtitle: 'How quickly a decision trajectory becomes irreversible',
    sections: [
      {
        heading: 'The Concept',
        body: `Not all decisions harden at the same rate. Some can be reversed tomorrow with minimal cost. Others become structurally fixed within days — the commitments accumulate, the dependencies form, the exit cost rises until reversal is no longer practically possible.

μ (mu) is the variable that measures this: the rate at which a decision trajectory becomes irreversible. High μ means the trajectory hardens quickly. Low μ means it remains fluid longer.

This is not a metaphor. It is a measurable structural property of decisions. And it is one of the most important variables to assess before committing to a path — more important, in many cases, than the expected value of the outcome.`,
      },
      {
        heading: 'Why μ Matters More Than Expected Value',
        body: `Standard decision frameworks optimize for expected value: the probability-weighted outcome of each option. This is a reasonable framework for reversible decisions. If you can correct course after new information arrives, the cost of an imperfect initial choice is low.

The problem is that most significant decisions are not fully reversible. And the standard framework has no mechanism for representing the cost of irreversibility — it treats a reversible and an irreversible decision with the same expected value as equivalent. They are not.

An irreversible decision with high expected value is structurally different from a reversible decision with the same expected value. The irreversible decision closes future options. It eliminates the possibility of correction. It transfers the full cost of being wrong to a future self who has no recourse.

μ is the variable that makes this structural difference visible. High-μ decisions require a higher burden of certainty before commitment, because the cost of error cannot be distributed across future corrections.`,
      },
      {
        heading: 'The Three Sources of High μ',
        body: `Time viscosity is produced by three mechanisms, which often operate simultaneously.

The first is commitment accumulation. Each action taken in a direction creates dependencies — contracts, relationships, sunk costs, public commitments — that raise the cost of reversal. Early in a trajectory, few commitments exist and reversal is cheap. As the trajectory progresses, commitments accumulate and reversal becomes progressively more expensive.

The second is identity integration. When a decision becomes part of how a person understands themselves — when the path becomes part of the identity — reversal requires not just behavioral change but identity reconstruction. This is a qualitatively different and much higher cost than behavioral reversal alone.

The third is structural lock-in. Some decisions create structural conditions that make alternative paths unavailable. A career move that requires geographic relocation closes local options. A financial commitment that exhausts liquid reserves closes options that require capital. The trajectory does not just become expensive to exit — the alternatives disappear.`,
      },
      {
        heading: 'Measuring μ',
        body: `μ can be assessed practically before commitment by asking four questions.

First: what commitments will this decision create, and how quickly will they accumulate? Map the dependency chain: what will be true in one month that is not true today, and how much will it cost to reverse each of those things?

Second: will this decision become part of how I understand myself? If the answer is yes, plan for the identity integration cost when calculating reversibility.

Third: what options will this decision make structurally unavailable? Not just expensive — unavailable. These are the paths that close permanently, not the paths that become costly.

Fourth: what new information could arrive that would change this decision, and will I still be able to act on it after committing? If the answer is no — if the information would arrive after the trajectory has hardened — the decision must be made with the information available now, including the uncertainty.

The answers to these four questions produce a practical μ assessment: how quickly will this trajectory harden, and what will it cost to exit at each stage?`,
      },
      {
        heading: 'The Relationship to Ω',
        body: `μ is one of the two core variables in the Gen-Invest framework. The other is Ω — future freedom, the size of the decision space available at a future point.

The relationship between them is direct: high μ compresses Ω. A trajectory that hardens quickly eliminates future options faster. The faster a path becomes irreversible, the smaller the space of futures that remain available.

This relationship has a practical implication: in high-uncertainty environments, where the value of future optionality is high, low-μ decisions are structurally preferable even when they have lower expected value. Preserving the ability to correct course — maintaining Ω — is worth paying for when the cost of being wrong is irreversible.

This is not a conservative bias against action. It is a structural argument for choosing paths that remain correctable, especially early in a trajectory when uncertainty is highest and the hardening process has not yet begun.`,
      },
    ],
    next: {
      label: 'Next: Core Stability',
      href: '/thinking/core-stability',
      id: 'T-06',
    },
    related: [
      { id: 'T-03', label: 'Concrete Pathways of Deliberation', href: '/thinking/deliberation' },
      { id: 'T-08', label: 'Exit Rights and Irreversible Harm', href: '/thinking/exit-rights' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-05 · Gen-Invest',
    title: 'μ — Zeitviskosität',
    subtitle: 'Wie schnell eine Entscheidungstrajektorie irreversibel wird',
    sections: [
      {
        heading: 'Das Konzept',
        body: `Nicht alle Entscheidungen verhärten gleich schnell. Manche können morgen mit minimalen Kosten rückgängig gemacht werden. Andere werden innerhalb von Tagen strukturell fixiert — die Verpflichtungen akkumulieren sich, die Abhängigkeiten bilden sich, die Austrittskosten steigen, bis eine Umkehrung praktisch nicht mehr möglich ist.

μ (Mu) ist die Variable, die dies misst: die Rate, mit der eine Entscheidungstrajektorie irreversibel wird. Hohes μ bedeutet, dass die Trajektorie schnell verhärtet. Niedriges μ bedeutet, dass sie länger fluid bleibt.

Dies ist keine Metapher. Es ist eine messbare strukturelle Eigenschaft von Entscheidungen. Und es ist eine der wichtigsten Variablen, die vor der Verpflichtung auf einen Weg bewertet werden müssen.`,
      },
      {
        heading: 'Warum μ wichtiger ist als der Erwartungswert',
        body: `Standardentscheidungsrahmen optimieren für den Erwartungswert: das wahrscheinlichkeitsgewichtete Ergebnis jeder Option. Dies ist ein vernünftiger Rahmen für reversible Entscheidungen.

Das Problem ist, dass die meisten bedeutenden Entscheidungen nicht vollständig reversibel sind. Und der Standardrahmen hat keinen Mechanismus zur Darstellung der Kosten der Irreversibilität.

Eine irreversible Entscheidung mit hohem Erwartungswert ist strukturell anders als eine reversible Entscheidung mit demselben Erwartungswert. Die irreversible Entscheidung schließt zukünftige Optionen. Sie überträgt die vollen Kosten des Irrtums auf ein zukünftiges Selbst, das keinen Ausweg hat.

μ ist die Variable, die diesen strukturellen Unterschied sichtbar macht. Hochμ-Entscheidungen erfordern eine höhere Sicherheitsanforderung vor der Verpflichtung.`,
      },
      {
        heading: 'Die drei Quellen hohen μ',
        body: `Zeitviskosität wird durch drei Mechanismen erzeugt, die oft gleichzeitig wirken.

Der erste ist Verpflichtungsakkumulation. Jede in eine Richtung unternommene Aktion schafft Abhängigkeiten — Verträge, Beziehungen, versunkene Kosten, öffentliche Verpflichtungen — die die Umkehrungskosten erhöhen.

Der zweite ist Identitätsintegration. Wenn eine Entscheidung Teil davon wird, wie eine Person sich selbst versteht, erfordert die Umkehrung nicht nur Verhaltensänderung, sondern Identitätsrekonstruktion.

Der dritte ist strukturelle Festschreibung. Manche Entscheidungen schaffen strukturelle Bedingungen, die alternative Wege unverfügbar machen. Die Trajektorie wird nicht nur teuer zu verlassen — die Alternativen verschwinden.`,
      },
      {
        heading: 'μ messen',
        body: `μ kann praktisch vor der Verpflichtung durch vier Fragen bewertet werden.

Erstens: Welche Verpflichtungen wird diese Entscheidung schaffen, und wie schnell werden sie sich akkumulieren?

Zweitens: Wird diese Entscheidung Teil davon, wie ich mich selbst verstehe?

Drittens: Welche Optionen wird diese Entscheidung strukturell unverfügbar machen?

Viertens: Welche neuen Informationen könnten eintreffen, die diese Entscheidung ändern würden, und werde ich nach der Verpflichtung noch in der Lage sein, darauf zu reagieren?

Die Antworten auf diese vier Fragen ergeben eine praktische μ-Bewertung.`,
      },
      {
        heading: 'Die Beziehung zu Ω',
        body: `μ ist eine der beiden Kernvariablen im Gen-Invest-Framework. Die andere ist Ω — zukünftige Freiheit, die Größe des verfügbaren Entscheidungsraums an einem zukünftigen Punkt.

Die Beziehung zwischen ihnen ist direkt: hohes μ komprimiert Ω. Eine Trajektorie, die schnell verhärtet, eliminiert zukünftige Optionen schneller.

In Umgebungen mit hoher Unsicherheit sind niedrig-μ-Entscheidungen strukturell vorzuziehen, selbst wenn sie einen niedrigeren Erwartungswert haben. Die Fähigkeit zur Kurskorrektur zu bewahren — Ω aufrechtzuerhalten — ist es wert, dafür zu bezahlen, wenn die Kosten des Irrtums irreversibel sind.`,
      },
    ],
    next: {
      label: 'Weiter: Kernstabilität',
      href: '/thinking/core-stability',
      id: 'T-06',
    },
    related: [
      { id: 'T-03', label: 'Konkrete Wege der Überlegung', href: '/thinking/deliberation' },
      { id: 'T-08', label: 'Austrittsrechte und irreversibler Schaden', href: '/thinking/exit-rights' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-05 · Gen-Invest',
    title: 'μ 时间粘度',
    subtitle: '决策轨道变得不可逆的速度',
    sections: [
      {
        heading: '概念',
        body: `不是所有决策都以相同速度硬化。有些明天可以以最小成本撤销。有些在数天内就变得结构性固定——承诺积累，依赖形成，退出成本上升，直到撤销在实际上不再可能。

μ（mu）是测量这一点的变量：决策轨道变得不可逆的速率。高 μ 意味着轨道快速硬化。低 μ 意味着它保持流动状态更长时间。

这不是比喻。这是决策的可测量结构性属性。在许多情况下，它是承诺路径之前评估的最重要变量之一——比预期结果的期望值更重要。`,
      },
      {
        heading: '为何 μ 比期望值更重要',
        body: `标准决策框架优化期望值：每个选项的概率加权结果。对于可逆决策，这是合理的框架。如果新信息到来后可以纠正路线，不完美初始选择的成本很低。

问题是大多数重要决策不完全可逆。标准框架没有机制来表示不可逆性的成本——它将具有相同期望值的可逆和不可逆决策视为等同。它们不是。

具有高期望值的不可逆决策与具有相同期望值的可逆决策在结构上不同。不可逆决策关闭未来选项。它消除了纠错的可能性。它将全部出错成本转移给没有追索权的未来自我。

μ 是使这种结构性差异可见的变量。高 μ 决策在承诺之前需要更高的确定性负担，因为错误的成本无法分配到未来的纠正中。`,
      },
      {
        heading: '高 μ 的三个来源',
        body: `时间粘度由三种机制产生，它们通常同时运作。

第一是承诺积累。在一个方向上采取的每个行动都会创造依赖——合同、关系、沉没成本、公开承诺——这些都会提高撤销成本。在轨道早期，几乎没有承诺存在，撤销成本低廉。随着轨道推进，承诺积累，撤销变得越来越昂贵。

第二是身份整合。当决策成为一个人如何理解自己的一部分——当路径成为身份的一部分——撤销不仅需要行为改变，还需要身份重构。这是一个质量上不同且高得多的成本。

第三是结构性锁定。有些决策创造使替代路径不可用的结构性条件。不只是变得昂贵——不可用。这些是永久关闭的路径，不是变得昂贵的路径。`,
      },
      {
        heading: '测量 μ',
        body: `μ 可以通过四个问题在承诺之前实际评估。

第一：这个决策将创造哪些承诺，它们会多快积累？绘制依赖链：一个月后什么是真实的而今天不是，撤销每件事的成本是多少？

第二：这个决策会成为我如何理解自己的一部分吗？如果答案是肯定的，在计算可逆性时要为身份整合成本做规划。

第三：这个决策会使哪些选项在结构上不可用？不只是昂贵——不可用。

第四：什么新信息可能到来会改变这个决策，承诺后我是否仍能对其采取行动？如果答案是否——如果信息在轨道硬化后才到来——决策必须用现在可用的信息做出，包括不确定性。

这四个问题的答案产生了实际的 μ 评估：这个轨道会多快硬化，在每个阶段退出的成本是多少？`,
      },
      {
        heading: '与 Ω 的关系',
        body: `μ 是 Gen-Invest 框架中的两个核心变量之一。另一个是 Ω——未来自由，未来某点可用的决策空间大小。

它们之间的关系是直接的：高 μ 压缩 Ω。快速硬化的轨道更快消除未来选项。路径变得不可逆的速度越快，剩余可用的未来空间就越小。

这种关系有实际含义：在高不确定性环境中，未来可选择性价值高时，低 μ 决策在结构上是优选的，即使它们的期望值较低。保护纠正路线的能力——维持 Ω——当出错成本不可逆时值得为之付出代价。

这不是反对行动的保守偏见。这是选择保持可纠正路径的结构性论点，特别是在轨道早期，不确定性最高而硬化过程尚未开始时。`,
      },
    ],
    next: {
      label: '下一篇：内核稳定',
      href: '/thinking/core-stability',
      id: 'T-06',
    },
    related: [
      { id: 'T-03', label: '深思熟虑的具体路径', href: '/thinking/deliberation' },
      { id: 'T-08', label: '退出权与不可逆伤害', href: '/thinking/exit-rights' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function TimeViscosityPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '72px', paddingBottom: '56px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/thinking" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
            textDecoration: 'none', letterSpacing: '0.04em', display: 'inline-block', marginBottom: '32px',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
          >
            {t.back}
          </Link>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '16px',
          }}>
            {t.tag}
          </div>
          <h1 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1.2,
            color: 'var(--gs-warm-white)', marginBottom: '16px',
          }}>
            {t.title}
          </h1>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: '18px',
            fontStyle: 'italic', color: 'var(--gs-fog)',
          }}>
            {t.subtitle}
          </p>
        </div>
      </div>

      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, #4A3260, transparent)',
        maxWidth: '800px', margin: '0 auto',
      }} />

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '64px 32px 80px' }}>
        {t.sections.map((section, i) => (
          <div key={i} style={{ marginBottom: '52px' }}>
            <h2 style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)', marginBottom: '20px',
              paddingBottom: '12px', borderBottom: '1px solid var(--gs-rule)',
            }}>
              {section.heading}
            </h2>
            {section.body.split('\n\n').map((para, j) => (
              <p key={j} style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '16px', fontWeight: 300,
                lineHeight: 1.85, color: 'var(--gs-ink)', marginBottom: '20px',
                letterSpacing: '0.01em',
              }}>
                {para}
              </p>
            ))}
          </div>
        ))}

        <div style={{ width: '40px', height: '2px', background: 'var(--gs-accent)', margin: '64px 0 48px' }} />

        <Link href={t.next.href} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 28px', background: 'var(--gs-navy-deep)',
          borderRadius: '10px', textDecoration: 'none', marginBottom: '32px',
          transition: 'background 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}
        >
          <div>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase' as const,
              color: 'var(--gs-fog)', marginBottom: '6px',
            }}>
              {t.next.id}
            </div>
            <div style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '18px',
              fontWeight: 400, color: 'var(--gs-warm-white)',
            }}>
              {t.next.label}
            </div>
          </div>
          <span style={{ color: 'var(--gs-accent)', fontSize: '20px' }}>→</span>
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {t.related.map((r) => (
            <Link key={r.id} href={r.href} style={{
              display: 'block', padding: '16px 20px', background: 'var(--gs-warm-white)',
              borderLeft: '2px solid var(--gs-rule)', textDecoration: 'none',
              transition: 'border-color 0.2s, background 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-accent)'
                ;(e.currentTarget as HTMLElement).style.background = '#F0EDE8'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)'
                ;(e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
              }}
            >
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.12em', color: 'var(--gs-fog)', marginBottom: '6px',
              }}>
                {r.id}
              </div>
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '15px',
                color: 'var(--gs-navy-deep)', lineHeight: 1.3,
              }}>
                {r.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

