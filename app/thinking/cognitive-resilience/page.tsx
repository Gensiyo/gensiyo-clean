// app/thinking/cognitive-resilience/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-02 · Cognitive Capital',
    title: 'The Resilience Mechanism of Cognitive Capital',
    subtitle: 'Not recovery speed — structural capacity under pressure',
    sections: [
      {
        heading: 'What Resilience Is Not',
        body: `Resilience is commonly understood as the ability to bounce back — to recover quickly after disruption. This understanding is not wrong, but it is incomplete in a way that matters.

Recovery speed is a symptom of resilience. It is not the mechanism. Focusing on recovery speed leads to interventions that treat the symptom: techniques for calming down faster, protocols for returning to baseline, methods for suppressing the visible effects of pressure.

These interventions can be useful. But they do not build resilience. They manage its absence.`,
      },
      {
        heading: 'The Structural Definition',
        body: `Resilience, in the GENSIYO framework, is defined structurally: it is the capacity to maintain function under pressure without fundamental compromise.

Three elements of this definition matter.

First, function — not comfort, not performance optimization, not peak output. Function means the ability to continue processing, deciding, and acting at a level sufficient to navigate the situation. A system under pressure does not need to perform at its best. It needs to remain operational.

Second, under pressure — not in ideal conditions. Resilience is only relevant when conditions are adverse. A system that functions well only when everything is stable is not resilient; it is fragile with good luck.

Third, without fundamental compromise — this is the critical qualifier. A system that maintains function by abandoning its core principles is not resilient. It has simply chosen a different kind of failure.`,
      },
      {
        heading: 'The Mechanism',
        body: `What produces resilience? The answer is structural, not motivational.

Resilience comes from having resources that are not consumed by the pressure itself. When a system is under pressure, it draws on reserves. If the pressure consumes the same resources the system needs to process the pressure, the system enters a spiral: more pressure requires more resources, which are depleted by the pressure, which creates more pressure.

Cognitive resilience requires reserves that exist outside the domain being pressured. This is why cognitive capital in multiple domains is more resilient than deep specialization in one: when one domain is under pressure, the others provide the processing capacity to navigate it.

It is also why internal stability — 内核稳定 — is not a psychological comfort but a functional requirement. A stable internal reference point allows the system to process external pressure without confusing the pressure with a threat to identity. When pressure is not experienced as identity threat, the cognitive resources normally consumed by self-protection become available for problem-solving.`,
      },
      {
        heading: 'The Difference from Robustness',
        body: `Resilience and robustness are often conflated. They are different structural properties.

Robustness is resistance to disruption — a robust system is hard to disturb. It achieves stability through rigidity. The limitation of robustness is that it fails suddenly and completely when the disruption exceeds the resistance threshold. A robust system has no mechanism for navigating disruption; it only has a mechanism for resisting it.

Resilience is the capacity to function through disruption — a resilient system can be disturbed and continue operating. It achieves stability through adaptability. The limitation of resilience is that it requires more maintenance: an adaptable system must continuously recalibrate.

GENSIYO is designed around resilience, not robustness. The reason is the nature of complex environments: they produce disruptions that exceed any fixed resistance threshold. A system that can only resist will eventually fail. A system that can function through disruption can navigate indefinitely.`,
      },
      {
        heading: 'Building the Mechanism',
        body: `Cognitive resilience is not built by practicing recovery. It is built by developing the structural conditions that make recovery unnecessary — or at least, faster and less costly.

The three conditions are: breadth of cognitive capital across domains, internal stability as a stable reference point, and the habit of distinguishing between pressure on the system and threat to the system. These are not the same thing. Pressure is a demand for resources. Threat is a signal of potential irreversible damage. Confusing them consumes resources that could be used to navigate the actual situation.

This distinction — between pressure and threat — is one of the core calibration skills GENSIYO builds. It is the difference between a system that escalates every difficulty into a crisis and a system that processes difficulties at the appropriate level.`,
      },
    ],
    next: {
      label: 'Next: Concrete Pathways of Deliberation',
      href: '/thinking/deliberation',
      id: 'T-03',
    },
    related: [
      { id: 'T-01', label: 'The Compounding Mechanism', href: '/thinking/cognitive-compounding' },
      { id: 'T-06', label: 'Core Stability', href: '/thinking/core-stability' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-02 · Kognitives Kapital',
    title: 'Der Resilienzmechanismus des kognitiven Kapitals',
    subtitle: 'Nicht Erholungsgeschwindigkeit — strukturelle Kapazität unter Druck',
    sections: [
      {
        heading: 'Was Resilienz nicht ist',
        body: `Resilienz wird allgemein als die Fähigkeit verstanden, sich zu erholen — sich nach einer Störung schnell zu erholen. Dieses Verständnis ist nicht falsch, aber es ist unvollständig auf eine Art und Weise, die wichtig ist.

Erholungsgeschwindigkeit ist ein Symptom von Resilienz. Es ist nicht der Mechanismus. Die Fokussierung auf Erholungsgeschwindigkeit führt zu Interventionen, die das Symptom behandeln: Techniken zum schnelleren Beruhigen, Protokolle zur Rückkehr zur Baseline, Methoden zur Unterdrückung der sichtbaren Auswirkungen von Druck.

Diese Interventionen können nützlich sein. Aber sie bauen keine Resilienz auf. Sie managen ihre Abwesenheit.`,
      },
      {
        heading: 'Die strukturelle Definition',
        body: `Resilienz ist im GENSIYO-Framework strukturell definiert: Es ist die Kapazität, unter Druck funktionsfähig zu bleiben ohne grundlegenden Kompromiss.

Drei Elemente dieser Definition sind wichtig.

Erstens Funktion — nicht Komfort, nicht Leistungsoptimierung, nicht Spitzenleistung. Funktion bedeutet die Fähigkeit, weiterhin zu verarbeiten, zu entscheiden und auf einem Niveau zu handeln, das ausreicht, um die Situation zu navigieren. Ein System unter Druck muss nicht sein Bestes leisten. Es muss betriebsfähig bleiben.

Zweitens unter Druck — nicht unter idealen Bedingungen. Resilienz ist nur relevant, wenn die Bedingungen widrig sind. Ein System, das nur funktioniert, wenn alles stabil ist, ist nicht resilient; es ist fragil mit Glück.

Drittens ohne grundlegenden Kompromiss — das ist der entscheidende Qualifikator. Ein System, das Funktion aufrechterhält, indem es seine Kernprinzipien aufgibt, ist nicht resilient. Es hat einfach eine andere Art des Scheiterns gewählt.`,
      },
      {
        heading: 'Der Mechanismus',
        body: `Was erzeugt Resilienz? Die Antwort ist strukturell, nicht motivational.

Resilienz entsteht durch Ressourcen, die nicht durch den Druck selbst verbraucht werden. Wenn ein System unter Druck steht, greift es auf Reserven zurück. Wenn der Druck dieselben Ressourcen verbraucht, die das System benötigt, um den Druck zu verarbeiten, gerät das System in eine Spirale: Mehr Druck erfordert mehr Ressourcen, die durch den Druck erschöpft werden, was mehr Druck erzeugt.

Kognitive Resilienz erfordert Reserven, die außerhalb der unter Druck stehenden Domäne existieren. Deshalb ist kognitives Kapital in mehreren Domänen resilienter als tiefe Spezialisierung in einer: Wenn eine Domäne unter Druck steht, liefern die anderen die Verarbeitungskapazität, um sie zu navigieren.

Es ist auch der Grund, warum innere Stabilität — 内核稳定 — kein psychologischer Komfort, sondern eine funktionale Anforderung ist. Ein stabiler interner Referenzpunkt ermöglicht es dem System, externen Druck zu verarbeiten, ohne den Druck mit einer Bedrohung der Identität zu verwechseln.`,
      },
      {
        heading: 'Der Unterschied zu Robustheit',
        body: `Resilienz und Robustheit werden oft gleichgesetzt. Sie sind unterschiedliche strukturelle Eigenschaften.

Robustheit ist Widerstand gegen Störungen — ein robustes System ist schwer zu stören. Es erreicht Stabilität durch Starrheit. Die Einschränkung der Robustheit besteht darin, dass sie plötzlich und vollständig versagt, wenn die Störung den Widerstandsschwellenwert überschreitet.

Resilienz ist die Kapazität, durch Störungen hindurch zu funktionieren — ein resilientes System kann gestört werden und weiter funktionieren. Es erreicht Stabilität durch Anpassungsfähigkeit.

GENSIYO ist um Resilienz herum konzipiert, nicht um Robustheit. Der Grund ist die Natur komplexer Umgebungen: Sie erzeugen Störungen, die jeden festen Widerstandsschwellenwert überschreiten.`,
      },
      {
        heading: 'Den Mechanismus aufbauen',
        body: `Kognitive Resilienz wird nicht durch das Üben von Erholung aufgebaut. Sie wird durch die Entwicklung der strukturellen Bedingungen aufgebaut, die Erholung unnötig machen — oder zumindest schneller und kostengünstiger.

Die drei Bedingungen sind: Breite des kognitiven Kapitals über Domänen hinweg, innere Stabilität als stabiler Referenzpunkt und die Gewohnheit, zwischen Druck auf das System und Bedrohung des Systems zu unterscheiden. Das sind nicht dieselben Dinge. Druck ist eine Nachfrage nach Ressourcen. Bedrohung ist ein Signal für potenzielle irreversible Schäden. Sie zu verwechseln verbraucht Ressourcen, die zur Navigation der tatsächlichen Situation verwendet werden könnten.

Diese Unterscheidung — zwischen Druck und Bedrohung — ist eine der zentralen Kalibrierungsfähigkeiten, die GENSIYO aufbaut.`,
      },
    ],
    next: {
      label: 'Weiter: Konkrete Wege der Überlegung',
      href: '/thinking/deliberation',
      id: 'T-03',
    },
    related: [
      { id: 'T-01', label: 'Der Zinseszins-Mechanismus', href: '/thinking/cognitive-compounding' },
      { id: 'T-06', label: 'Kernstabilität', href: '/thinking/core-stability' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-02 · 认知资本',
    title: '认知资本的韧性机制',
    subtitle: '不是恢复速度——而是压力下的结构性能力',
    sections: [
      {
        heading: '韧性不是什么',
        body: `韧性通常被理解为恢复的能力——在混乱后快速恢复。这种理解并没有错，但它以一种重要的方式不够完整。

恢复速度是韧性的症状。它不是机制。专注于恢复速度会导致治疗症状的干预：更快平静下来的技术、回到基线的协议、抑制压力可见效果的方法。

这些干预可能有用。但它们不构建韧性。它们管理的是韧性的缺失。`,
      },
      {
        heading: '结构性定义',
        body: `在 GENSIYO 框架中，韧性被结构性地定义：它是在压力下保持功能而不产生根本性妥协的能力。

这个定义的三个要素很重要。

第一，功能——不是舒适，不是性能优化，不是峰值输出。功能意味着能够在足以导航当前情况的水平上继续处理、决策和行动。处于压力下的系统不需要表现最好。它需要保持运营。

第二，在压力下——不是在理想条件下。韧性只在条件不利时才相关。只有在一切都稳定时才能运作的系统不是有韧性的；它是靠好运维持的脆弱系统。

第三，没有根本性妥协——这是关键限定词。通过放弃核心原则来维持功能的系统不是有韧性的。它只是选择了一种不同的失败方式。`,
      },
      {
        heading: '机制',
        body: `什么产生韧性？答案是结构性的，不是动机性的。

韧性来自于拥有不被压力本身消耗的资源。当系统处于压力下时，它会动用储备。如果压力消耗了系统处理压力所需的相同资源，系统就会进入螺旋：更多压力需要更多资源，这些资源被压力耗尽，产生更多压力。

认知韧性需要存在于被施压领域之外的储备。这就是为什么多个领域的认知资本比在一个领域的深度专业化更有韧性：当一个领域处于压力下时，其他领域提供导航它的处理能力。

这也是为什么内部稳定——内核稳定——不是心理舒适而是功能性要求。稳定的内部参考点使系统能够处理外部压力，而不会将压力与身份威胁混淆。当压力不被体验为身份威胁时，通常被自我保护消耗的认知资源就可以用于解决问题。`,
      },
      {
        heading: '与稳健性的区别',
        body: `韧性和稳健性经常被混淆。它们是不同的结构性属性。

稳健性是对干扰的抵抗——稳健的系统难以被扰动。它通过刚性实现稳定。稳健性的局限在于，当干扰超过抵抗阈值时，它会突然且完全失败。

韧性是在干扰中维持功能的能力——有韧性的系统可以被扰动并继续运作。它通过适应性实现稳定。

GENSIYO 围绕韧性而非稳健性设计。原因是复杂环境的本质：它们产生超过任何固定抵抗阈值的干扰。只能抵抗的系统最终会失败。能够在干扰中运作的系统可以无限期地导航。`,
      },
      {
        heading: '构建机制',
        body: `认知韧性不是通过练习恢复来构建的。它是通过发展使恢复变得不必要的结构性条件来构建的——或者至少，更快更低成本。

三个条件是：跨领域的认知资本广度、作为稳定参考点的内部稳定，以及区分系统压力与系统威胁的习惯。这些不是同一件事。压力是对资源的需求。威胁是潜在不可逆损害的信号。混淆它们会消耗本可用于导航实际情况的资源。

这种区分——压力与威胁之间——是 GENSIYO 构建的核心校准技能之一。这是将每个困难升级为危机的系统与在适当水平处理困难的系统之间的区别。`,
      },
    ],
    next: {
      label: '下一篇：深思熟虑的具体路径',
      href: '/thinking/deliberation',
      id: 'T-03',
    },
    related: [
      { id: 'T-01', label: '复利机制', href: '/thinking/cognitive-compounding' },
      { id: 'T-06', label: '内核稳定', href: '/thinking/core-stability' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function CognitiveResiliencePage() {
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
        background: 'linear-gradient(90deg, #2D6A4F, transparent)',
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

