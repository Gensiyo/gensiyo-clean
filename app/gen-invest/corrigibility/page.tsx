'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#8B3A3A'

const content = {
  en: {
    tag: 'Gen-Invest · Core Concept',
    symbol: '↺',
    title: 'Corrigibility',
    subtitle: 'The structural capacity to correct course before the system loses steerability',
    intro: 'Corrigibility is the third pillar of the Gen-Invest framework. Where Ω measures the space of available futures and μ measures the rate at which that space closes, corrigibility measures whether the decision-making system itself can recognize error and change direction before it is too late. A system without corrigibility cannot learn from its own mistakes.',
    sections: [
      {
        heading: 'What corrigibility is — and is not',
        body: `Corrigibility is not the same as flexibility, adaptability, or open-mindedness. These are cognitive dispositions. Corrigibility is a structural property of a decision system.\n\nA corrigible system has the mechanisms to:\n— Receive disconfirming signals without filtering them out\n— Surface those signals to the level at which decisions are made\n— Act on those signals before the cost of correction exceeds the cost of error\n— Do this repeatedly, without the correction mechanisms themselves becoming corrupted\n\nA non-corrigible system cannot do these things — not because of bad intent, but because of structural impediments: misaligned incentives, information filters, authority structures that punish error-acknowledgment, or simply the absence of any feedback loop.`,
      },
      {
        heading: 'Corrigibility at the individual level',
        body: `Personal corrigibility is the capacity to update — to recognize that a path you have committed to is producing evidence against its own validity, and to act on that recognition before the exit costs become prohibitive.\n\nThis is harder than it sounds. The same cognitive mechanisms that produce commitment also produce resistance to updating. Sunk costs, identity fusion with choices, social accountability to stated positions — all of these raise the psychological cost of correction.\n\nGen-Invest treats personal corrigibility as an engineering problem: what structures, practices, and information environments make it more likely that you will receive and act on disconfirming signals before μ closes the window?`,
      },
      {
        heading: 'Corrigibility at the institutional level',
        body: `Organizational corrigibility is the property the OCE™ Quick Scan measures under the Decision Freedom Level (DFL) dimension. It asks: does this institution have the structural capacity to correct its own errors?\n\nThe enemies of institutional corrigibility are well-documented:\n— Hierarchies that punish bearers of bad news\n— Incentive structures that reward commitment over accuracy\n— Decision processes that filter dissent before it reaches authority\n— Success narratives that make alternative framings illegitimate\n— Authority concentration that eliminates the checks that enable error detection\n\nNone of these require malicious actors. They are the default emergent properties of institutions that have not specifically engineered against them.`,
      },
      {
        heading: 'The governance standard for corrigibility',
        body: `At the macro level, corrigibility becomes a governance requirement. Systems that affect people who cannot exit them must maintain the structural capacity to detect and correct systemic error.\n\nThis is the deepest connection between corrigibility and exit rights. When exit is not available, corrigibility is the only protection against systemic error. A macro-level system that has both eliminated exit rights and eliminated corrigibility has removed all mechanisms through which affected parties can influence or escape bad outcomes.\n\nThis is the condition Gen-Invest identifies as the highest-risk configuration — and the condition that defines the most stringent governance standard.`,
      },
      {
        heading: 'Building corrigibility',
        body: `Corrigibility is not a natural property of complex systems. It must be engineered. The building blocks are:\n\n· Protected dissent channels — mechanisms that allow minority views to reach decision-makers without being filtered or penalized\n· Pre-mortem protocols — structured processes that ask "what would have to be true for this to fail?" before commitment, not after\n· Reversibility budgeting — explicit tracking of which decisions are being made irreversible, and what review triggers apply\n· External monitoring — stakeholders outside the decision-making system with the authority and capacity to surface error\n· Corrigibility testing — periodic stress-tests of the correction mechanisms themselves\n\nThese are the components that GENSIYO's governance safeguards framework makes explicit.`,
      },
    ],
    related: [
      { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', desc: 'What corrigibility acts to preserve' },
      { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', desc: 'The constraint that makes corrigibility urgent' },
    ],
    governance: { label: 'Governance Safeguards', href: '/method/governance', desc: 'How corrigibility becomes a structural requirement' },
    exit: { label: 'T-08 · Exit Rights', href: '/thinking/exit-rights', desc: 'Why corrigibility is the standard when exit is impossible' },
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Kernkonzept',
    symbol: '↺',
    title: 'Korrigierbarkeit',
    subtitle: 'Die strukturelle Kapazität, den Kurs zu korrigieren, bevor das System die Steuerbarkeit verliert',
    intro: 'Korrigierbarkeit ist der dritte Pfeiler des Gen-Invest-Frameworks. Wo Ω den Raum verfügbarer Zukünfte misst und μ die Rate, mit der sich dieser Raum schließt, misst Korrigierbarkeit, ob das Entscheidungssystem selbst Fehler erkennen und die Richtung ändern kann.',
    sections: [
      {
        heading: 'Was Korrigierbarkeit ist — und was nicht',
        body: `Korrigierbarkeit ist nicht dasselbe wie Flexibilität oder Aufgeschlossenheit. Das sind kognitive Dispositionen. Korrigierbarkeit ist eine strukturelle Eigenschaft eines Entscheidungssystems.\n\nEin korrigierbares System hat die Mechanismen, um widerlegende Signale zu empfangen, diese Signale auf die Entscheidungsebene zu bringen und darauf zu handeln, bevor die Korrekturkosten die Fehlerkosten übersteigen.`,
      },
      {
        heading: 'Korrigierbarkeit auf individueller Ebene',
        body: `Persönliche Korrigierbarkeit ist die Kapazität zu aktualisieren — zu erkennen, dass ein eingeschlagener Pfad Beweise gegen seine eigene Gültigkeit produziert, und darauf zu handeln, bevor die Ausstiegskosten unerschwinglich werden.\n\nGen-Invest behandelt persönliche Korrigierbarkeit als Ingenieursproblem: Welche Strukturen und Informationsumgebungen machen es wahrscheinlicher, dass Sie widerlegende Signale empfangen und darauf handeln?`,
      },
      {
        heading: 'Korrigierbarkeit auf institutioneller Ebene',
        body: `Die Feinde institutioneller Korrigierbarkeit sind gut dokumentiert:\n— Hierarchien, die Überbringer schlechter Nachrichten bestrafen\n— Anreizstrukturen, die Engagement über Genauigkeit belohnen\n— Entscheidungsprozesse, die Dissens filtern, bevor er die Autorität erreicht\n\nKeines dieser Merkmale erfordert böswillige Akteure. Sie sind die standardmäßigen emergenten Eigenschaften von Institutionen, die nicht gezielt gegen sie konstruiert wurden.`,
      },
      {
        heading: 'Der Governance-Standard für Korrigierbarkeit',
        body: `Auf der Macro-Ebene wird Korrigierbarkeit zu einer Governance-Anforderung. Wenn Ausstieg nicht verfügbar ist, ist Korrigierbarkeit der einzige Schutz gegen systemische Fehler.\n\nEin Macro-System, das sowohl Austrittsrechte als auch Korrigierbarkeit eliminiert hat, hat alle Mechanismen entfernt, durch die betroffene Parteien schlechte Ergebnisse beeinflussen oder ihnen entkommen können.`,
      },
      {
        heading: 'Korrigierbarkeit aufbauen',
        body: `Korrigierbarkeit ist keine natürliche Eigenschaft komplexer Systeme. Sie muss konstruiert werden:\n\n· Geschützte Dissens-Kanäle\n· Pre-Mortem-Protokolle\n· Reversibilitäts-Budgetierung\n· Externe Überwachung\n· Korrigierbarkeits-Tests`,
      },
    ],
    related: [
      { symbol: 'Ω', label: 'Zukunftsfreiheit', href: '/gen-invest/omega', desc: 'Was Korrigierbarkeit zu bewahren sucht' },
      { symbol: 'μ', label: 'Zeitviskosität', href: '/gen-invest/mu', desc: 'Die Einschränkung, die Korrigierbarkeit dringend macht' },
    ],
    governance: { label: 'Governance Safeguards', href: '/method/governance', desc: 'Wie Korrigierbarkeit zur strukturellen Anforderung wird' },
    exit: { label: 'T-08 · Austrittsrechte', href: '/thinking/exit-rights', desc: 'Warum Korrigierbarkeit der Standard ist, wenn Ausstieg unmöglich ist' },
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · 核心概念',
    symbol: '↺',
    title: '可纠正性',
    subtitle: '在系统失去可操控性之前修正方向的结构性能力',
    intro: '可纠正性是 Gen-Invest 框架的第三支柱。Ω 衡量可用未来的空间，μ 衡量该空间关闭的速度，可纠正性衡量决策系统本身是否能在为时太晚之前识别错误并改变方向。没有可纠正性的系统无法从自身的错误中学习。',
    sections: [
      {
        heading: '可纠正性是什么——以及不是什么',
        body: `可纠正性不等于灵活性、适应性或开放性。这些是认知倾向。可纠正性是决策系统的结构性属性。\n\n可纠正系统具有以下机制：\n— 接收反确认信号而不将其过滤掉\n— 将这些信号传递到决策层面\n— 在纠正成本超过错误成本之前对这些信号采取行动\n— 重复这样做，而纠正机制本身不会变得腐败\n\n不可纠正的系统无法做到这些——不是因为恶意，而是因为结构性障碍：激励不一致、信息过滤、惩罚承认错误的权力结构，或仅仅是任何反馈回路的缺失。`,
      },
      {
        heading: '个体层面的可纠正性',
        body: `个人可纠正性是更新的能力——认识到你已承诺的路径正在产生反对其自身有效性的证据，并在退出成本变得过高之前对这种认识采取行动。\n\n这比听起来更难。产生承诺的相同认知机制也产生对更新的抵制。沉没成本、与选择的身份融合、对既定立场的社会问责——所有这些都提高了纠正的心理成本。\n\nGen-Invest 将个人可纠正性视为工程问题：哪些结构、实践和信息环境使你更有可能在 μ 关闭窗口之前接收并对反确认信号采取行动？`,
      },
      {
        heading: '机构层面的可纠正性',
        body: `机构可纠正性的敌人有充分记录：\n— 惩罚坏消息传达者的层级结构\n— 奖励承诺超过准确性的激励结构\n— 在异见到达权威之前将其过滤的决策过程\n— 使替代框架不合法的成功叙事\n— 消除了能够发现错误的制衡的权力集中\n\n这些都不需要恶意行为者。它们是没有专门针对它们进行工程设计的机构的默认涌现属性。`,
      },
      {
        heading: '可纠正性的治理标准',
        body: `在宏观层面，可纠正性成为治理要求。影响无法退出的人的系统必须保持检测和纠正系统性错误的结构性能力。\n\n这是可纠正性与退出权之间最深层的联系。当退出不可用时，可纠正性是防止系统性错误的唯一保护。既消除了退出权又消除了可纠正性的宏观层面系统，已经移除了受影响方可以影响或逃脱不良结果的所有机制。\n\n这是 Gen-Invest 识别为最高风险配置的条件——也是定义最严格治理标准的条件。`,
      },
      {
        heading: '构建可纠正性',
        body: `可纠正性不是复杂系统的自然属性。它必须被工程化。构建模块是：\n\n· 受保护的异见渠道——允许少数意见在不被过滤或惩罚的情况下到达决策者的机制\n· 事前分析协议——在承诺之前而非之后问"什么必须是真的才会失败？"的结构化过程\n· 可逆性预算——明确追踪哪些决策正在变得不可逆，以及适用什么审查触发条件\n· 外部监控——决策系统外部的利益相关者，具有发现错误的权力和能力\n· 可纠正性测试——对纠正机制本身的定期压力测试`,
      },
    ],
    related: [
      { symbol: 'Ω', label: '未来自由度', href: '/gen-invest/omega', desc: '可纠正性寻求保护的内容' },
      { symbol: 'μ', label: '时间粘度', href: '/gen-invest/mu', desc: '使可纠正性紧迫的约束' },
    ],
    governance: { label: '治理保障', href: '/method/governance', desc: '可纠正性如何成为结构性要求' },
    exit: { label: 'T-08 · 退出权', href: '/thinking/exit-rights', desc: '为什么可纠正性是退出不可能时的标准' },
    back: '← Gen-Invest',
  },
}

export default function CorrigibilityPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '64px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/gen-invest" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
            textDecoration: 'none', display: 'inline-block', marginBottom: '28px', letterSpacing: '0.04em',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
          >{t.back}</Link>

          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: ACCENT, marginBottom: '16px',
          }}>{t.tag}</div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '28px', marginBottom: '20px' }}>
            <div style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '80px', fontWeight: 300,
              color: ACCENT, lineHeight: 1, flexShrink: 0, marginTop: '-8px',
            }}>{t.symbol}</div>
            <div>
              <h1 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(32px, 5vw, 64px)',
                fontWeight: 300, color: 'var(--gs-warm-white)', lineHeight: 1.1, marginBottom: '12px',
              }}>{t.title}</h1>
              <p style={{
                fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(15px, 2vw, 20px)',
                fontStyle: 'italic', color: 'var(--gs-fog)',
              }}>{t.subtitle}</p>
            </div>
          </div>

          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            color: 'rgba(196,213,222,0.75)', lineHeight: 1.85, maxWidth: '640px', marginTop: '24px',
          }}>{t.intro}</p>
        </div>
      </div>

      <div style={{ height: '4px', background: `linear-gradient(90deg, ${ACCENT}, transparent)`, maxWidth: '1100px', margin: '0 auto' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '64px', alignItems: 'start' }}>

          <div>
            {t.sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: '52px' }}>
                <h2 style={{
                  fontFamily: 'var(--gs-font-display)', fontSize: '24px', fontWeight: 400,
                  color: 'var(--gs-navy-deep)', marginBottom: '16px',
                  borderLeft: `3px solid ${ACCENT}`, paddingLeft: '16px',
                }}>{sec.heading}</h2>
                {sec.body.split('\n\n').map((para, j) => (
                  <p key={j} style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
                    lineHeight: 1.9, color: 'var(--gs-ink)', marginBottom: '16px', letterSpacing: '0.01em',
                  }}>{para}</p>
                ))}
              </div>
            ))}
          </div>

          <div style={{ position: 'sticky' as const, top: '100px' }}>
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase' as const,
                color: 'var(--gs-fog)', marginBottom: '12px',
              }}>Related Concepts</div>
              {t.related.map(c => (
                <Link key={c.href} href={c.href} style={{
                  display: 'block', textDecoration: 'none',
                  padding: '14px 16px', marginBottom: '2px',
                  background: 'var(--gs-warm-white)',
                  borderLeft: `3px solid ${ACCENT}`,
                  transition: 'background 0.15s',
                }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#F5EBEB')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)')}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: 'var(--gs-font-display)', fontSize: '22px', color: ACCENT, flexShrink: 0 }}>{c.symbol}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: 'var(--gs-navy-deep)', marginBottom: '2px' }}>{c.label}</div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: 'var(--gs-fog)', lineHeight: 1.4 }}>{c.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <Link href={t.governance.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '18px', background: 'var(--gs-navy-deep)', marginBottom: '8px',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: ACCENT, marginBottom: '4px', letterSpacing: '0.06em' }}>{t.governance.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: 'var(--gs-fog)' }}>{t.governance.desc}</div>
            </Link>

            <Link href={t.exit.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '16px', background: 'transparent',
              border: '1px solid var(--gs-rule)',
              transition: 'border-color 0.15s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = ACCENT)}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: 'var(--gs-navy-deep)', marginBottom: '3px' }}>{t.exit.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: 'var(--gs-fog)' }}>{t.exit.desc}</div>
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: 'var(--gs-rule)', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', active: false },
            { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', active: false },
            { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', active: true },
          ].map(c => (
            <Link key={c.href} href={c.href} style={{
              flex: 1, display: 'block', padding: '16px 20px', textDecoration: 'none',
              background: c.active ? ACCENT : 'var(--gs-warm-white)',
              borderBottom: `3px solid ${c.active ? ACCENT : 'var(--gs-rule)'}`,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => { if (!c.active) (e.currentTarget as HTMLElement).style.background = '#F0EDE8' }}
              onMouseLeave={e => { if (!c.active) (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)' }}
            >
              <div style={{ display: 'flex', gap: '10px', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--gs-font-display)', fontSize: '20px', color: c.active ? '#fff' : ACCENT }}>{c.symbol}</span>
                <span style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: c.active ? 600 : 300, color: c.active ? '#fff' : 'var(--gs-slate)' }}>{c.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

