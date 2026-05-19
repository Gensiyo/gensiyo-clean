// app/thinking/execution/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-04 · Decision Architecture',
    title: 'A Structural Explanation of Execution Capacity',
    subtitle: 'Execution failure is rarely a motivation problem — it is almost always structural',
    sections: [
      {
        heading: 'The Standard Explanation',
        body: `When execution fails — when a person decides to do something and then does not do it — the standard explanation is motivational. They did not want it enough. They lacked discipline. They were not committed.

This explanation is wrong in the majority of cases. It is also harmful, because it directs the response toward motivation-building interventions that do not address the actual cause of failure.

Execution failure is a structural problem. It occurs when there is a mismatch between what a decision requires and what the system has available to execute it. The mismatch can exist at the level of resources, at the level of environment, or at the level of the decision itself.`,
      },
      {
        heading: 'The Three Structural Mismatches',
        body: `The first mismatch is resource-decision misalignment. A decision commits to an action that requires resources — time, energy, attention, money, skills — that the system does not have in the quantity the action requires. The decision was made without accounting for the resource cost. When the cost becomes real, execution fails.

This is the most common form of execution failure. It is not a motivation problem. It is a planning problem. The decision was made in a low-cost imaginary state and must be executed in a high-cost real state.

The second mismatch is environment-behavior misalignment. The environment in which the action must be executed does not support the action. The cues that would trigger the behavior are absent. The friction that prevents the behavior is high. The social environment does not reinforce it.

The third mismatch is decision-identity misalignment. The action required by the decision conflicts with how the person understands themselves. This is different from motivation: the person may want the outcome but experience the required action as not-me. Execution fails not because of insufficient desire but because of identity resistance.`,
      },
      {
        heading: 'Why Motivation Interventions Fail',
        body: `Motivation interventions — setting goals, building commitment, increasing accountability, visualizing outcomes — address none of the three structural mismatches.

They increase the pressure on the system to execute without increasing the system's capacity to execute. This produces a familiar pattern: increased effort for a short period, followed by collapse when the pressure is removed or when the resource cost becomes unsustainable.

The pattern is not a character failure. It is a predictable consequence of applying the wrong intervention to the correct diagnosis. The system does not have what it needs to execute the decision. Adding motivation does not change that. It only makes the failure more painful.`,
      },
      {
        heading: 'The Structural Intervention',
        body: `Structural interventions address the actual mismatch.

For resource-decision misalignment: redesign the decision to fit the available resources, or acquire the missing resources before committing to the decision. This requires honest accounting before commitment — not optimistic projection.

For environment-behavior misalignment: redesign the environment to support the behavior. Make the action easier to start. Reduce the friction between intention and first step. Change the cues. This is why behavior design — structuring the physical and social environment — is more reliable than willpower. It changes the default, not the resistance to the default.

For decision-identity misalignment: address the identity conflict directly. This requires distinguishing between the outcome (which may be genuinely desired) and the action required to achieve it (which may conflict with identity). Sometimes the resolution is identity update. Sometimes it is finding an alternative path to the same outcome that does not trigger identity resistance.`,
      },
      {
        heading: 'The Implication for Decision-Making',
        body: `The structural explanation of execution has a direct implication for how decisions should be made.

A decision that cannot be executed is not a decision. It is a wish. The difference is that a decision includes an account of the execution pathway: what resources are required, what environment is needed, what identity conflicts exist, and how each will be addressed.

This changes the moment of commitment. Most decision frameworks focus on the quality of the choice — which option is best. The structural approach adds a second question: given this choice, is execution feasible? If not, the choice itself must change — not the motivation to execute it.

This is a harder standard. It requires more from the decision-maker before commitment. But it produces a qualitatively different outcome: decisions that are made to be executed, not made to be attempted.`,
      },
    ],
    next: {
      label: 'Next: μ — Time Viscosity',
      href: '/thinking/time-viscosity',
      id: 'T-05',
    },
    related: [
      { id: 'T-03', label: 'Concrete Pathways of Deliberation', href: '/thinking/deliberation' },
      { id: 'T-07', label: 'Three Layers of Trajectory Inertia', href: '/thinking/trajectory-inertia' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-04 · Entscheidungsarchitektur',
    title: 'Eine strukturelle Erklärung der Ausführungskapazität',
    subtitle: 'Ausführungsversagen ist selten ein Motivationsproblem — es ist fast immer strukturell',
    sections: [
      {
        heading: 'Die Standarderklärung',
        body: `Wenn die Ausführung scheitert — wenn eine Person beschließt, etwas zu tun, und es dann nicht tut — ist die Standarderklärung motivational. Sie wollten es nicht genug. Ihnen fehlte Disziplin. Sie waren nicht engagiert.

Diese Erklärung ist in der Mehrheit der Fälle falsch. Sie ist auch schädlich, weil sie die Reaktion auf motivationsaufbauende Interventionen lenkt, die die eigentliche Ursache des Versagens nicht ansprechen.

Ausführungsversagen ist ein strukturelles Problem. Es tritt auf, wenn es eine Diskrepanz zwischen dem gibt, was eine Entscheidung erfordert, und dem, was das System zur Ausführung zur Verfügung hat.`,
      },
      {
        heading: 'Die drei strukturellen Diskrepanzen',
        body: `Die erste Diskrepanz ist Ressourcen-Entscheidungs-Fehlausrichtung. Eine Entscheidung verpflichtet sich zu einer Aktion, die Ressourcen erfordert, die das System nicht in der erforderlichen Menge hat. Die Entscheidung wurde getroffen, ohne die Ressourcenkosten zu berücksichtigen.

Die zweite Diskrepanz ist Umgebungs-Verhaltens-Fehlausrichtung. Die Umgebung, in der die Aktion ausgeführt werden muss, unterstützt die Aktion nicht. Die Hinweise, die das Verhalten auslösen würden, fehlen.

Die dritte Diskrepanz ist Entscheidungs-Identitäts-Fehlausrichtung. Die von der Entscheidung geforderte Aktion steht im Widerspruch dazu, wie die Person sich selbst versteht. Die Ausführung scheitert nicht wegen unzureichenden Wunsches, sondern wegen Identitätswiderstand.`,
      },
      {
        heading: 'Warum Motivationsinterventionen scheitern',
        body: `Motivationsinterventionen — Ziele setzen, Engagement aufbauen, Rechenschaftspflicht erhöhen, Ergebnisse visualisieren — sprechen keine der drei strukturellen Diskrepanzen an.

Sie erhöhen den Druck auf das System zur Ausführung, ohne die Kapazität des Systems zur Ausführung zu erhöhen. Dies erzeugt ein bekanntes Muster: erhöhte Anstrengung für eine kurze Periode, gefolgt von Zusammenbruch.

Das Muster ist kein Charakterversagen. Es ist eine vorhersehbare Konsequenz der Anwendung der falschen Intervention auf die richtige Diagnose.`,
      },
      {
        heading: 'Die strukturelle Intervention',
        body: `Strukturelle Interventionen adressieren die tatsächliche Diskrepanz.

Für Ressourcen-Entscheidungs-Fehlausrichtung: die Entscheidung neu gestalten, um in die verfügbaren Ressourcen zu passen, oder die fehlenden Ressourcen erwerben, bevor man sich zur Entscheidung verpflichtet.

Für Umgebungs-Verhaltens-Fehlausrichtung: die Umgebung neu gestalten, um das Verhalten zu unterstützen. Dies ist der Grund, warum Verhaltensdesign zuverlässiger ist als Willenskraft.

Für Entscheidungs-Identitäts-Fehlausrichtung: den Identitätskonflikt direkt ansprechen. Dies erfordert die Unterscheidung zwischen dem Ergebnis und der erforderlichen Aktion.`,
      },
      {
        heading: 'Die Implikation für die Entscheidungsfindung',
        body: `Die strukturelle Erklärung der Ausführung hat eine direkte Implikation dafür, wie Entscheidungen getroffen werden sollten.

Eine Entscheidung, die nicht ausgeführt werden kann, ist keine Entscheidung. Es ist ein Wunsch. Der Unterschied besteht darin, dass eine Entscheidung einen Ausführungsweg einschließt: welche Ressourcen erforderlich sind, welche Umgebung benötigt wird, welche Identitätskonflikte bestehen.

Dies ist ein härterer Standard. Es erfordert mehr vom Entscheidungsträger vor der Verpflichtung. Aber es erzeugt ein qualitativ anderes Ergebnis: Entscheidungen, die zur Ausführung getroffen werden, nicht zum Versuch.`,
      },
    ],
    next: {
      label: 'Weiter: μ — Zeitviskosität',
      href: '/thinking/time-viscosity',
      id: 'T-05',
    },
    related: [
      { id: 'T-03', label: 'Konkrete Wege der Überlegung', href: '/thinking/deliberation' },
      { id: 'T-07', label: 'Drei Schichten der Trajektorientriägheit', href: '/thinking/trajectory-inertia' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-04 · 决策架构',
    title: '执行力的结构性解释',
    subtitle: '执行失败很少是动机问题——几乎总是结构性问题',
    sections: [
      {
        heading: '标准解释',
        body: `当执行失败——当一个人决定做某事然后没有做到——标准解释是动机性的。他们不够想要。他们缺乏纪律。他们没有投入。

这种解释在大多数情况下是错误的。它也是有害的，因为它将应对引向不解决失败实际原因的动机建设干预。

执行失败是结构性问题。当决策所需与系统可用于执行的之间存在不匹配时，它就会发生。不匹配可以存在于资源层面、环境层面或决策本身层面。`,
      },
      {
        heading: '三种结构性不匹配',
        body: `第一种不匹配是资源-决策错位。决策承诺一个需要系统没有足够数量的资源——时间、精力、注意力、金钱、技能——的行动。决策在没有考虑资源成本的情况下做出。当成本变为现实时，执行失败。

这是最常见的执行失败形式。这不是动机问题。这是规划问题。决策在低成本的想象状态中做出，必须在高成本的真实状态中执行。

第二种不匹配是环境-行为错位。必须执行行动的环境不支持该行动。会触发行为的线索缺失。阻止行为的摩擦很高。社会环境不强化它。

第三种不匹配是决策-身份错位。决策所要求的行动与人如何理解自己相冲突。这与动机不同：人可能想要结果，但体验到所需行动为"不是我"。执行失败不是因为欲望不足，而是因为身份抵抗。`,
      },
      {
        heading: '为何动机干预失败',
        body: `动机干预——设定目标、建立承诺、增加问责、可视化结果——没有解决三种结构性不匹配中的任何一种。

它们增加了系统执行的压力，而没有增加系统执行的能力。这产生了一个熟悉的模式：短期内努力增加，然后在压力消除或资源成本变得不可持续时崩溃。

这种模式不是性格失败。这是将错误干预应用于正确诊断的可预测后果。系统没有执行决策所需的东西。增加动机不会改变这一点。它只会使失败更痛苦。`,
      },
      {
        heading: '结构性干预',
        body: `结构性干预解决实际的不匹配。

对于资源-决策错位：重新设计决策以适应可用资源，或在承诺决策之前获取缺失的资源。这需要在承诺之前进行诚实的核算——而不是乐观的预测。

对于环境-行为错位：重新设计环境以支持行为。使行动更容易开始。减少意图与第一步之间的摩擦。改变线索。这就是为什么行为设计——构建物理和社会环境——比意志力更可靠。它改变默认值，而不是对默认值的抵抗。

对于决策-身份错位：直接解决身份冲突。这需要区分结果（可能是真正想要的）和实现它所需的行动（可能与身份冲突）。有时解决方案是身份更新。有时是找到不触发身份抵抗的通往相同结果的替代路径。`,
      },
      {
        heading: '对决策制定的含义',
        body: `执行的结构性解释对如何做决策有直接含义。

无法执行的决策不是决策。它是愿望。区别在于决策包含执行路径的说明：需要什么资源，需要什么环境，存在什么身份冲突，以及每个将如何解决。

这改变了承诺的时刻。大多数决策框架关注选择的质量——哪个选项最好。结构性方法增加了第二个问题：鉴于这个选择，执行是否可行？如果不可行，选择本身必须改变——而不是执行它的动机。

这是一个更高的标准。它在承诺之前需要决策者付出更多。但它产生了质量上不同的结果：为执行而做的决策，而不是为尝试而做的决策。`,
      },
    ],
    next: {
      label: '下一篇：μ 时间粘度',
      href: '/thinking/time-viscosity',
      id: 'T-05',
    },
    related: [
      { id: 'T-03', label: '深思熟虑的具体路径', href: '/thinking/deliberation' },
      { id: 'T-07', label: '轨道惯性的三层机制', href: '/thinking/trajectory-inertia' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function ExecutionPage() {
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

