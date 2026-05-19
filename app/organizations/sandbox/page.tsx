'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Organizations · Program',
    title: 'Org Sandbox',
    subtitle: 'Decision pressure testing for teams and leadership',
    intro: 'Org Sandbox is a structured simulation environment where teams test their decision-making infrastructure before real stakes apply. Unlike the Workshop — which builds a strategic proposal — the Sandbox exposes how a team actually makes decisions under pressure, uncertainty, and incomplete information.',
    differenceTitle: 'Workshop vs. Sandbox',
    differenceRows: [
      { dim: 'Purpose', workshop: 'Build a strategic proposal', sandbox: 'Test how your team decides' },
      { dim: 'Output', workshop: 'Strategy Concept document', sandbox: 'Decision system diagnosis' },
      { dim: 'Mode', workshop: 'Structured construction', sandbox: 'Simulated pressure' },
      { dim: 'Facilitation', workshop: 'AI-guided stages', sandbox: 'Scenario-driven stress test' },
      { dim: 'Value', workshop: 'Clarity on what to do', sandbox: 'Visibility into how you decide' },
    ],
    modesTitle: 'Simulation Modes',
    modes: [
      {
        id: 'crisis',
        icon: '⚡',
        label: 'Crisis Simulation',
        color: '#8B3A3A',
        status: 'active',
        duration: '60–90 min',
        size: '3–8 people',
        desc: 'A high-pressure scenario with incomplete information and a forced deadline. The team must make irreversible decisions under uncertainty. The simulation records what information was sought, what was ignored, how dissent was handled, and where the decision compressed.',
        trains: ['Decision speed vs. accuracy', 'Dissent handling', 'Information filtering', 'Authority under pressure'],
      },
      {
        id: 'strategic',
        icon: '◎',
        label: 'Strategic Ambiguity',
        color: '#1B3A5C',
        status: 'soon',
        duration: '90–120 min',
        size: '4–10 people',
        desc: 'A scenario with multiple valid framings and no clearly correct answer. Tests whether the team can hold ambiguity without premature closure, surface minority perspectives, and make a decision that is robust to being wrong.',
        trains: ['Frame diversity', 'Premature closure detection', 'Minority view integration', 'Reversibility assessment'],
      },
      {
        id: 'governance',
        icon: '⊕',
        label: 'Governance Stress Test',
        color: '#4A3260',
        status: 'soon',
        duration: '120 min',
        size: '5–12 people',
        desc: 'A scenario that specifically tests corrigibility — whether the team can receive, surface, and act on disconfirming signals when the institutional pressure is to continue. Maps the exact points where error-correction breaks down.',
        trains: ['Corrigibility', 'Institutional pressure resistance', 'Error correction timing', 'Exit right mapping'],
      },
    ],
    whatYouGetTitle: 'What the Org Sandbox produces',
    whatYouGet: [
      {
        icon: '◈',
        label: 'Decision System Map',
        desc: 'A diagram of how your team actually made decisions during the simulation — who held authority, what information reached decision-makers, where dissent was filtered.',
      },
      {
        icon: '○',
        label: 'Compression Points',
        desc: 'The specific moments where your decision process collapsed under pressure — where speed displaced accuracy, where hierarchy overrode information, where exit options were not considered.',
      },
      {
        icon: '◉',
        label: 'OCE™ Profile',
        desc: 'A post-simulation assessment of your organization\'s cognitive environment across all three OCE™ dimensions: Core Stability Index, Insight Index, and Decision Freedom Level.',
      },
      {
        icon: '⊙',
        label: 'Corrigibility Assessment',
        desc: 'An explicit map of where your decision system loses corrigibility — where error-correction mechanisms break down — and specific interventions for each identified weakness.',
      },
    ],
    whoTitle: 'Who this is for',
    who: [
      { role: 'Leadership teams', desc: 'Before a major strategic decision, test whether the decision-making system is structurally ready.' },
      { role: 'Board and governance bodies', desc: 'Assess whether governance mechanisms can surface and act on signals that challenge the current direction.' },
      { role: 'Crisis response teams', desc: 'Build decision infrastructure before the crisis — not during it.' },
      { role: 'Merger and integration teams', desc: 'Surface decision culture incompatibilities before they produce irreversible harm.' },
    ],
    ctaTitle: 'Run an Org Sandbox',
    ctaDesc: 'Org Sandbox sessions are facilitated. Contact us to discuss your team\'s context and identify the right simulation mode.',
    ctaButton: 'Contact us →',
    workshopLink: 'Not ready for a simulation? Start with the Workshop →',
    quickScanLink: 'Run a Quick Scan first →',
    back: '← Organizations',
  },
  de: {
    tag: 'Organizations · Programm',
    title: 'Org Sandbox',
    subtitle: 'Entscheidungsdrucktests für Teams und Führungskräfte',
    intro: 'Org Sandbox ist eine strukturierte Simulationsumgebung, in der Teams ihre Entscheidungsinfrastruktur testen, bevor echte Einsätze gelten. Im Gegensatz zum Workshop — der einen strategischen Vorschlag erstellt — zeigt die Sandbox, wie ein Team tatsächlich unter Druck, Unsicherheit und unvollständigen Informationen entscheidet.',
    differenceTitle: 'Workshop vs. Sandbox',
    differenceRows: [
      { dim: 'Zweck', workshop: 'Strategischen Vorschlag erstellen', sandbox: 'Testen, wie Ihr Team entscheidet' },
      { dim: 'Ergebnis', workshop: 'Strategy Concept Dokument', sandbox: 'Entscheidungssystemdiagnose' },
      { dim: 'Modus', workshop: 'Strukturierte Konstruktion', sandbox: 'Simulierter Druck' },
      { dim: 'Facilitation', workshop: 'KI-geführte Phasen', sandbox: 'Szenario-gesteuerter Stresstest' },
      { dim: 'Wert', workshop: 'Klarheit über das Was', sandbox: 'Sichtbarkeit des Wie' },
    ],
    modesTitle: 'Simulationsmodi',
    modes: [
      {
        id: 'crisis',
        icon: '⚡',
        label: 'Krisen-Simulation',
        color: '#8B3A3A',
        status: 'active',
        duration: '60–90 Min.',
        size: '3–8 Personen',
        desc: 'Ein Hochdruckszenario mit unvollständigen Informationen und erzwungener Deadline. Das Team muss irreversible Entscheidungen unter Unsicherheit treffen.',
        trains: ['Entscheidungsgeschwindigkeit vs. Genauigkeit', 'Umgang mit Dissens', 'Informationsfilterung', 'Autorität unter Druck'],
      },
      {
        id: 'strategic',
        icon: '◎',
        label: 'Strategische Ambiguität',
        color: '#1B3A5C',
        status: 'soon',
        duration: '90–120 Min.',
        size: '4–10 Personen',
        desc: 'Ein Szenario mit mehreren gültigen Rahmungen und keiner eindeutig richtigen Antwort. Testet, ob das Team Ambiguität halten kann.',
        trains: ['Frame-Diversität', 'Erkennung voreiliger Schließung', 'Integration von Minderheitsperspektiven', 'Reversibilitätsbewertung'],
      },
      {
        id: 'governance',
        icon: '⊕',
        label: 'Governance Stresstest',
        color: '#4A3260',
        status: 'soon',
        duration: '120 Min.',
        size: '5–12 Personen',
        desc: 'Ein Szenario, das speziell Korrigierbarkeit testet — ob das Team widerlegende Signale empfangen und darauf handeln kann.',
        trains: ['Korrigierbarkeit', 'Widerstand gegen institutionellen Druck', 'Fehlerkorrektur-Timing', 'Austrittsrecht-Kartierung'],
      },
    ],
    whatYouGetTitle: 'Was Org Sandbox produziert',
    whatYouGet: [
      { icon: '◈', label: 'Entscheidungssystemkarte', desc: 'Ein Diagramm, wie Ihr Team tatsächlich Entscheidungen getroffen hat — wer Autorität hatte, welche Informationen Entscheidungsträger erreichten.' },
      { icon: '○', label: 'Kompressionspunkte', desc: 'Die spezifischen Momente, in denen Ihr Entscheidungsprozess unter Druck zusammenbrach.' },
      { icon: '◉', label: 'OCE™-Profil', desc: 'Eine Post-Simulations-Bewertung der kognitiven Umgebung Ihrer Organisation über alle drei OCE™-Dimensionen.' },
      { icon: '⊙', label: 'Korrigierbarkeitsbewertung', desc: 'Eine explizite Karte, wo Ihr Entscheidungssystem die Korrigierbarkeit verliert.' },
    ],
    whoTitle: 'Für wen ist das',
    who: [
      { role: 'Führungsteams', desc: 'Testen Sie vor einer wichtigen strategischen Entscheidung, ob das Entscheidungssystem strukturell bereit ist.' },
      { role: 'Vorstands- und Governance-Gremien', desc: 'Bewerten Sie, ob Governance-Mechanismen Signale aufdecken und darauf reagieren können.' },
      { role: 'Krisenreaktionsteams', desc: 'Entscheidungsinfrastruktur aufbauen, bevor die Krise eintritt — nicht während ihr.' },
      { role: 'Fusions- und Integrationsteams', desc: 'Kulturelle Unvereinbarkeiten aufdecken, bevor sie irreversiblen Schaden verursachen.' },
    ],
    ctaTitle: 'Org Sandbox durchführen',
    ctaDesc: 'Org Sandbox-Sitzungen werden facilitiert. Kontaktieren Sie uns, um den Kontext Ihres Teams zu besprechen.',
    ctaButton: 'Kontakt aufnehmen →',
    workshopLink: 'Noch nicht bereit für eine Simulation? Mit dem Workshop beginnen →',
    quickScanLink: 'Zuerst Quick Scan durchführen →',
    back: '← Organizations',
  },
  zh: {
    tag: 'Organizations · 项目',
    title: 'Org Sandbox',
    subtitle: '面向团队和领导层的决策压力测试',
    intro: 'Org Sandbox 是一个结构化模拟环境，团队在真实风险适用之前测试其决策基础设施。与 Workshop（建立战略提案）不同，Sandbox 揭示团队在压力、不确定性和不完整信息下实际如何做决策。',
    differenceTitle: 'Workshop 与 Sandbox 的对比',
    differenceRows: [
      { dim: '目的', workshop: '构建战略提案', sandbox: '测试团队如何决策' },
      { dim: '输出', workshop: '战略概念文档', sandbox: '决策系统诊断' },
      { dim: '模式', workshop: '结构化构建', sandbox: '模拟压力' },
      { dim: '引导', workshop: 'AI 引导阶段', sandbox: '场景驱动压力测试' },
      { dim: '价值', workshop: '明确该做什么', sandbox: '看清如何做决定' },
    ],
    modesTitle: '模拟模式',
    modes: [
      {
        id: 'crisis',
        icon: '⚡',
        label: '危机模拟',
        color: '#8B3A3A',
        status: 'active',
        duration: '60–90 分钟',
        size: '3–8 人',
        desc: '信息不完整、有强制截止时间的高压场景。团队必须在不确定性下做出不可逆决策。模拟记录寻求了哪些信息、忽略了哪些、如何处理异见，以及决策在哪里收缩。',
        trains: ['决策速度与准确性', '异见处理', '信息过滤', '压力下的权威'],
      },
      {
        id: 'strategic',
        icon: '◎',
        label: '战略模糊性',
        color: '#1B3A5C',
        status: 'soon',
        duration: '90–120 分钟',
        size: '4–10 人',
        desc: '具有多种有效框架且没有明确正确答案的场景。测试团队是否能在不过早关闭的情况下保持模糊性，呈现少数观点，并做出对错误具有稳健性的决策。',
        trains: ['框架多样性', '过早关闭检测', '少数意见整合', '可逆性评估'],
      },
      {
        id: 'governance',
        icon: '⊕',
        label: '治理压力测试',
        color: '#4A3260',
        status: 'soon',
        duration: '120 分钟',
        size: '5–12 人',
        desc: '专门测试可纠正性的场景——当机构压力是继续时，团队是否能接收、呈现并对反确认信号采取行动。绘制错误纠正失效的确切点。',
        trains: ['可纠正性', '抵抗机构压力', '错误纠正时机', '退出权绘图'],
      },
    ],
    whatYouGetTitle: 'Org Sandbox 产出什么',
    whatYouGet: [
      { icon: '◈', label: '决策系统图', desc: '模拟过程中团队实际如何做决策的图表——谁持有权威，哪些信息到达决策者，异见在哪里被过滤。' },
      { icon: '○', label: '压缩点', desc: '决策流程在压力下崩溃的特定时刻——速度取代准确性的地方，层级压制信息的地方，退出选项未被考虑的地方。' },
      { icon: '◉', label: 'OCE™ 画像', desc: '模拟后对组织认知环境三个 OCE™ 维度的评估：核心稳定性指数、洞察指数和决策自由度。' },
      { icon: '⊙', label: '可纠正性评估', desc: '决策系统失去可纠正性的位置的明确图谱——错误纠正机制失效的地方——以及针对每个已识别弱点的具体干预措施。' },
    ],
    whoTitle: '适合谁',
    who: [
      { role: '领导团队', desc: '在重大战略决策之前，测试决策系统是否在结构上准备好了。' },
      { role: '董事会和治理机构', desc: '评估治理机制是否能够呈现并对挑战当前方向的信号采取行动。' },
      { role: '危机响应团队', desc: '在危机之前建立决策基础设施——而不是在危机期间。' },
      { role: '并购和整合团队', desc: '在造成不可逆伤害之前呈现决策文化不兼容性。' },
    ],
    ctaTitle: '运行 Org Sandbox',
    ctaDesc: 'Org Sandbox 会议需要引导。联系我们讨论您团队的背景并确定合适的模拟模式。',
    ctaButton: '联系我们 →',
    workshopLink: '还没准备好模拟？从 Workshop 开始 →',
    quickScanLink: '先进行快速扫描 →',
    back: '← Organizations',
  },
}

