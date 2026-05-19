'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#1B3A5C'

const content = {
  en: {
    tag: 'Gen-Invest · Meso',
    label: 'Meso · Institutional',
    title: 'Institutional Decision Architecture',
    subtitle: 'Where individual choices become collective structures — and accountability disappears',
    intro: 'At the meso level, Gen-Invest addresses decisions made within and by institutions — organizations, teams, governance bodies. These decisions share a structural property that makes them categorically different from personal decisions: they affect people who had no voice in making them.',
    sections: [
      {
        heading: 'The accountability gap',
        body: `Personal decisions and institutional decisions have different accountability structures. When you make a personal decision, you bear its consequences directly. When an institution makes a decision, consequences distribute across people with unequal exposure — some bear risk without having held authority.\n\nThis asymmetry is not incidental. It is structural. It is why institutional decision-making requires a different framework than personal decision-making.`,
      },
      {
        heading: 'Institutional irreversibility has a different shape',
        body: `At the micro level, irreversibility is about option foreclosure — paths that close. At the meso level, irreversibility has two additional forms.\n\nFirst, structural lock-in: organizations create processes, cultures, and dependencies that resist change not because anyone chose to preserve them, but because no one has the authority or incentive to dismantle them.\n\nSecond, consequence distribution: an irreversible institutional decision continues affecting people long after the decision-makers have left. The people who bear the consequences are often not the people who made the choice.`,
      },
      {
        heading: 'What the IRM measures at the meso level',
        body: `The Irreversibility Risk Map at the institutional level shifts its questions:\n\n· Ω (future freedom): for whom? The institution's options, or the options of the people the institution affects?\n· μ (time viscosity): how quickly does the organizational structure harden? Where are the path dependencies forming?\n· Corrigibility: does the institution have the internal mechanisms to recognize and correct error before it becomes catastrophic?\n· Exit rights: who can leave this institutional arrangement, at what cost, and what happens to those who cannot?\n\nThe last question is the governance standard question. Institutions that eliminate exit rights without proportional safeguards have crossed a critical threshold.`,
      },
      {
        heading: 'The OCE™ at the meso level',
        body: `The Organizational Cognitive Environment assessment measures whether an institution's decision-making system is structurally healthy — not whether individual decisions are correct.\n\nA cognitively healthy institution can process contradictory information, surface minority views, correct error before it compounds, and maintain decision freedom under pressure. These are engineering properties. They can be measured and they can be built.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', desc: 'For the institution — and for those it affects' },
      { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', desc: 'Organizational path dependency formation' },
      { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', desc: 'Internal error-correction capacity' },
    ],
    oce: { label: 'OCE™ Quick Scan', href: '/organizations/quick-scan', desc: 'Assess your organization\'s decision system health' },
    nextLayer: { label: 'Macro — Systemic decisions →', href: '/gen-invest/macro' },
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Meso',
    label: 'Meso · Institutionell',
    title: 'Institutionelle Entscheidungsarchitektur',
    subtitle: 'Wo individuelle Entscheidungen kollektive Strukturen werden — und Verantwortlichkeit verschwindet',
    intro: 'Auf der Meso-Ebene behandelt Gen-Invest Entscheidungen, die innerhalb von und durch Institutionen getroffen werden. Diese Entscheidungen teilen eine strukturelle Eigenschaft: Sie betreffen Menschen, die keine Stimme bei ihrer Entstehung hatten.',
    sections: [
      {
        heading: 'Die Rechenschaftslücke',
        body: `Persönliche und institutionelle Entscheidungen haben unterschiedliche Rechenschaftsstrukturen. Wenn Sie eine persönliche Entscheidung treffen, tragen Sie deren Konsequenzen direkt. Wenn eine Institution eine Entscheidung trifft, verteilen sich die Konsequenzen auf Menschen mit ungleicher Exposition.\n\nDiese Asymmetrie ist nicht zufällig. Sie ist strukturell. Deshalb erfordert institutionelle Entscheidungsfindung ein anderes Framework als persönliche Entscheidungsfindung.`,
      },
      {
        heading: 'Institutionelle Irreversibilität hat eine andere Form',
        body: `Auf der Micro-Ebene geht es bei Irreversibilität um Optionsschließung. Auf der Meso-Ebene gibt es zwei zusätzliche Formen.\n\nErstens struktureller Lock-in: Organisationen schaffen Prozesse, Kulturen und Abhängigkeiten, die Veränderungen widerstehen — nicht weil jemand sie bewahren wollte, sondern weil niemand die Autorität hat, sie abzubauen.\n\nZweitens Konsequenzverteilung: Eine irreversible institutionelle Entscheidung betrifft Menschen noch lange, nachdem die Entscheidungsträger gegangen sind.`,
      },
      {
        heading: 'Was die IRM auf Meso-Ebene misst',
        body: `Die IRM auf institutioneller Ebene verschiebt ihre Fragen:\n\n· Ω (Zukunftsfreiheit): Für wen? Die Optionen der Institution oder die der betroffenen Menschen?\n· μ (Zeitviskosität): Wie schnell verhärtet sich die Organisationsstruktur?\n· Korrigierbarkeit: Hat die Institution interne Mechanismen, um Fehler zu erkennen und zu korrigieren?\n· Austrittsrechte: Wer kann diese institutionelle Anordnung verlassen, zu welchem Preis?`,
      },
      {
        heading: 'Das OCE™ auf Meso-Ebene',
        body: `Das OCE™-Assessment misst, ob das Entscheidungssystem einer Institution strukturell gesund ist.\n\nEine kognitiv gesunde Institution kann widersprüchliche Informationen verarbeiten, Minderheitsmeinungen aufdecken, Fehler korrigieren, bevor sie sich zusammensetzen, und die Entscheidungsfreiheit unter Druck aufrechterhalten.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Zukunftsfreiheit', href: '/gen-invest/omega', desc: 'Für die Institution — und für die Betroffenen' },
      { symbol: 'μ', label: 'Zeitviskosität', href: '/gen-invest/mu', desc: 'Organisatorische Pfadabhängigkeitsbildung' },
      { symbol: '↺', label: 'Korrigierbarkeit', href: '/gen-invest/corrigibility', desc: 'Interne Fehlerkorrekturkapazität' },
    ],
    oce: { label: 'OCE™ Quick Scan', href: '/organizations/quick-scan', desc: 'Bewerten Sie die Entscheidungssystemgesundheit Ihrer Organisation' },
    nextLayer: { label: 'Macro — Systemische Entscheidungen →', href: '/gen-invest/macro' },
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · Meso',
    label: 'Meso · 机构',
    title: '机构决策架构',
    subtitle: '个体选择成为集体结构的地方——以及问责制消失的地方',
    intro: '在中观层面，Gen-Invest 处理在机构内部和由机构做出的决策——组织、团队、治理机构。这些决策共享一个结构性属性：它们影响在做决策时没有发言权的人。',
    sections: [
      {
        heading: '问责缺口',
        body: `个人决策和机构决策有不同的问责结构。当你做出个人决策时，你直接承担其后果。当机构做出决策时，后果分配给具有不平等暴露度的人——有些人承担风险但没有持有权威。\n\n这种不对称不是偶然的。它是结构性的。这就是为什么机构决策制定需要与个人决策制定不同的框架。`,
      },
      {
        heading: '机构不可逆性有不同的形态',
        body: `在微观层面，不可逆性关于选项关闭。在中观层面，不可逆性有两种额外形式。\n\n首先，结构性锁定：组织创造了抵制变革的流程、文化和依赖关系——不是因为有人选择保留它们，而是因为没有人有权力或动力去拆除它们。\n\n其次，后果分配：不可逆的机构决策在决策者离开后很久仍然影响着人们。承担后果的人往往不是做出选择的人。`,
      },
      {
        heading: 'IRM 在中观层面测量什么',
        body: `机构层面的不可逆性风险图转变了其问题：\n\n· Ω（未来自由度）：对谁而言？机构的选项，还是机构影响的人的选项？\n· μ（时间粘度）：组织结构硬化的速度有多快？路径依赖在哪里形成？\n· 可纠正性：机构是否有内部机制在错误变得灾难性之前识别和纠正它？\n· 退出权：谁可以离开这种机构安排，代价是什么？\n\n最后一个问题是治理标准问题。消除退出权而没有相应保障的机构已经跨越了关键门槛。`,
      },
      {
        heading: 'OCE™ 在中观层面',
        body: `OCE™ 评估衡量机构的决策系统是否结构上健康——而不是个别决策是否正确。\n\n认知健康的机构能够处理相互矛盾的信息，呈现少数意见，在错误累积之前纠正它，并在压力下保持决策自由。这些是工程属性。它们可以被测量，也可以被建立。`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: '未来自由度', href: '/gen-invest/omega', desc: '对机构——以及对受影响者而言' },
      { symbol: 'μ', label: '时间粘度', href: '/gen-invest/mu', desc: '组织路径依赖形成' },
      { symbol: '↺', label: '可纠正性', href: '/gen-invest/corrigibility', desc: '内部错误纠正能力' },
    ],
    oce: { label: 'OCE™ 快速扫描', href: '/organizations/quick-scan', desc: '评估您组织的决策系统健康状况' },
    nextLayer: { label: 'Macro — 系统性决策 →', href: '/gen-invest/macro' },
    back: '← Gen-Invest',
  },
}

export default function MesoPage() {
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

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '20px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%',
              border: `2px solid ${ACCENT}`, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              color: ACCENT, letterSpacing: '0.06em',
            }}>02</div>
            <h1 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(32px, 5vw, 64px)',
              fontWeight: 300, color: 'var(--gs-warm-white)', lineHeight: 1.1,
            }}>{t.title}</h1>
          </div>

          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(16px, 2vw, 22px)',
            fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '24px', maxWidth: '680px',
          }}>{t.subtitle}</p>

          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            color: 'rgba(196,213,222,0.75)', lineHeight: 1.85, maxWidth: '640px',
          }}>{t.intro}</p>
        </div>
      </div>

      <div style={{ height: '4px', background: `linear-gradient(90deg, ${ACCENT}, transparent)`, maxWidth: '1100px', margin: '0 auto' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '64px', alignItems: 'start' }}>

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
              }}>Core Concepts</div>
              {t.concepts.map(c => (
                <Link key={c.href} href={c.href} style={{
                  display: 'block', textDecoration: 'none',
                  padding: '14px 16px', marginBottom: '2px',
                  background: 'var(--gs-warm-white)',
                  borderLeft: `3px solid ${ACCENT}`,
                  transition: 'background 0.15s',
                }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#EAF0F6')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)')}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: 'var(--gs-font-display)', fontSize: '20px', color: ACCENT, flexShrink: 0 }}>{c.symbol}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: 'var(--gs-navy-deep)', marginBottom: '2px' }}>{c.label}</div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: 'var(--gs-fog)', lineHeight: 1.4 }}>{c.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <Link href={t.oce.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '18px', background: 'var(--gs-navy-deep)', marginBottom: '16px',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: ACCENT, marginBottom: '4px', letterSpacing: '0.06em' }}>{t.oce.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: 'var(--gs-fog)' }}>{t.oce.desc}</div>
            </Link>

            <Link href={t.nextLayer.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '14px 16px', background: 'transparent', border: '1px solid var(--gs-rule)',
              transition: 'border-color 0.15s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = ACCENT)}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: 'var(--gs-slate)' }}>{t.nextLayer.label}</div>
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: 'var(--gs-rule)', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { label: 'Micro', href: '/gen-invest/micro', active: false, color: '#2D6A4F' },
            { label: 'Meso', href: '/gen-invest/meso', active: true, color: '#1B3A5C' },
            { label: 'Macro', href: '/gen-invest/macro', active: false, color: '#4A3260' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{
              flex: 1, display: 'block', padding: '16px 20px', textDecoration: 'none',
              background: l.active ? l.color : 'var(--gs-warm-white)',
              borderBottom: `3px solid ${l.active ? l.color : 'var(--gs-rule)'}`,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => { if (!l.active) (e.currentTarget as HTMLElement).style.background = '#F0EDE8' }}
              onMouseLeave={e => { if (!l.active) (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)' }}
            >
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: l.active ? 600 : 300,
                color: l.active ? '#fff' : 'var(--gs-slate)',
              }}>{l.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

