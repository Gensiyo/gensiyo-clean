// app/thinking/exit-rights/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'T-08 · Governance',
    title: 'Exit Rights and Irreversible Harm',
    subtitle: 'The severity of a decision is determined by who bears the cost — and whether they can leave',
    sections: [
      {
        heading: 'The Core Principle',
        body: `The severity of a decision is not determined by its scale, its visibility, or the intentions of the decision-maker. It is determined by two structural variables: who bears the cost of the decision, and whether those who bear the cost have the option to exit.

This principle cuts across standard frameworks for evaluating decision quality. A decision can be well-reasoned, honestly made, and executed with full transparency — and still be structurally severe if the costs fall on those who cannot leave.

Exit rights are not merely a legal or procedural concept. They are a structural condition that determines the moral weight of a decision. When exit is possible, those who bear costs have recourse: they can remove themselves from the cost-bearing position. When exit is impossible, they have none.`,
      },
      {
        heading: 'The Asymmetry of Cost and Exit',
        body: `Most significant decisions create an asymmetry between those who make them and those who bear their costs.

The decision-maker typically bears some costs and retains exit options. They can revise the decision, resign from the role, or otherwise remove themselves from the consequences. This is not a moral failing — it is a structural feature of decision-making authority. Authority concentrates the power to decide while distributing the consequences.

The cost-bearers — those affected by the decision without having made it — typically have fewer options. Their exit costs are higher, their information about the decision is more limited, and their capacity to influence revision is lower. When the decision is reversible and exit is available, this asymmetry is manageable. When the decision is irreversible and exit is unavailable, the asymmetry becomes the central ethical and governance problem.

This is why exit rights are a governance concept, not just an individual one. The question is not only whether a specific person can leave a specific situation. It is whether the structural conditions of a decision — its reversibility, its distribution of costs, its information asymmetries — place some parties in positions from which they cannot exit.`,
      },
      {
        heading: 'Three Categories of Exit Unavailability',
        body: `Exit is unavailable in three structurally distinct ways, each with different governance implications.

The first is practical unavailability. Exit is technically possible but practically impossible due to cost, dependency, or lack of alternatives. An employee can technically resign, but if the local labor market offers no alternatives, the practical exit cost is prohibitive. A community can technically relocate, but if the resources required for relocation are absent, the option does not exist in any meaningful sense. Practical unavailability is the most common form and the most easily overlooked because the formal option appears to exist.

The second is temporal unavailability. Exit was possible before the decision was made but is no longer possible after it. The window closed with the decision. This is the form most directly connected to irreversible harm: the decision created a condition from which exit is no longer available, regardless of willingness or resources.

The third is existential unavailability. Some cost-bearers cannot exit by definition — future generations who will bear the consequences of current decisions have no exit option because they do not yet exist. Communities defined by place cannot exit the place without ceasing to be that community. This category includes any situation where the identity or existence of the cost-bearer is constituted by the very condition from which exit would be required.`,
      },
      {
        heading: 'The Governance Implication',
        body: `The governance implication of exit unavailability is direct: when cost-bearers cannot exit, the decision-maker's obligations increase substantially.

In the GENSIYO framework, this principle structures the Micro-Meso-Macro layering of governance requirements. At the Micro level, where costs are primarily borne by the decision-maker and exit is available, governance requirements are advisory. The decision-maker bears the consequences of their own choices and can correct course.

At the Meso level, where costs extend beyond the decision-maker to parties who have some but limited exit options — employees, customers, suppliers, community members — governance requirements become institutional. The decision-maker's obligations now include accounting for the interests of those who bear costs without full exit availability.

At the Macro level, where costs cross system boundaries and are borne by parties with no exit option — future generations, place-defined communities, societies — governance requirements are theoretically highest. The decision-maker is making choices whose costs will be borne by those who had no voice in making them and have no recourse after the fact.

The escalation of governance requirements tracks the escalation of exit unavailability. This is not an arbitrary ethical preference. It is a structural response to a structural condition: when exit is unavailable, the normal self-correcting mechanism of markets and individual choice does not function, and external governance requirements fill the gap.`,
      },
      {
        heading: 'The Connection to Irreversibility',
        body: `Exit rights and irreversibility are related but distinct concepts. Understanding their relationship clarifies both.

Irreversibility refers to the decision trajectory: once a path is taken, returning to the prior state is not possible. Exit rights refer to the position of cost-bearers: whether those who bear the costs of a decision can remove themselves from the cost-bearing position.

They are related because irreversible decisions typically create or eliminate exit options. A decision that permanently alters the environment of a community eliminates that community's exit from the altered environment. A decision that creates long-term dependencies reduces exit options for those who become dependent.

But they are distinct because reversibility is a property of the decision trajectory, while exit availability is a property of the relationship between the decision and its cost-bearers. A reversible decision can still eliminate exit options for specific parties during the period before reversal. An irreversible decision that affects only the decision-maker — who bears the cost willingly and with full information — raises fewer governance concerns than a reversible decision that temporarily removes exit options from parties who did not choose to be affected.

The combination of irreversibility and exit unavailability defines the highest-severity category of decisions. These are decisions where the cost cannot be undone and the cost-bearers have no recourse. They require the highest governance standards — not as a matter of preference, but as a structural necessity.`,
      },
    ],
    next: {
      label: 'Back to All Thinking Articles',
      href: '/thinking',
      id: '←',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u2014 Time Viscosity', href: '/thinking/time-viscosity' },
      { id: 'T-07', label: 'Three Layers of Trajectory Inertia', href: '/thinking/trajectory-inertia' },
    ],
    back: '← All Thinking Articles',
  },
  de: {
    tag: 'T-08 · Governance',
    title: 'Austrittsrechte und irreversibler Schaden',
    subtitle: 'Der Schweregrad einer Entscheidung wird bestimmt durch: wer die Kosten trägt — und ob sie austreten können',
    sections: [
      {
        heading: 'Das Kernprinzip',
        body: `Der Schweregrad einer Entscheidung wird nicht durch ihren Umfang, ihre Sichtbarkeit oder die Absichten des Entscheidungsträgers bestimmt. Er wird durch zwei strukturelle Variablen bestimmt: wer die Kosten der Entscheidung trägt, und ob diejenigen, die die Kosten tragen, die Möglichkeit haben, auszutreten.

Dieses Prinzip durchschneidet Standardrahmen zur Bewertung der Entscheidungsqualität. Eine Entscheidung kann gut durchdacht, ehrlich getroffen und mit voller Transparenz ausgeführt werden — und dennoch strukturell schwerwiegend sein, wenn die Kosten auf diejenigen fallen, die nicht gehen können.

Austrittsrechte sind nicht nur ein rechtliches oder verfahrenstechnisches Konzept. Sie sind eine strukturelle Bedingung, die das moralische Gewicht einer Entscheidung bestimmt.`,
      },
      {
        heading: 'Die Asymmetrie von Kosten und Austritt',
        body: `Die meisten bedeutenden Entscheidungen schaffen eine Asymmetrie zwischen denen, die sie treffen, und denen, die ihre Kosten tragen.

Der Entscheidungsträger trägt typischerweise einige Kosten und behält Ausstiegsmöglichkeiten. Die Kostenträger — diejenigen, die von der Entscheidung betroffen sind, ohne sie getroffen zu haben — haben typischerweise weniger Optionen.

Wenn die Entscheidung reversibel und der Austritt verfügbar ist, ist diese Asymmetrie handhabbar. Wenn die Entscheidung irreversibel und der Austritt nicht verfügbar ist, wird die Asymmetrie zum zentralen ethischen und Governance-Problem.`,
      },
      {
        heading: 'Drei Kategorien der Austrittsunavailabilität',
        body: `Austritt ist auf drei strukturell unterschiedliche Weisen nicht verfügbar, jede mit unterschiedlichen Governance-Implikationen.

Die erste ist praktische Unavailabilität. Austritt ist technisch möglich, aber praktisch unmöglich aufgrund von Kosten, Abhängigkeit oder fehlenden Alternativen.

Die zweite ist zeitliche Unavailabilität. Austritt war möglich, bevor die Entscheidung getroffen wurde, ist es aber danach nicht mehr. Das Fenster schloss sich mit der Entscheidung.

Die dritte ist existenzielle Unavailabilität. Einige Kostenträger können definitionsgemäß nicht austreten — zukünftige Generationen, die die Folgen aktueller Entscheidungen tragen werden, haben keine Austrittsmöglichkeit, weil sie noch nicht existieren.`,
      },
      {
        heading: 'Die Governance-Implikation',
        body: `Die Governance-Implikation der Austrittsunavailabilität ist direkt: Wenn Kostenträger nicht austreten können, steigen die Verpflichtungen des Entscheidungsträgers erheblich.

Im GENSIYO-Framework strukturiert dieses Prinzip die Micro-Meso-Macro-Schichtung der Governance-Anforderungen.

Auf der Micro-Ebene sind Governance-Anforderungen beratend. Auf der Meso-Ebene werden sie institutionell. Auf der Macro-Ebene sind sie theoretisch am höchsten.

Die Eskalation der Governance-Anforderungen verfolgt die Eskalation der Austrittsunavailabilität. Dies ist keine willkürliche ethische Präferenz. Es ist eine strukturelle Reaktion auf eine strukturelle Bedingung.`,
      },
      {
        heading: 'Die Verbindung zur Irreversibilität',
        body: `Austrittsrechte und Irreversibilität sind verwandte, aber unterschiedliche Konzepte.

Irreversibilität bezieht sich auf die Entscheidungstrajektorie. Austrittsrechte beziehen sich auf die Position der Kostenträger.

Die Kombination aus Irreversibilität und Austrittsunavailabilität definiert die Kategorie der höchsten Schwere von Entscheidungen. Dies sind Entscheidungen, bei denen die Kosten nicht rückgängig gemacht werden können und die Kostenträger keine Möglichkeit zur Abhilfe haben. Sie erfordern die höchsten Governance-Standards — nicht als Präferenz, sondern als strukturelle Notwendigkeit.`,
      },
    ],
    next: {
      label: 'Zur\u00FCck zu allen Thinking-Artikeln',
      href: '/thinking',
      id: '←',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u2014 Zeitviskosit\u00E4t', href: '/thinking/time-viscosity' },
      { id: 'T-07', label: 'Drei Schichten der Trajektorientriägheit', href: '/thinking/trajectory-inertia' },
    ],
    back: '← Alle Thinking-Artikel',
  },
  zh: {
    tag: 'T-08 · 治理',
    title: '退出权与不可逆伤害',
    subtitle: '决策的严重程度由谁承担代价——以及他们是否可以离开来决定',
    sections: [
      {
        heading: '核心原则',
        body: `决策的严重程度不由其规模、可见性或决策者的意图决定。它由两个结构性变量决定：谁承担决策的代价，以及承担代价的人是否有退出的选项。

这个原则贯穿评估决策质量的标准框架。一个决策可以是经过深思熟虑的、诚实做出的、以完全透明度执行的——如果代价落在无法离开的人身上，它在结构上仍然是严重的。

退出权不只是法律或程序概念。它是决定决策道德分量的结构性条件。当退出可能时，承担代价的人有追索权：他们可以将自己从承担代价的位置移开。当退出不可能时，他们没有任何追索权。`,
      },
      {
        heading: '代价与退出的不对称性',
        body: `大多数重要决策在做出决策的人和承担其代价的人之间创造不对称性。

决策者通常承担一些代价并保留退出选项。他们可以修改决策、辞去角色，或以其他方式将自己从后果中移除。这不是道德失败——这是决策权威的结构性特征。权威集中了决定的权力，同时分配后果。

代价承担者——那些在没有做出决策的情况下受到影响的人——通常有更少的选项。当决策是可逆的且退出可用时，这种不对称性是可管理的。当决策不可逆且退出不可用时，不对称性成为核心的伦理和治理问题。

这就是为什么退出权是治理概念，不只是个人概念。问题不只是特定的人是否可以离开特定的情况。而是决策的结构性条件——其可逆性、代价分配、信息不对称——是否将某些当事方置于无法退出的位置。`,
      },
      {
        heading: '退出不可用性的三个类别',
        body: `退出以三种结构上不同的方式不可用，每种都有不同的治理含义。

第一是实际不可用性。退出技术上可行但由于成本、依赖或缺乏替代方案而实际上不可能。员工技术上可以辞职，但如果当地劳动力市场没有提供替代方案，实际退出成本是禁止性的。实际不可用性是最常见的形式，也是最容易被忽视的，因为正式选项似乎存在。

第二是时间不可用性。退出在决策做出之前是可能的，但之后不再可能。窗口随决策关闭。这是与不可逆伤害最直接相关的形式：决策创造了一个退出不再可用的条件，不管意愿或资源如何。

第三是存在性不可用性。某些代价承担者根据定义无法退出——将承担当前决策后果的未来世代没有退出选项，因为他们尚不存在。由地方定义的社区不能在不停止成为那个社区的情况下退出那个地方。这个类别包括任何代价承担者的身份或存在由需要退出的条件本身构成的情况。`,
      },
      {
        heading: '治理含义',
        body: `退出不可用性的治理含义是直接的：当代价承担者无法退出时，决策者的义务大幅增加。

在 GENSIYO 框架中，这个原则构建了治理要求的 Micro-Meso-Macro 分层。在 Micro 层，代价主要由决策者承担且退出可用，治理要求是建议性的。决策者承担自己选择的后果并可以纠正路线。

在 Meso 层，代价延伸到决策者之外，到有一些但有限退出选项的当事方——员工、客户、供应商、社区成员——治理要求变为制度性的。

在 Macro 层，代价跨越系统边界，由没有退出选项的当事方承担——未来世代、由地方定义的社区、社会——治理要求理论上最高。

治理要求的升级跟踪退出不可用性的升级。这不是任意的伦理偏好。这是对结构性条件的结构性响应：当退出不可用时，市场和个人选择的正常自我纠正机制不起作用，外部治理要求填补这一空白。`,
      },
      {
        heading: '与不可逆性的连接',
        body: `退出权和不可逆性是相关但不同的概念。理解它们的关系澄清两者。

不可逆性指决策轨道：一旦走上一条路，返回先前状态是不可能的。退出权指代价承担者的位置：承担决策代价的人是否可以将自己从承担代价的位置移开。

它们相关，因为不可逆决策通常创造或消除退出选项。永久改变社区环境的决策消除了该社区从改变后的环境中退出的权利。

但它们不同，因为可逆性是决策轨道的属性，而退出可用性是决策与其代价承担者之间关系的属性。

不可逆性和退出不可用性的结合定义了最高严重程度类别的决策。这些是代价无法撤销且代价承担者没有追索权的决策。它们需要最高的治理标准——不是作为偏好，而是作为结构性必要。`,
      },
    ],
    next: {
      label: '返回全部 Thinking 文章',
      href: '/thinking',
      id: '←',
    },
    related: [
      { id: 'T-05', label: '\u03BC \u65F6\u95F4\u7C98\u5EA6', href: '/thinking/time-viscosity' },
      { id: 'T-07', label: '\u8F68\u9053\u60EF\u6027\u7684\u4E09\u5C42\u673A\u5236', href: '/thinking/trajectory-inertia' },
    ],
    back: '← 全部 Thinking 文章',
  },
}

export default function ExitRightsPage() {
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
        background: 'linear-gradient(90deg, #8B3A3A, transparent)',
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