export default function OrgSandboxPage() {
  const { lang } = useLang()
  const t = content[lang]
  const [activeMode, setActiveMode] = useState('crisis')

  const currentMode = t.modes.find(m => m.id === activeMode) || t.modes[0]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '64px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/organizations" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
            textDecoration: 'none', display: 'inline-block', marginBottom: '28px', letterSpacing: '0.04em',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
          >{t.back}</Link>

          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: '#8B3A3A', marginBottom: '16px',
          }}>{t.tag}</div>

          <h1 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(36px, 5vw, 72px)',
            fontWeight: 300, color: 'var(--gs-warm-white)', marginBottom: '16px', lineHeight: 1.1,
          }}>{t.title}</h1>

          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(16px, 2vw, 22px)',
            fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '24px', maxWidth: '640px',
          }}>{t.subtitle}</p>

          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            color: 'rgba(196,213,222,0.75)', lineHeight: 1.85, maxWidth: '620px',
          }}>{t.intro}</p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, #8B3A3A, #1B3A5C, #4A3260, transparent)', maxWidth: '1200px', margin: '0 auto' }} />

      {/* ── Workshop vs Sandbox ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '24px',
        }}>{t.differenceTitle}</div>

        <div style={{ overflowX: 'auto' as const }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' as const }}>
            <thead>
              <tr>
                <th style={{ width: '20%', padding: '12px 16px', textAlign: 'left' as const, fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.12em', color: 'var(--gs-fog)', borderBottom: '2px solid var(--gs-rule)' }}></th>
                <th style={{ width: '40%', padding: '12px 16px', textAlign: 'left' as const, fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, color: '#1B3A5C', borderBottom: '2px solid #1B3A5C' }}>Workshop</th>
                <th style={{ width: '40%', padding: '12px 16px', textAlign: 'left' as const, fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, color: '#8B3A3A', borderBottom: '2px solid #8B3A3A' }}>Sandbox</th>
              </tr>
            </thead>
            <tbody>
              {t.differenceRows.map((row, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? 'var(--gs-warm-white)' : 'transparent' }}>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600, color: 'var(--gs-fog)', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>{row.dim}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, color: 'var(--gs-ink)', lineHeight: 1.5 }}>{row.workshop}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300, color: 'var(--gs-ink)', lineHeight: 1.5 }}>{row.sandbox}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Simulation Modes ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '24px',
        }}>{t.modesTitle}</div>

        {/* Mode tabs */}
        <div style={{ display: 'flex', gap: '2px', marginBottom: '0' }}>
          {t.modes.map(m => (
            <button key={m.id} onClick={() => m.status === 'active' && setActiveMode(m.id)} style={{
              flex: 1, padding: '16px 20px', textAlign: 'left' as const,
              background: activeMode === m.id ? m.color : 'var(--gs-warm-white)',
              border: 'none',
              borderBottom: `3px solid ${activeMode === m.id ? m.color : 'var(--gs-rule)'}`,
              cursor: m.status === 'active' ? 'pointer' : 'default',
              opacity: m.status === 'soon' ? 0.55 : 1,
              transition: 'all 0.15s',
            }}
              onMouseEnter={e => { if (m.status === 'active' && activeMode !== m.id) (e.currentTarget as HTMLElement).style.background = '#F5F3F0' }}
              onMouseLeave={e => { if (m.status === 'active' && activeMode !== m.id) (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <span style={{ fontSize: '16px' }}>{m.icon}</span>
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
                  color: activeMode === m.id ? '#fff' : 'var(--gs-navy-deep)',
                }}>{m.label}</span>
                {m.status === 'soon' && (
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '9px',
                    color: 'var(--gs-fog)', border: '1px solid var(--gs-mist)',
                    borderRadius: '3px', padding: '1px 6px', letterSpacing: '0.08em',
                  }}>soon</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Mode detail */}
        <div style={{
          background: 'var(--gs-warm-white)',
          borderLeft: `4px solid ${currentMode.color}`,
          padding: '32px',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: '40px' }}>
            <div>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
                lineHeight: 1.85, color: 'var(--gs-ink)', marginBottom: '24px',
              }}>{currentMode.desc}</p>

              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.14em', textTransform: 'uppercase' as const,
                color: 'var(--gs-fog)', marginBottom: '10px',
              }}>What it tests</div>
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                {currentMode.trains.map((t_, i) => (
                  <span key={i} style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 500,
                    padding: '4px 12px', borderRadius: '4px',
                    color: currentMode.color,
                    background: `${currentMode.color}12`,
                    border: `1px solid ${currentMode.color}40`,
                    letterSpacing: '0.04em',
                  }}>{t_}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '12px' }}>
              {[
                { label: 'Duration', value: currentMode.duration },
                { label: 'Team size', value: currentMode.size },
                { label: 'Format', value: 'Facilitated' },
                { label: 'Mode', value: currentMode.status === 'active' ? 'Available' : 'Coming soon' },
              ].map((item, i) => (
                <div key={i} style={{ padding: '12px 16px', background: 'var(--gs-paper)', borderLeft: `2px solid ${currentMode.color}` }}>
                  <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: 'var(--gs-fog)', marginBottom: '3px' }}>{item.label}</div>
                  <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 400, color: 'var(--gs-navy-deep)' }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── What you get ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '24px',
        }}>{t.whatYouGetTitle}</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
          {t.whatYouGet.map((item, i) => {
            const colors = ['#8B3A3A', '#1B3A5C', '#4A3260', '#2D6A4F']
            return (
              <div key={i} style={{
                padding: '28px', background: 'var(--gs-warm-white)',
                borderTop: `3px solid ${colors[i]}`,
              }}>
                <div style={{ fontSize: '24px', color: colors[i], marginBottom: '12px', lineHeight: 1 }}>{item.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--gs-font-display)', fontSize: '18px', fontWeight: 400,
                  color: 'var(--gs-navy-deep)', marginBottom: '10px',
                }}>{item.label}</h3>
                <p style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                  lineHeight: 1.75, color: 'var(--gs-slate)',
                }}>{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Who ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '24px',
        }}>{t.whoTitle}</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
          {t.who.map((w, i) => (
            <div key={i} style={{
              padding: '22px 24px', background: 'var(--gs-warm-white)',
              borderLeft: '3px solid #8B3A3A',
            }}>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
                color: 'var(--gs-navy-deep)', marginBottom: '6px',
              }}>{w.role}</div>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.65, color: 'var(--gs-slate)',
              }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          background: 'var(--gs-navy-deep)',
          padding: '48px',
          display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: '#8B3A3A', marginBottom: '12px',
            }}>{t.ctaTitle}</div>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
              color: 'var(--gs-fog)', lineHeight: 1.7, maxWidth: '480px',
            }}>{t.ctaDesc}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '12px', alignItems: 'flex-end' }}>
            <Link href="/contact" style={{
              display: 'inline-block', padding: '14px 32px',
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
              background: '#8B3A3A', color: '#fff',
              textDecoration: 'none', letterSpacing: '0.06em',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#A04444')}
              onMouseLeave={e => (e.currentTarget.style.background = '#8B3A3A')}
            >{t.ctaButton}</Link>

            <Link href="/organizations/workshop" style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
              color: 'var(--gs-fog)', textDecoration: 'none',
              letterSpacing: '0.02em', whiteSpace: 'nowrap' as const,
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
            >{t.workshopLink}</Link>

            <Link href="/organizations/quick-scan" style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
              color: 'var(--gs-fog)', textDecoration: 'none',
              letterSpacing: '0.02em', whiteSpace: 'nowrap' as const,
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
            >{t.quickScanLink}</Link>
          </div>
        </div>
      </div>
    </div>
  )
}


