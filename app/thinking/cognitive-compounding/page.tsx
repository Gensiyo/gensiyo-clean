// app/thinking/cognitive-compounding/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

// ─── Content ──────────────────────────────────────────────────────────────────

const content = {
  en: {
    tag: 'T-01 · Cognitive Capital',
    title: 'The Compounding Mechanism of Cognitive Capital',
    subtitle: 'Why understanding compounds — and when it stops',
    sections: [
      {
        heading: 'The Basic Claim',
        body: `Cognitive capital compounds. This is not a metaphor. It is a structural property of how understanding works.

When you understand something deeply, you do not simply know one more thing. You gain a new instrument for understanding other things. Each genuine insight becomes a lens. Lenses multiply. The capacity to see grows faster than the individual inputs that produced it.

This is compounding: the return on investment increases as the base grows.`,
      },
      {
        heading: 'The Difference from Financial Capital',
        body: `Financial capital compounds through external mechanisms — interest rates, market returns, reinvestment. The system does the work; the holder provides the principal.

Cognitive capital is different in one critical way: the compounding mechanism is internal. It requires active engagement. A person who stops using their understanding does not merely stop growing — the capital begins to decay. Unused frameworks become rigid. Rigid frameworks become filters that block new information rather than process it.

This is why cognitive capital has a maintenance cost that financial capital does not. Holding it requires continuous use.`,
      },
      {
        heading: 'The Conditions for Compounding',
        body: `Not all learning compounds. Memorizing isolated facts does not compound — it accumulates linearly, and the returns stay flat. Compounding requires three conditions:

First, depth over breadth. Surface knowledge does not connect to other knowledge. Deep understanding creates connection points — hooks that new information can attach to and reorganize around.

Second, structural thinking. The ability to see patterns across domains — to recognize that a mechanism in biology is the same mechanism in economics — is what allows understanding in one area to accelerate understanding in another.

Third, autonomy. Compounding requires the freedom to follow implications wherever they lead. When learning is directed entirely by external requirements, it optimizes for compliance rather than connection. The compounding mechanism breaks.`,
      },
      {
        heading: 'The Asymmetry',
        body: `Cognitive capital creates asymmetry over time. Two people starting from similar positions diverge not because one works harder, but because one is compounding and the other is accumulating.

The divergence is invisible at first. In the early period, the accumulator may even appear ahead — they have more discrete facts, more certifications, more visible outputs. The compounder appears to be moving slowly, going deep on things that do not immediately translate into results.

The asymmetry becomes visible only when complexity increases. When a situation requires integrating multiple domains, holding contradictions, navigating genuine uncertainty — the structural difference becomes decisive. The compounder has infrastructure. The accumulator has inventory.`,
      },
      {
        heading: 'The Connection to Autonomous Learning',
        body: `GENSIYO is built on a foundational principle: autonomous self-directed learning is not one learning style among many. It is the only condition under which cognitive capital can compound.

This is because compounding requires following the internal logic of understanding — the moment when you realize that what you just learned changes the meaning of something you already knew. This reorganization cannot be scheduled. It cannot be assigned. It happens when the learner has enough freedom to notice it and enough stability to follow it.

This is why the framework does not offer a curriculum. It offers infrastructure for the process that produces compounding.`,
      },
    ],
    next: {
      label: 'Next: The Resilience Mechanism',
      href: '/thinking/cognitive-resilience',
      id: 'T-02',
    },
    related: [
      { id: 'T-03', label: 'Concrete Pathways of Deliberation', href: '/thinking/deliberation' },
      { id: 'T-06', label: 'Core Stability', href: '/thinking/core-stability' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-01 · Kognitives Kapital',
    title: 'Der Zinseszins-Mechanismus des kognitiven Kapitals',
    subtitle: 'Warum Verstehen sich verzinst — und wann es aufhört',
    sections: [
      {
        heading: 'Die Grundthese',
        body: `Kognitives Kapital verzinst sich. Das ist keine Metapher. Es ist eine strukturelle Eigenschaft der Funktionsweise von Verstehen.

Wenn Sie etwas tief verstehen, wissen Sie nicht einfach eine Sache mehr. Sie gewinnen ein neues Instrument zum Verstehen anderer Dinge. Jede echte Einsicht wird zu einer Linse. Linsen multiplizieren sich. Die Fähigkeit zu sehen wächst schneller als die einzelnen Inputs, die sie erzeugt haben.

Das ist Verzinsung: die Rendite auf Investitionen steigt, wenn die Basis wächst.`,
      },
      {
        heading: 'Der Unterschied zu finanziellem Kapital',
        body: `Finanzielles Kapital verzinst sich durch externe Mechanismen — Zinssätze, Marktrenditen, Reinvestition. Das System erledigt die Arbeit; der Inhaber stellt das Kapital bereit.

Kognitives Kapital unterscheidet sich in einem entscheidenden Punkt: Der Verzinsungsmechanismus ist intern. Er erfordert aktives Engagement. Eine Person, die aufhört, ihr Verständnis zu nutzen, wächst nicht nur nicht mehr — das Kapital beginnt zu zerfallen. Ungenutzte Frameworks werden starr. Starre Frameworks werden zu Filtern, die neue Informationen blockieren statt verarbeiten.

Deshalb hat kognitives Kapital Erhaltungskosten, die finanzielles Kapital nicht hat. Es zu halten erfordert kontinuierliche Nutzung.`,
      },
      {
        heading: 'Die Bedingungen für Verzinsung',
        body: `Nicht alles Lernen verzinst sich. Das Auswendiglernen isolierter Fakten verzinst sich nicht — es akkumuliert linear, und die Renditen bleiben flach. Verzinsung erfordert drei Bedingungen:

Erstens Tiefe statt Breite. Oberflächliches Wissen verbindet sich nicht mit anderem Wissen. Tiefes Verstehen schafft Verbindungspunkte — Haken, an denen sich neue Informationen anheften und reorganisieren können.

Zweitens strukturelles Denken. Die Fähigkeit, Muster über Domänen hinweg zu erkennen — zu erkennen, dass ein Mechanismus in der Biologie derselbe Mechanismus in der Wirtschaft ist — ermöglicht es, dass Verstehen in einem Bereich das Verstehen in einem anderen beschleunigt.

Drittens Autonomie. Verzinsung erfordert die Freiheit, Implikationen zu folgen, wohin sie führen. Wenn Lernen vollständig durch externe Anforderungen gesteuert wird, optimiert es auf Compliance statt Verbindung. Der Verzinsungsmechanismus bricht zusammen.`,
      },
      {
        heading: 'Die Asymmetrie',
        body: `Kognitives Kapital schafft mit der Zeit Asymmetrie. Zwei Menschen, die von ähnlichen Ausgangspositionen starten, divergieren nicht, weil einer härter arbeitet, sondern weil einer verzinst und der andere akkumuliert.

Die Divergenz ist zunächst unsichtbar. In der frühen Phase kann der Akkumulator sogar voraus erscheinen — er hat mehr diskrete Fakten, mehr Zertifizierungen, mehr sichtbare Ergebnisse. Der Verzinsende erscheint langsam zu sein, tief in Dinge eintauchend, die sich nicht sofort in Ergebnisse übersetzen.

Die Asymmetrie wird erst sichtbar, wenn die Komplexität zunimmt. Wenn eine Situation die Integration mehrerer Domänen erfordert, Widersprüche aushält, echte Unsicherheit navigiert — wird der strukturelle Unterschied entscheidend. Der Verzinsende hat Infrastruktur. Der Akkumulator hat Inventar.`,
      },
      {
        heading: 'Die Verbindung zum autonomen Lernen',
        body: `GENSIYO basiert auf einem Grundprinzip: autonomes selbstgesteuertes Lernen ist nicht ein Lernstil unter vielen. Es ist die einzige Bedingung, unter der kognitives Kapital sich verzinsen kann.

Das liegt daran, dass Verzinsung erfordert, der inneren Logik des Verstehens zu folgen — dem Moment, in dem man erkennt, dass das, was man gerade gelernt hat, die Bedeutung von etwas verändert, das man bereits wusste. Diese Reorganisation kann nicht geplant werden. Sie kann nicht zugewiesen werden. Sie geschieht, wenn der Lernende genug Freiheit hat, sie zu bemerken, und genug Stabilität, ihr zu folgen.

Deshalb bietet das Framework keinen Lehrplan. Es bietet Infrastruktur für den Prozess, der Verzinsung erzeugt.`,
      },
    ],
    next: {
      label: 'Weiter: Der Resilienzmechanismus',
      href: '/thinking/cognitive-resilience',
      id: 'T-02',
    },
    related: [
      { id: 'T-03', label: 'Konkrete Wege der Überlegung', href: '/thinking/deliberation' },
      { id: 'T-06', label: 'Kernstabilität', href: '/thinking/core-stability' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-01 · 认知资本',
    title: '认知资本的复利机制',
    subtitle: '为何理解会复利增长——以及何时停止',
    sections: [
      {
        heading: '基本命题',
        body: `认知资本复利增长。这不是比喻。这是理解运作方式的一种结构性属性。

当你深刻理解某件事时，你不只是多知道了一件事。你获得了一种理解其他事物的新工具。每一个真正的洞见都成为一个透镜。透镜不断倍增。看见的能力比产生它的单个输入增长得更快。

这就是复利：随着基础增长，投资回报率也在增加。`,
      },
      {
        heading: '与金融资本的区别',
        body: `金融资本通过外部机制复利——利率、市场回报、再投资。系统完成工作；持有者提供本金。

认知资本在一个关键方面不同：复利机制是内部的。它需要主动参与。一个停止使用自己理解能力的人，不只是停止增长——资本开始衰减。未被使用的框架变得僵硬。僵硬的框架成为阻断新信息而非处理信息的过滤器。

这就是为什么认知资本有金融资本没有的维护成本。持有它需要持续使用。`,
      },
      {
        heading: '复利的条件',
        body: `不是所有学习都会复利。记忆孤立的事实不会复利——它线性积累，回报保持平坦。复利需要三个条件：

第一，深度优于广度。表面知识不与其他知识连接。深度理解创造连接点——新信息可以附着并围绕其重组的钩子。

第二，结构性思维。跨领域识别模式的能力——认识到生物学中的某个机制与经济学中的机制相同——使一个领域的理解能够加速另一个领域的理解。

第三，自主性。复利需要自由地跟随含义延伸到任何地方。当学习完全由外部要求主导时，它为服从而非连接而优化。复利机制断裂。`,
      },
      {
        heading: '不对称性',
        body: `认知资本随时间创造不对称性。两个从相似起点出发的人发生分化，不是因为一个更努力，而是因为一个在复利而另一个在积累。

分化起初是不可见的。在早期，积累者甚至可能看起来领先——他们有更多离散事实、更多证书、更多可见产出。复利者看起来移动缓慢，深入研究不能立即转化为结果的事情。

不对称性只有在复杂性增加时才变得可见。当一种情况需要整合多个领域、保持矛盾、在真正的不确定性中导航——结构性差异变得决定性。复利者拥有基础设施。积累者拥有库存。`,
      },
      {
        heading: '与自主学习的连接',
        body: `GENSIYO 建立在一个基础原则之上：自主性自我导向学习不是众多学习风格之一。它是认知资本能够复利的唯一条件。

这是因为复利需要遵循理解的内在逻辑——那个你意识到刚刚学到的东西改变了你已经知道的某件事的含义的时刻。这种重组无法被安排。无法被分配。它发生在学习者有足够自由去注意到它，并有足够稳定性去跟随它的时候。

这就是为什么框架不提供课程。它提供产生复利的过程的基础设施。`,
      },
    ],
    next: {
      label: '下一篇：韧性机制',
      href: '/thinking/cognitive-resilience',
      id: 'T-02',
    },
    related: [
      { id: 'T-03', label: '深思熟虑的具体路径', href: '/thinking/deliberation' },
      { id: 'T-06', label: '内核稳定', href: '/thinking/core-stability' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CognitiveCompoundingPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Header ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '72px', paddingBottom: '56px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 32px' }}>

          <Link href="/thinking" style={{
            fontFamily: 'var(--gs-font-ui)',
            fontSize: '12px',
            color: 'var(--gs-fog)',
            textDecoration: 'none',
            letterSpacing: '0.04em',
            display: 'inline-block',
            marginBottom: '32px',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
          >
            {t.back}
          </Link>

          <div style={{
            fontFamily: 'var(--gs-font-ui)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)',
            marginBottom: '16px',
          }}>
            {t.tag}
          </div>

          <h1 style={{
            fontFamily: 'var(--gs-font-display)',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 300,
            letterSpacing: '0.02em',
            lineHeight: 1.2,
            color: 'var(--gs-warm-white)',
            marginBottom: '16px',
          }}>
            {t.title}
          </h1>

          <p style={{
            fontFamily: 'var(--gs-font-display)',
            fontSize: '18px',
            fontStyle: 'italic',
            color: 'var(--gs-fog)',
          }}>
            {t.subtitle}
          </p>

        </div>
      </div>

      {/* ── Accent line ── */}
      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, #2D6A4F, transparent)',
        maxWidth: '800px',
        margin: '0 auto',
      }} />

      {/* ── Body ── */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '64px 32px 80px' }}>

        {t.sections.map((section, i) => (
          <div key={i} style={{ marginBottom: '52px' }}>
            <h2 style={{
              fontFamily: 'var(--gs-font-ui)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)',
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '1px solid var(--gs-rule)',
            }}>
              {section.heading}
            </h2>
            {section.body.split('\n\n').map((para, j) => (
              <p key={j} style={{
                fontFamily: 'var(--gs-font-ui)',
                fontSize: '16px',
                fontWeight: 300,
                lineHeight: 1.85,
                color: 'var(--gs-ink)',
                marginBottom: '20px',
                letterSpacing: '0.01em',
              }}>
                {para}
              </p>
            ))}
          </div>
        ))}

        {/* ── Rule ── */}
        <div style={{
          width: '40px',
          height: '2px',
          background: 'var(--gs-accent)',
          margin: '64px 0 48px',
        }} />

        {/* ── Next Article ── */}
        <Link href={t.next.href} style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 28px',
          background: 'var(--gs-navy-deep)',
          borderRadius: '10px',
          textDecoration: 'none',
          marginBottom: '32px',
          transition: 'background 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}
        >
          <div>
            <div style={{
              fontFamily: 'var(--gs-font-ui)',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase' as const,
              color: 'var(--gs-fog)',
              marginBottom: '6px',
            }}>
              {t.next.id}
            </div>
            <div style={{
              fontFamily: 'var(--gs-font-display)',
              fontSize: '18px',
              fontWeight: 400,
              color: 'var(--gs-warm-white)',
            }}>
              {t.next.label}
            </div>
          </div>
          <span style={{ color: 'var(--gs-accent)', fontSize: '20px' }}>→</span>
        </Link>

        {/* ── Related ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
        }}>
          {t.related.map((r) => (
            <Link key={r.id} href={r.href} style={{
              display: 'block',
              padding: '16px 20px',
              background: 'var(--gs-warm-white)',
              borderLeft: '2px solid var(--gs-rule)',
              textDecoration: 'none',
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
                fontFamily: 'var(--gs-font-ui)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: 'var(--gs-fog)',
                marginBottom: '6px',
              }}>
                {r.id}
              </div>
              <div style={{
                fontFamily: 'var(--gs-font-display)',
                fontSize: '15px',
                color: 'var(--gs-navy-deep)',
                lineHeight: 1.3,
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
