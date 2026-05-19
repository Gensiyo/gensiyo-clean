// app/thinking/core-stability/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-06 · Mental Maturity',
    title: 'Core Stability',
    subtitle: 'Not emotional control — the structural condition for functioning under pressure',
    sections: [
      {
        heading: 'The Misidentification',
        body: `Core stability is consistently misidentified as emotional control — the ability to suppress, regulate, or manage emotional responses under pressure. This misidentification is consequential because it directs effort toward the wrong intervention.

Emotional control is a behavioral output. It is what a stable system produces under pressure. It is not the stability itself. A person can display emotional control through suppression — appearing stable while the internal system is in disarray. This is not core stability. It is performance.

Core stability is a structural condition: the presence of an internal reference point that remains consistent under pressure. It is not about what the system displays. It is about what the system has access to when external conditions become adverse.`,
      },
      {
        heading: 'The Structural Definition',
        body: `A system has core stability when it possesses a stable internal reference — a set of values, principles, or self-understanding that does not change in response to external pressure.

This reference point serves a specific function: it allows the system to distinguish between pressure on the system and threat to the system. These are structurally different situations that require different responses.

Pressure is a demand for resources. It increases the cost of operation but does not change what the system is or what it is for. Threat is a signal of potential irreversible damage to the system itself. Confusing the two is one of the most expensive cognitive errors a system can make: it consumes the resources needed to navigate pressure on responses designed for threat, producing escalation where calibration was needed.

Core stability is the structural condition that makes this distinction possible. Without a stable internal reference, every pressure is experienced as potential threat — the system has no basis for distinguishing between them.`,
      },
      {
        heading: 'The Four Dimensions',
        body: `In the GENSIYO framework, core stability is defined across four measurable dimensions.

The first is value consistency. The system's core values do not change under pressure. This does not mean rigidity — values can be examined and updated through deliberate reflection. What it means is that they do not change in response to social pressure, threat of loss, or the desire to avoid conflict. A system whose values shift with the environment has no stable reference point.

The second is narrative coherence. The system maintains a coherent account of itself across time — including its failures, changes, and contradictions. Narrative coherence is not self-deception or selective memory. It is the capacity to integrate difficulty into a continuous self-understanding rather than experiencing each pressure as a threat to identity.

The third is boundary integrity. The system knows where it ends and where external pressure begins. It can receive criticism, negative feedback, and adversarial information without experiencing these as attacks on identity. The boundary between self and environment is permeable to information but not to identity dissolution.

The fourth is recovery trajectory. Under significant pressure, all systems degrade. Core stability is not immunity to degradation — it is the structural condition that produces a reliable recovery trajectory. A stable system returns to its reference point after pressure is removed. An unstable system drifts and does not reliably return.`,
      },
      {
        heading: 'Why It Is an Engineering Condition',
        body: `Core stability is described in GENSIYO as an engineering condition rather than a psychological trait because it is definable, measurable, trainable, and verifiable.

It is definable: the four dimensions above provide a precise structural description. It is measurable: each dimension can be assessed through behavioral observation across different pressure states. It is trainable: the conditions that produce core stability — deliberate reflection on values, narrative integration of difficulty, boundary practice — can be systematically developed. It is verifiable: the presence of core stability is confirmed by behavior under pressure, not by self-report under comfortable conditions.

This matters because treating core stability as a psychological trait — something you either have or do not have, determined by temperament or early experience — makes it appear fixed. Treating it as an engineering condition makes it appear buildable. The evidence supports the engineering framing: core stability is reliably developed through specific practices over time.`,
      },
      {
        heading: 'The Connection to Decision Quality',
        body: `Core stability is a prerequisite for high-quality decision-making under pressure — which is precisely when decision quality matters most.

Under pressure, without core stability, three predictable distortions occur. First, the time horizon compresses: decisions that should be evaluated over months are evaluated over days, because pressure creates urgency that overrides long-term thinking. Second, the option space contracts: only options that relieve the immediate pressure become visible, while options that address root causes are filtered out. Third, the identity becomes a decision variable: choices are made to protect self-image rather than to navigate the situation.

Each of these distortions produces systematically worse decisions. And each is a direct consequence of the absence of a stable internal reference point.

Core stability does not guarantee good decisions. But it removes the structural distortions that make good decisions impossible under pressure. It is the floor condition — the minimum structural requirement for decision quality to be possible when it matters.`,
      },
    ],
    next: {
      label: 'Next: Three Layers of Trajectory Inertia',
      href: '/thinking/trajectory-inertia',
      id: 'T-07',
    },
    related: [
      { id: 'T-01', label: 'The Compounding Mechanism', href: '/thinking/cognitive-compounding' },
      { id: 'T-02', label: 'The Resilience Mechanism', href: '/thinking/cognitive-resilience' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-06 · Mentale Reife',
    title: 'Kernstabilität',
    subtitle: 'Nicht emotionale Kontrolle — die strukturelle Bedingung für Funktionsfähigkeit unter Druck',
    sections: [
      {
        heading: 'Die Fehlidentifikation',
        body: `Kernstabilität wird konsistent als emotionale Kontrolle fehlidentifiziert — die Fähigkeit, emotionale Reaktionen unter Druck zu unterdrücken, zu regulieren oder zu managen. Diese Fehlidentifikation ist folgenreich, weil sie den Aufwand in Richtung der falschen Intervention lenkt.

Emotionale Kontrolle ist ein Verhaltensoutput. Es ist das, was ein stabiles System unter Druck produziert. Es ist nicht die Stabilität selbst. Eine Person kann emotionale Kontrolle durch Unterdrückung zeigen — stabil erscheinen, während das interne System in Unordnung ist. Das ist keine Kernstabilität. Es ist eine Leistung.

Kernstabilität ist eine strukturelle Bedingung: das Vorhandensein eines internen Referenzpunkts, der unter Druck konsistent bleibt.`,
      },
      {
        heading: 'Die strukturelle Definition',
        body: `Ein System hat Kernstabilität, wenn es eine stabile interne Referenz besitzt — eine Reihe von Werten, Prinzipien oder Selbstverständnis, die sich nicht als Reaktion auf externen Druck verändern.

Dieser Referenzpunkt erfüllt eine spezifische Funktion: Er ermöglicht es dem System, zwischen Druck auf das System und Bedrohung des Systems zu unterscheiden.

Druck ist eine Nachfrage nach Ressourcen. Bedrohung ist ein Signal für potenziellen irreversiblen Schaden am System selbst. Diese zu verwechseln ist einer der teuersten kognitiven Fehler, den ein System machen kann.

Kernstabilität ist die strukturelle Bedingung, die diese Unterscheidung ermöglicht. Ohne einen stabilen internen Referenzpunkt wird jeder Druck als potenzielle Bedrohung erlebt.`,
      },
      {
        heading: 'Die vier Dimensionen',
        body: `Im GENSIYO-Framework wird Kernstabilität über vier messbare Dimensionen definiert.

Die erste ist Wertkonsistenz. Die Kernwerte des Systems verändern sich nicht unter Druck. Das bedeutet nicht Starrheit — Werte können durch bewusste Reflexion untersucht und aktualisiert werden.

Die zweite ist narrative Kohärenz. Das System pflegt ein kohärentes Selbstbild über die Zeit — einschließlich seiner Misserfolge, Veränderungen und Widersprüche.

Die dritte ist Grenzintegrität. Das System weiß, wo es endet und wo externer Druck beginnt. Es kann Kritik und negative Rückmeldungen empfangen, ohne diese als Angriffe auf die Identität zu erleben.

Die vierte ist Erholungstrajektorie. Unter erheblichem Druck degradieren alle Systeme. Kernstabilität ist nicht Immunität gegen Degradation — es ist die strukturelle Bedingung, die eine zuverlässige Erholungstrajektorie erzeugt.`,
      },
      {
        heading: 'Warum es eine Ingenieurbedingung ist',
        body: `Kernstabilität wird in GENSIYO als Ingenieurbedingung statt als psychologische Eigenschaft beschrieben, weil sie definierbar, messbar, trainierbar und verifizierbar ist.

Sie ist definierbar: die vier Dimensionen oben liefern eine präzise strukturelle Beschreibung. Sie ist messbar: jede Dimension kann durch Verhaltensbeobachtung bewertet werden. Sie ist trainierbar: die Bedingungen, die Kernstabilität erzeugen, können systematisch entwickelt werden. Sie ist verifizierbar: das Vorhandensein von Kernstabilität wird durch Verhalten unter Druck bestätigt.

Dies ist wichtig, weil die Behandlung von Kernstabilität als psychologische Eigenschaft sie als fest erscheinen lässt. Die Behandlung als Ingenieurbedingung macht sie aufbaubar.`,
      },
      {
        heading: 'Die Verbindung zur Entscheidungsqualität',
        body: `Kernstabilität ist eine Voraussetzung für hochwertige Entscheidungsfindung unter Druck — genau dann, wenn Entscheidungsqualität am wichtigsten ist.

Unter Druck, ohne Kernstabilität, treten drei vorhersehbare Verzerrungen auf. Erstens komprimiert sich der Zeithorizont. Zweitens zieht sich der Optionsraum zusammen. Drittens wird die Identität zu einer Entscheidungsvariablen.

Kernstabilität garantiert keine guten Entscheidungen. Aber sie beseitigt die strukturellen Verzerrungen, die gute Entscheidungen unter Druck unmöglich machen. Es ist die Bodenbedingung.`,
      },
    ],
    next: {
      label: 'Weiter: Drei Schichten der Trajektorientriägheit',
      href: '/thinking/trajectory-inertia',
      id: 'T-07',
    },
    related: [
      { id: 'T-01', label: 'Der Zinseszins-Mechanismus', href: '/thinking/cognitive-compounding' },
      { id: 'T-02', label: 'Der Resilienzmechanismus', href: '/thinking/cognitive-resilience' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-06 · 心智成熟',
    title: '内核稳定',
    subtitle: '不是情绪控制——而是在压力下维持功能的结构性条件',
    sections: [
      {
        heading: '误识别',
        body: `内核稳定被持续误识别为情绪控制——在压力下抑制、调节或管理情绪反应的能力。这种误识别是有后果的，因为它将努力引向错误的干预。

情绪控制是行为输出。它是稳定系统在压力下产生的东西。它不是稳定性本身。一个人可以通过抑制来展示情绪控制——表现稳定而内部系统处于混乱中。这不是内核稳定。这是表演。

内核稳定是一种结构性条件：存在一个在压力下保持一致的内部参考点。它不是关于系统展示什么。而是关于当外部条件变得不利时系统能访问什么。`,
      },
      {
        heading: '结构性定义',
        body: `当系统拥有稳定的内部参考——一组不会因外部压力而改变的价值观、原则或自我理解——时，它具有内核稳定。

这个参考点服务于特定功能：它允许系统区分对系统的压力和对系统的威胁。这是需要不同应对的结构上不同的情况。

压力是对资源的需求。它增加了运营成本，但不改变系统是什么或为何而存在。威胁是系统本身潜在不可逆损害的信号。混淆两者是系统可能犯的最昂贵的认知错误之一。

内核稳定是使这种区分成为可能的结构性条件。没有稳定的内部参考点，每个压力都被体验为潜在威胁——系统没有区分它们的基础。`,
      },
      {
        heading: '四个维度',
        body: `在 GENSIYO 框架中，内核稳定在四个可测量维度上定义。

第一是价值一致性。系统的核心价值在压力下不会改变。这不意味着刚性——价值观可以通过刻意反思来检验和更新。它的意思是它们不会因社会压力、失去威胁或避免冲突的愿望而改变。

第二是叙事连贯性。系统跨时间维持关于自身的连贯叙述——包括其失败、变化和矛盾。叙事连贯性不是自欺欺人。它是将困难整合到连续自我理解中的能力，而不是将每个压力体验为身份威胁。

第三是边界完整性。系统知道它在哪里结束，外部压力从哪里开始。它可以接收批评和负面反馈，而不将这些体验为对身份的攻击。

第四是恢复轨道。在显著压力下，所有系统都会退化。内核稳定不是对退化的免疫——而是产生可靠恢复轨道的结构性条件。稳定的系统在压力消除后返回其参考点。不稳定的系统漂移且不可靠地返回。`,
      },
      {
        heading: '为何它是工程条件',
        body: `内核稳定在 GENSIYO 中被描述为工程条件而非心理特质，因为它是可定义的、可测量的、可训练的和可验证的。

它是可定义的：上面的四个维度提供了精确的结构性描述。它是可测量的：每个维度可以通过跨不同压力状态的行为观察来评估。它是可训练的：产生内核稳定的条件——刻意的价值反思、困难的叙事整合、边界练习——可以系统地发展。它是可验证的：内核稳定的存在通过压力下的行为确认，而不是在舒适条件下的自我报告。

这很重要，因为将内核稳定视为心理特质——你要么拥有要么没有，由气质或早期经历决定——使它看起来是固定的。将其视为工程条件使其看起来是可构建的。证据支持工程框架：内核稳定通过特定实践随时间可靠地发展。`,
      },
      {
        heading: '与决策质量的连接',
        body: `内核稳定是压力下高质量决策制定的先决条件——而这恰恰是决策质量最重要的时候。

在压力下，没有内核稳定，三种可预测的扭曲会发生。第一，时间视野压缩：应该在数月内评估的决策在数天内评估，因为压力创造了压倒长期思维的紧迫性。第二，选项空间收缩：只有能缓解即时压力的选项变得可见，而解决根本原因的选项被过滤掉。第三，身份成为决策变量：做出选择是为了保护自我形象而不是导航情况。

每种扭曲都产生系统性更差的决策。每种都是缺乏稳定内部参考点的直接后果。

内核稳定不保证好的决策。但它消除了使好决策在压力下不可能的结构性扭曲。它是底部条件——决策质量在重要时刻成为可能的最低结构性要求。`,
      },
    ],
    next: {
      label: '下一篇：轨道惯性的三层机制',
      href: '/thinking/trajectory-inertia',
      id: 'T-07',
    },
    related: [
      { id: 'T-01', label: '认知资本的复利机制', href: '/thinking/cognitive-compounding' },
      { id: 'T-02', label: '认知资本的韧性机制', href: '/thinking/cognitive-resilience' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function CoreStabilityPage() {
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
        background: 'linear-gradient(90deg, #7B5E3A, transparent)',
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

