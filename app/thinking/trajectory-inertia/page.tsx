// app/thinking/trajectory-inertia/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-07 · Gen-Invest',
    title: 'Three Layers of Trajectory Inertia',
    subtitle: 'Why systems continue on failing paths — and what makes change structurally possible',
    sections: [
      {
        heading: 'The Question',
        body: `Why do systems — individuals, organizations, institutions — continue on paths that are clearly not working? The standard explanations invoke irrationality, denial, or lack of information. These explanations are insufficient.

Systems that continue on failing paths are often fully aware that the path is failing. They have the information. They have the analysis. They may even have a plan. And yet the trajectory continues.

The explanation is structural. Trajectory inertia is not a psychological phenomenon. It is the combined effect of three structural mechanisms that operate simultaneously and reinforce each other. Understanding each mechanism separately is necessary for understanding why change is so difficult — and what structural conditions actually make change possible.`,
      },
      {
        heading: 'Layer One — Sunk Cost Lock-In',
        body: `The first layer is the most visible. Sunk cost lock-in occurs when prior investments — money, time, effort, reputation — create psychological and practical pressure to continue in the same direction.

The psychological mechanism is well-documented: humans systematically overweight prior investments when evaluating current options. A project that has consumed two years of effort feels harder to abandon than a project that started yesterday, even if their future prospects are identical. The past investment is not recoverable either way. But it functions as an anchor.

The practical mechanism is less discussed but often more binding. Prior investments create dependencies. The infrastructure built for the current path does not transfer to alternative paths. The skills developed are path-specific. The relationships formed are oriented toward the current direction. Exiting requires not just accepting the sunk cost psychologically but dismantling the practical apparatus built around the current trajectory.

The combination of psychological anchoring and practical dependency produces a force that keeps systems on their current path even when the path is visibly failing. This is not irrationality — it is a rational response to a real cost structure that standard analysis ignores.`,
      },
      {
        heading: 'Layer Two — Institutional Path Dependency',
        body: `The second layer operates at the structural level of the system itself. Institutional path dependency occurs when the system's internal structures — processes, roles, incentives, decision rules — are optimized for the current path and create friction against any alternative.

This mechanism is distinct from sunk cost lock-in because it does not require psychological attachment. Even a system that intellectually accepts the need for change encounters structural resistance: the processes that would need to change are the processes through which change must be decided; the roles that would need to be eliminated are occupied by people with decision-making authority; the incentives that drive behavior are calibrated to the current path.

Path dependency means the system is self-reinforcing. Each cycle on the current path further optimizes the system for that path and further increases the structural cost of deviation. The longer the system has been on a path, the more its internal structure reflects that path — and the more disruptive any departure becomes.

This is why organizational change is so reliably difficult even when the need for change is universally acknowledged. The difficulty is not primarily motivational. It is structural: the system that must execute the change is the system that is optimized for the current state.`,
      },
      {
        heading: 'Layer Three — Cognitive Inertia',
        body: `The third layer operates at the level of perception and interpretation. Cognitive inertia occurs when existing mental frameworks — the models, categories, and interpretive structures through which information is processed — filter incoming information in ways that preserve the current trajectory.

This mechanism is the most insidious because it is invisible from inside the system. A system with cognitive inertia does not experience itself as filtering information. It experiences itself as accurately perceiving reality. The filtering is built into the perception itself.

The mechanism works through two processes. The first is confirmatory processing: information consistent with the current framework is processed easily and retained; information inconsistent with the framework requires more cognitive effort to process and is more likely to be dismissed as noise, error, or exception. The second is categorical exclusion: information that does not fit existing categories is literally not perceived — it arrives but does not register as meaningful data.

The result is that a system with strong cognitive inertia can be surrounded by evidence that its current path is failing and genuinely not see it — not because of denial or deception, but because the perceptual apparatus is calibrated to the current framework.`,
      },
      {
        heading: 'Why the Layers Reinforce Each Other',
        body: `The three layers are not independent. They operate as a mutually reinforcing system.

Sunk cost lock-in increases the motivation to selectively process information that justifies the current path — reinforcing cognitive inertia. Cognitive inertia filters out evidence that would justify change — reducing the perceived urgency of addressing sunk costs. Institutional path dependency creates structural incentives to preserve the current path — reinforcing both the psychological attachment of sunk cost lock-in and the perceptual filtering of cognitive inertia.

This mutual reinforcement is why trajectory inertia is so resistant to standard interventions. Providing better information does not address path dependency or sunk cost anchoring. Changing incentives does not address cognitive inertia or sunk cost lock-in. Psychological interventions do not address institutional structure.

Effective change requires addressing all three layers simultaneously — or sequencing interventions in an order that dismantles the reinforcement structure. The first intervention must be chosen for its leverage on the overall system, not its direct effect on a single layer.`,
      },
    ],
    next: {
      label: 'Next: Exit Rights and Irreversible Harm',
      href: '/thinking/exit-rights',
      id: 'T-08',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u2014 Time Viscosity', href: '/thinking/time-viscosity' },
      { id: 'T-04', label: 'A Structural Explanation of Execution', href: '/thinking/execution' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-07 · Gen-Invest',
    title: 'Drei Schichten der Trajektorientriägheit',
    subtitle: 'Warum Systeme auf versagenden Pfaden weitermachen — und was Veränderung strukturell möglich macht',
    sections: [
      {
        heading: 'Die Frage',
        body: `Warum machen Systeme — Individuen, Organisationen, Institutionen — auf Pfaden weiter, die offensichtlich nicht funktionieren? Die Standarderklärungen berufen sich auf Irrationalität, Verleugnung oder Informationsmangel. Diese Erklärungen sind unzureichend.

Systeme, die auf versagenden Pfaden weitermachen, sind sich oft vollständig bewusst, dass der Pfad versagt. Sie haben die Information. Sie haben die Analyse. Sie haben möglicherweise sogar einen Plan. Und dennoch setzt sich die Trajektorie fort.

Die Erklärung ist strukturell. Trajektorientriägheit ist kein psychologisches Phänomen. Es ist der kombinierte Effekt von drei strukturellen Mechanismen, die gleichzeitig wirken und sich gegenseitig verstärken.`,
      },
      {
        heading: 'Schicht Eins — Sunk-Cost-Bindung',
        body: `Die erste Schicht ist die sichtbarste. Sunk-Cost-Bindung tritt auf, wenn frühere Investitionen — Geld, Zeit, Aufwand, Reputation — psychologischen und praktischen Druck erzeugen, in dieselbe Richtung weiterzumachen.

Der psychologische Mechanismus ist gut dokumentiert: Menschen gewichten frühere Investitionen systematisch zu hoch bei der Bewertung aktueller Optionen.

Der praktische Mechanismus ist weniger diskutiert, aber oft bindender. Frühere Investitionen schaffen Abhängigkeiten. Die für den aktuellen Pfad aufgebaute Infrastruktur überträgt sich nicht auf alternative Pfade.

Die Kombination aus psychologischer Verankerung und praktischer Abhängigkeit erzeugt eine Kraft, die Systeme auf ihrem aktuellen Pfad hält, selbst wenn der Pfad sichtbar versagt.`,
      },
      {
        heading: 'Schicht Zwei — Institutionelle Pfadabhängigkeit',
        body: `Die zweite Schicht wirkt auf der strukturellen Ebene des Systems selbst. Institutionelle Pfadabhängigkeit tritt auf, wenn die internen Strukturen des Systems für den aktuellen Pfad optimiert sind und Reibung gegen jede Alternative erzeugen.

Dieser Mechanismus unterscheidet sich von der Sunk-Cost-Bindung, weil er keine psychologische Bindung erfordert. Selbst ein System, das intellektuell die Notwendigkeit von Veränderung akzeptiert, begegnet strukturellem Widerstand.

Pfadabhängigkeit bedeutet, dass das System selbstverstärkend ist. Jeder Zyklus auf dem aktuellen Pfad optimiert das System weiter für diesen Pfad und erhöht weiter die strukturellen Kosten der Abweichung.`,
      },
      {
        heading: 'Schicht Drei — Kognitive Trägheit',
        body: `Die dritte Schicht wirkt auf der Ebene der Wahrnehmung und Interpretation. Kognitive Trägheit tritt auf, wenn bestehende mentale Frameworks eingehende Informationen auf eine Weise filtern, die die aktuelle Trajektorie bewahrt.

Dieser Mechanismus ist der heimtückischste, weil er von innen im System unsichtbar ist. Ein System mit kognitiver Trägheit erlebt sich nicht als Informationen filternd. Es erlebt sich als die Realität genau wahrnehmend.

Das Ergebnis ist, dass ein System mit starker kognitiver Trägheit von Beweisen umgeben sein kann, dass sein aktueller Pfad versagt, und es genuин nicht sieht — nicht wegen Verleugnung, sondern weil der Wahrnehmungsapparat auf das aktuelle Framework kalibriert ist.`,
      },
      {
        heading: 'Warum sich die Schichten gegenseitig verstärken',
        body: `Die drei Schichten sind nicht unabhängig. Sie wirken als sich gegenseitig verstärkendes System.

Sunk-Cost-Bindung erhöht die Motivation, Informationen selektiv zu verarbeiten, die den aktuellen Pfad rechtfertigen — kognitive Trägheit verstärkend. Kognitive Trägheit filtert Beweise heraus, die Veränderung rechtfertigen würden. Institutionelle Pfadabhängigkeit schafft strukturelle Anreize, den aktuellen Pfad zu bewahren.

Diese gegenseitige Verstärkung ist der Grund, warum Trajektorientriägheit so resistent gegen Standardinterventionen ist. Effektive Veränderung erfordert die gleichzeitige Adressierung aller drei Schichten.`,
      },
    ],
    next: {
      label: 'Weiter: Austrittsrechte und irreversibler Schaden',
      href: '/thinking/exit-rights',
      id: 'T-08',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u2014 Zeitviskosit\u00E4t', href: '/thinking/time-viscosity' },
      { id: 'T-04', label: 'Strukturelle Erkl\u00E4rung der Ausf\u00FChrung', href: '/thinking/execution' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-07 · Gen-Invest',
    title: '轨道惯性的三层机制',
    subtitle: '为何系统在失败路径上继续——以及什么使改变在结构上成为可能',
    sections: [
      {
        heading: '问题',
        body: `为什么系统——个人、组织、机构——在明显不起作用的路径上继续前进？标准解释援引非理性、否认或信息缺乏。这些解释是不够的。

在失败路径上继续的系统通常完全意识到路径正在失败。他们有信息。他们有分析。他们甚至可能有计划。然而轨道继续。

解释是结构性的。轨道惯性不是心理现象。它是三种结构性机制同时运作并相互强化的综合效果。分别理解每种机制是理解为何改变如此困难——以及什么结构性条件实际上使改变成为可能的必要条件。`,
      },
      {
        heading: '第一层——沉没成本锁定',
        body: `第一层是最可见的。沉没成本锁定发生在先前投资——金钱、时间、努力、声誉——在同一方向继续产生心理和实际压力时。

心理机制有充分记录：人类在评估当前选项时系统性地过度权重先前投资。消耗了两年努力的项目比昨天开始的项目感觉更难放弃，即使它们的未来前景相同。过去的投资无论如何都无法收回。但它起到锚的作用。

实际机制讨论较少，但往往更具约束力。先前投资创造依赖。为当前路径建立的基础设施不能转移到替代路径。发展的技能是路径特定的。形成的关系面向当前方向。退出不仅需要心理上接受沉没成本，还需要拆除围绕当前轨道建立的实际装置。

心理锚定和实际依赖的结合产生了一种力量，使系统保持在当前路径上，即使路径明显失败。这不是非理性——这是对标准分析忽略的真实成本结构的理性响应。`,
      },
      {
        heading: '第二层——制度路径依赖',
        body: `第二层在系统本身的结构层面运作。制度路径依赖发生在系统的内部结构——流程、角色、激励、决策规则——为当前路径优化并对任何替代方案产生摩擦时。

这种机制与沉没成本锁定不同，因为它不需要心理依附。即使一个系统在智识上接受改变的必要性，也会遇到结构性阻力：需要改变的流程是必须通过其做出改变决定的流程；需要消除的角色由具有决策权的人占据；驱动行为的激励针对当前路径校准。

路径依赖意味着系统是自我强化的。当前路径上的每个周期进一步优化系统以适应该路径，并进一步增加偏离的结构性成本。系统在路径上的时间越长，其内部结构越反映该路径——任何离开都变得越具破坏性。

这就是为什么即使在普遍承认改变需求时，组织变革也如此可靠地困难。困难主要不是动机性的。它是结构性的：必须执行变革的系统是针对当前状态优化的系统。`,
      },
      {
        heading: '第三层——认知惯性',
        body: `第三层在感知和解释层面运作。认知惯性发生在现有的心理框架——模型、类别和解释性结构——以保持当前轨道的方式过滤传入信息时。

这种机制是最隐险的，因为从系统内部看是不可见的。具有认知惯性的系统不会体验到自己在过滤信息。它体验到自己在准确感知现实。过滤被内置到感知本身中。

该机制通过两个过程运作。第一是确认性处理：与当前框架一致的信息被轻松处理并保留；与框架不一致的信息需要更多认知努力来处理，更可能被作为噪音、错误或例外而被忽视。第二是类别排除：不适合现有类别的信息字面上无法被感知——它到达但不作为有意义的数据被注册。

结果是具有强烈认知惯性的系统可以被其当前路径正在失败的证据包围，而真诚地看不到它——不是因为否认或欺骗，而是因为感知装置针对当前框架校准。`,
      },
      {
        heading: '为何各层相互强化',
        body: `三层不是独立的。它们作为相互强化的系统运作。

沉没成本锁定增加了选择性处理证明当前路径合理的信息的动机——强化认知惯性。认知惯性过滤掉证明改变合理的证据——降低了解决沉没成本的感知紧迫性。制度路径依赖创造了保留当前路径的结构性激励——强化了沉没成本锁定的心理依附和认知惯性的感知过滤。

这种相互强化是为什么轨道惯性对标准干预如此有抵抗力。提供更好的信息不能解决路径依赖或沉没成本锚定。改变激励不能解决认知惯性或沉没成本锁定。心理干预不能解决制度结构。

有效的改变需要同时解决所有三层——或以拆除强化结构的顺序安排干预。第一个干预必须根据其对整体系统的杠杆作用来选择，而不是其对单一层的直接效果。`,
      },
    ],
    next: {
      label: '下一篇：退出权与不可逆伤害',
      href: '/thinking/exit-rights',
      id: 'T-08',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u65F6\u95F4\u7C98\u5EA6', href: '/thinking/time-viscosity' },
      { id: 'T-04', label: '\u6267\u884C\u529B\u7684\u7ED3\u6784\u6027\u89E3\u91CA', href: '/thinking/execution' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function TrajectoryInertiaPage() {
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

