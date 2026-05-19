// app/thinking/deliberation/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-03 · Decision Architecture',
    title: 'Concrete Pathways of Deliberation',
    subtitle: 'Deliberation is not slowness — it is structured expansion of the decision space',
    sections: [
      {
        heading: 'The Misunderstanding',
        body: `Deliberation is commonly associated with slowness. The deliberate person is the one who takes longer, considers more, decides later. In environments that reward speed, deliberation is treated as a cost — a friction to be reduced.

This framing is wrong in a way that produces systematic decision failure.

Deliberation is not a speed variable. It is a structural process. Its purpose is not to delay the decision but to expand the space of options before the decision is made. A fast decision made from a small option space is not more efficient than a slow decision made from a large one. It is simply more constrained.`,
      },
      {
        heading: 'What Deliberation Actually Does',
        body: `Deliberation performs three structural functions.

The first is option generation. Most people, when facing a decision, consider fewer options than exist. The initial framing of a problem — how it is presented, which alternatives are visible — determines what gets considered. Deliberation creates space to question the framing itself: is this actually a binary choice? What options are invisible because of how the problem was stated?

The second is consequence mapping. A decision is not an isolated event. It is a node in a trajectory. Deliberation maps the downstream consequences of each option — not to achieve certainty, but to make the irreversibility structure visible. Which options close future paths? Which preserve them?

The third is assumption surfacing. Every decision rests on assumptions about how the world works. Deliberation makes these assumptions explicit so they can be examined. The most dangerous assumptions are the ones that feel like facts.`,
      },
      {
        heading: 'The Three Pathways',
        body: `Deliberation has three concrete pathways, each targeting a different structural failure.

The first pathway is reframing. Before analyzing options, examine the frame. Ask: who defined this as the problem? What is assumed to be fixed that might not be? What would the decision look like if the constraint were removed? Reframing does not always change the decision. But it changes the basis on which the decision is made — from inherited framing to examined framing.

The second pathway is consequence extension. Map each option forward in time: one month, one year, five years. Then map it sideways: who else is affected, and do they have exit options? The combination of time extension and stakeholder mapping reveals the irreversibility structure of the decision.

The third pathway is assumption inversion. Take the core assumption underlying the preferred option and ask: what if this is wrong? Not as a rhetorical exercise, but as a genuine structural test. If the assumption is wrong, does the decision still make sense? If not, the decision is fragile — it depends entirely on the assumption being correct.`,
      },
      {
        heading: 'The Relationship to Speed',
        body: `Deliberation does not always require more time. It requires more structure.

In a familiar domain, with a well-calibrated internal model, the three pathways can be executed quickly — the reframing is fast because the domain is known, the consequence mapping draws on established patterns, the assumption testing is rapid because the relevant assumptions are already explicit.

In an unfamiliar domain, or in a situation where the stakes are high and the irreversibility is significant, deliberation requires more time because the structure needs to be built, not recalled.

This is the practical implication: the appropriate investment in deliberation scales with two variables — the irreversibility of the decision and the unfamiliarity of the domain. Low irreversibility, familiar domain: fast. High irreversibility, unfamiliar domain: slow. The error is applying fast processing to high-irreversibility decisions because the domain feels familiar.`,
      },
      {
        heading: 'When Deliberation Fails',
        body: `Deliberation can fail in two ways.

The first is paralysis — the deliberation process never terminates because the decision space keeps expanding. This is not a failure of deliberation; it is a failure of the deliberation process to include a termination condition. Good deliberation has a defined scope: these are the options we will consider, this is the time horizon we will map, these are the assumptions we will test. Beyond that scope, we decide with the information available.

The second is performative deliberation — going through the motions of deliberation while the decision is already made. This is common in organizational contexts where deliberation is required by process but the outcome is predetermined. Performative deliberation is worse than no deliberation because it consumes resources without producing the structural benefits, and it creates the appearance of examined decision-making where none exists.

The difference is traceable: genuine deliberation produces decisions that would not have been made without it. If the deliberation process never changes the outcome, it is not functioning.`,
      },
    ],
    next: {
      label: 'Next: A Structural Explanation of Execution',
      href: '/thinking/execution',
      id: 'T-04',
    },
    related: [
      { id: 'T-05', label: 'μ — Time Viscosity', href: '/thinking/time-viscosity' },
      { id: 'T-08', label: 'Exit Rights and Irreversible Harm', href: '/thinking/exit-rights' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-03 · Entscheidungsarchitektur',
    title: 'Konkrete Wege der Überlegung',
    subtitle: 'Überlegung ist nicht Langsamkeit — sie ist strukturierte Erweiterung des Entscheidungsraums',
    sections: [
      {
        heading: 'Das Missverständnis',
        body: `Überlegung wird gemeinhin mit Langsamkeit assoziiert. Die überlegte Person ist diejenige, die länger braucht, mehr berücksichtigt, später entscheidet. In Umgebungen, die Geschwindigkeit belohnen, wird Überlegung als Kosten behandelt — eine Reibung, die reduziert werden soll.

Diese Rahmung ist falsch auf eine Art, die systematisches Entscheidungsversagen erzeugt.

Überlegung ist keine Geschwindigkeitsvariable. Es ist ein struktureller Prozess. Sein Zweck ist nicht, die Entscheidung zu verzögern, sondern den Raum der Optionen zu erweitern, bevor die Entscheidung getroffen wird. Eine schnelle Entscheidung aus einem kleinen Optionsraum ist nicht effizienter als eine langsame aus einem großen. Sie ist einfach eingeschränkter.`,
      },
      {
        heading: 'Was Überlegung tatsächlich tut',
        body: `Überlegung erfüllt drei strukturelle Funktionen.

Die erste ist Optionsgenerierung. Die meisten Menschen berücksichtigen beim Treffen einer Entscheidung weniger Optionen als existieren. Die anfängliche Rahmung eines Problems — wie es präsentiert wird, welche Alternativen sichtbar sind — bestimmt, was berücksichtigt wird. Überlegung schafft Raum, die Rahmung selbst in Frage zu stellen: Ist das wirklich eine binäre Wahl?

Die zweite ist Konsequenzkartierung. Eine Entscheidung ist kein isoliertes Ereignis. Es ist ein Knoten in einer Trajektorie. Überlegung kartiert die nachgelagerten Konsequenzen jeder Option — nicht um Gewissheit zu erreichen, sondern um die Irreversibilitätsstruktur sichtbar zu machen.

Die dritte ist Annahmeaufdeckung. Jede Entscheidung basiert auf Annahmen darüber, wie die Welt funktioniert. Überlegung macht diese Annahmen explizit, damit sie untersucht werden können. Die gefährlichsten Annahmen sind diejenigen, die sich wie Fakten anfühlen.`,
      },
      {
        heading: 'Die drei Wege',
        body: `Überlegung hat drei konkrete Wege, die jeweils auf ein anderes strukturelles Versagen abzielen.

Der erste Weg ist Neuformulierung. Vor der Analyse von Optionen die Rahmung untersuchen. Fragen: Wer hat dies als das Problem definiert? Was wird als fest angenommen, was es möglicherweise nicht ist?

Der zweite Weg ist Konsequenzerweiterung. Jede Option in der Zeit vorwärts kartieren: einen Monat, ein Jahr, fünf Jahre. Dann seitwärts kartieren: wer sonst ist betroffen, und haben sie Ausstiegsmöglichkeiten?

Der dritte Weg ist Annahmenumkehrung. Die Kernannahme hinter der bevorzugten Option nehmen und fragen: was wenn das falsch ist? Nicht als rhetorische Übung, sondern als echten strukturellen Test.`,
      },
      {
        heading: 'Die Beziehung zur Geschwindigkeit',
        body: `Überlegung erfordert nicht immer mehr Zeit. Sie erfordert mehr Struktur.

In einer vertrauten Domäne, mit einem gut kalibrierten internen Modell, können die drei Wege schnell ausgeführt werden. In einer unbekannten Domäne oder in einer Situation mit hohen Einsätzen und erheblicher Irreversibilität erfordert Überlegung mehr Zeit.

Die praktische Implikation: Die angemessene Investition in Überlegung skaliert mit zwei Variablen — der Irreversibilität der Entscheidung und der Unvertrautheit der Domäne. Geringe Irreversibilität, vertraute Domäne: schnell. Hohe Irreversibilität, unbekannte Domäne: langsam.`,
      },
      {
        heading: 'Wenn Überlegung scheitert',
        body: `Überlegung kann auf zwei Arten scheitern.

Die erste ist Lähmung — der Überlegungsprozess endet nie, weil der Entscheidungsraum sich immer weiter ausdehnt. Gute Überlegung hat einen definierten Umfang und eine Abbruchbedingung.

Die zweite ist performative Überlegung — durch die Bewegungen der Überlegung zu gehen, während die Entscheidung bereits gefallen ist. Performative Überlegung ist schlimmer als keine Überlegung, weil sie Ressourcen verbraucht ohne die strukturellen Vorteile zu produzieren.

Der Unterschied ist nachverfolgbar: echte Überlegung produziert Entscheidungen, die ohne sie nicht getroffen worden wären.`,
      },
    ],
    next: {
      label: 'Weiter: Strukturelle Erklärung der Ausführung',
      href: '/thinking/execution',
      id: 'T-04',
    },
    related: [
      { id: 'T-05', label: 'μ — Zeitviskosität', href: '/thinking/time-viscosity' },
      { id: 'T-08', label: 'Austrittsrechte und irreversibler Schaden', href: '/thinking/exit-rights' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-03 · 决策架构',
    title: '深思熟虑的具体路径',
    subtitle: '深思熟虑不是缓慢——而是决策空间的结构性扩展',
    sections: [
      {
        heading: '误解',
        body: `深思熟虑通常与缓慢相关联。深思熟虑的人是花更多时间、考虑更多、决定更晚的人。在奖励速度的环境中，深思熟虑被视为成本——一种需要减少的摩擦。

这种框架以一种产生系统性决策失败的方式是错误的。

深思熟虑不是速度变量。它是一个结构性过程。其目的不是延迟决策，而是在做出决策之前扩展选项空间。从小选项空间做出的快速决策并不比从大选项空间做出的慢速决策更有效率。它只是更受限制。`,
      },
      {
        heading: '深思熟虑实际上做什么',
        body: `深思熟虑执行三种结构性功能。

第一是选项生成。大多数人在面临决策时考虑的选项比存在的少。问题的初始框架——如何呈现它，哪些替代方案可见——决定了什么被考虑。深思熟虑创造空间来质疑框架本身：这真的是二元选择吗？

第二是后果映射。决策不是孤立的事件。它是轨道上的一个节点。深思熟虑映射每个选项的下游后果——不是为了实现确定性，而是使不可逆性结构可见。

第三是假设浮现。每个决策都基于关于世界如何运作的假设。深思熟虑使这些假设明确，以便可以检验它们。最危险的假设是那些感觉像事实的假设。`,
      },
      {
        heading: '三条路径',
        body: `深思熟虑有三条具体路径，每条针对不同的结构性失败。

第一条路径是重新框架。在分析选项之前，检查框架。问：谁将这定义为问题？什么被假设为固定的但可能不是？重新框架并不总是改变决策。但它改变了做出决策的基础——从继承的框架到经过检验的框架。

第二条路径是后果延伸。将每个选项在时间上向前映射：一个月、一年、五年。然后横向映射：还有谁受到影响，他们有退出选项吗？时间延伸和利益相关者映射的结合揭示了决策的不可逆性结构。

第三条路径是假设反转。采取首选选项背后的核心假设并问：如果这是错的怎么办？不是作为修辞练习，而是作为真正的结构性测试。如果假设是错的，决策还有意义吗？`,
      },
      {
        heading: '与速度的关系',
        body: `深思熟虑并不总是需要更多时间。它需要更多结构。

在熟悉的领域，有良好校准的内部模型，三条路径可以快速执行。在不熟悉的领域，或在风险高且不可逆性显著的情况下，深思熟虑需要更多时间。

实际含义是：深思熟虑的适当投入与两个变量成比例——决策的不可逆性和领域的不熟悉程度。低不可逆性、熟悉领域：快。高不可逆性、不熟悉领域：慢。错误是因为领域感觉熟悉而对高不可逆性决策应用快速处理。`,
      },
      {
        heading: '深思熟虑何时失败',
        body: `深思熟虑可能以两种方式失败。

第一种是瘫痪——深思熟虑过程永不终止，因为决策空间不断扩大。这不是深思熟虑的失败；这是深思熟虑过程未能包含终止条件的失败。好的深思熟虑有明确的范围和终止条件。

第二种是表演性深思熟虑——经历深思熟虑的动作，而决策已经做出。表演性深思熟虑比没有深思熟虑更糟糕，因为它消耗资源而不产生结构性益处，并且创造了不存在的经过检验的决策的外观。

区别是可追踪的：真正的深思熟虑产生没有它就不会做出的决策。如果深思熟虑过程从未改变结果，它就没有在运作。`,
      },
    ],
    next: {
      label: '下一篇：执行力的结构性解释',
      href: '/thinking/execution',
      id: 'T-04',
    },
    related: [
      { id: 'T-05', label: 'μ 时间粘度', href: '/thinking/time-viscosity' },
      { id: 'T-08', label: '退出权与不可逆伤害', href: '/thinking/exit-rights' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function DeliberationPage() {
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
        background: 'linear-gradient(90deg, #1B3A5C, transparent)',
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

