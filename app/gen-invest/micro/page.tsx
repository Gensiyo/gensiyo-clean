// ════════════════════════════════════════════════════
// app/gen-invest/micro/page.tsx
// ════════════════════════════════════════════════════
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#2D6A4F'

const content = {
  en: {
    tag: 'Gen-Invest · Micro',
    label: 'Micro · Individual',
    title: 'Personal Decision Architecture',
    subtitle: 'The decisions that shape who you become — before they become irreversible',
    intro: 'At the micro level, Gen-Invest addresses the individual as a decision-making system. Not the individual as a moral agent, not the individual as a consumer — but the individual as a structure that makes choices whose consequences compound over time.',
    sections: [
      {
        heading: 'What is actually at stake',
        body: `Most personal decisions feel reversible. They are not. A career path closes adjacent options. A financial commitment forecloses alternatives. A relationship structure shapes the information you receive for years.\n\nThe micro layer of Gen-Invest maps this structure. It asks: which of your current decisions are actually high-μ? Which carry irreversibility you have not yet measured?`,
      },
      {
        heading: 'The three micro decision categories',
        body: `Gen-Invest identifies three categories of personal decisions that carry disproportionate irreversibility weight:\n\n① Capability commitments — investments of time and attention that compound or decay. What you practice becomes structural; what you neglect closes.\n\n② Structural positions — where you live, who you work with, which institutions you belong to. These shape the information you receive and the options you see.\n\n③ Dependency formations — financial, relational, institutional. Dependencies reduce future decision freedom. Some are worth accepting; most are not examined before they form.`,
      },
      {
        heading: 'The IRM at the micro level',
        body: `The Irreversibility Risk Map (IRM) applied to personal decisions asks four questions:\n\n· What is the Ω (future freedom) of this path — how many options remain open after committing?\n· What is the μ (time viscosity) — how quickly does the structure harden?\n· Is the system corrigible — can you course-correct if the environment changes?\n· What is the cost of the next exit point — and how far away is it?\n\nThese are engineering questions, not philosophical ones. They have tractable answers.`,
      },
      {
        heading: 'What Gen-Invest does not do',
        body: `Gen-Invest does not tell you what to value. It does not optimize for happiness, success, or any particular outcome.\n\nIt measures the structural conditions under which your own values — whatever they are — can be acted on over time. A decision that forecloses your future is a bad decision regardless of what you value, because it eliminates the space in which valuing can occur.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', desc: 'How many options remain after this commitment?' },
      { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', desc: 'How fast does this path harden?' },
      { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', desc: 'Can you correct course if needed?' },
    ],
    irm: { label: 'IRM Assessment', href: '/mirror', desc: 'Apply the IRM to your current decisions' },
    nextLayer: { label: 'Meso — Institutional decisions →', href: '/gen-invest/meso' },
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Micro',
    label: 'Micro · Individual',
    title: 'Persönliche Entscheidungsarchitektur',
    subtitle: 'Die Entscheidungen, die bestimmen, wer Sie werden — bevor sie irreversibel werden',
    intro: 'Auf der Micro-Ebene behandelt Gen-Invest das Individuum als Entscheidungssystem. Nicht das Individuum als moralischer Akteur, nicht als Konsument — sondern als Struktur, die Entscheidungen trifft, deren Konsequenzen sich über die Zeit zusammensetzen.',
    sections: [
      {
        heading: 'Was wirklich auf dem Spiel steht',
        body: `Die meisten persönlichen Entscheidungen fühlen sich reversibel an. Das sind sie nicht. Ein Karrierepfad schließt benachbarte Optionen. Eine finanzielle Verpflichtung schließt Alternativen aus. Eine Beziehungsstruktur prägt die Informationen, die Sie jahrelang erhalten.\n\nDie Micro-Schicht von Gen-Invest kartiert diese Struktur. Sie fragt: Welche Ihrer aktuellen Entscheidungen haben tatsächlich ein hohes μ? Welche tragen eine Irreversibilität, die Sie noch nicht gemessen haben?`,
      },
      {
        heading: 'Die drei Micro-Entscheidungskategorien',
        body: `Gen-Invest identifiziert drei Kategorien persönlicher Entscheidungen mit unverhältnismäßigem Irreversibilitätsgewicht:\n\n① Fähigkeitsverpflichtungen — Investitionen von Zeit und Aufmerksamkeit, die zusammenwachsen oder verfallen.\n\n② Strukturelle Positionen — wo Sie leben, mit wem Sie arbeiten, welchen Institutionen Sie angehören.\n\n③ Abhängigkeitsformationen — finanzielle, relationale, institutionelle. Abhängigkeiten reduzieren zukünftige Entscheidungsfreiheit.`,
      },
      {
        heading: 'Die IRM auf Micro-Ebene',
        body: `Die auf persönliche Entscheidungen angewandte IRM stellt vier Fragen:\n\n· Was ist das Ω (Zukunftsfreiheit) dieses Pfades?\n· Was ist das μ (Zeitviskosität) — wie schnell verhärtet sich die Struktur?\n· Ist das System korrigierbar?\n· Was kostet der nächste Ausstiegspunkt — und wie weit ist er entfernt?`,
      },
      {
        heading: 'Was Gen-Invest nicht tut',
        body: `Gen-Invest sagt Ihnen nicht, was Sie wertschätzen sollen. Es optimiert nicht für Glück, Erfolg oder ein bestimmtes Ergebnis.\n\nEs misst die strukturellen Bedingungen, unter denen Ihre eigenen Werte — was auch immer sie sind — über die Zeit umgesetzt werden können.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Zukunftsfreiheit', href: '/gen-invest/omega', desc: 'Wie viele Optionen bleiben nach dieser Verpflichtung?' },
      { symbol: 'μ', label: 'Zeitviskosität', href: '/gen-invest/mu', desc: 'Wie schnell verhärtet sich dieser Pfad?' },
      { symbol: '↺', label: 'Korrigierbarkeit', href: '/gen-invest/corrigibility', desc: 'Können Sie den Kurs korrigieren?' },
    ],
    irm: { label: 'IRM-Assessment', href: '/mirror', desc: 'IRM auf Ihre aktuellen Entscheidungen anwenden' },
    nextLayer: { label: 'Meso — Institutionelle Entscheidungen →', href: '/gen-invest/meso' },
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · Micro',
    label: 'Micro · 个体',
    title: '个人决策架构',
    subtitle: '塑造你将成为何人的决策——在它们变得不可逆之前',
    intro: '在微观层面，Gen-Invest 将个体视为决策系统。不是作为道德主体的个体，不是作为消费者的个体——而是作为做出决策的结构，其后果随时间累积。',
    sections: [
      {
        heading: '真正处于危险之中的是什么',
        body: `大多数个人决策感觉是可逆的。实际上不是。职业路径关闭了相邻选项。财务承诺排除了替代方案。关系结构塑造了你多年来接收到的信息。\n\nGen-Invest 的微观层绘制了这种结构。它问：你当前的哪些决策实际上是高 μ 的？哪些携带着你尚未测量的不可逆性？`,
      },
      {
        heading: '三个微观决策类别',
        body: `Gen-Invest 识别出三类具有不成比例不可逆性权重的个人决策：\n\n① 能力承诺——时间和注意力的投资，它们会复利或衰减。你练习的东西变成结构性的；你忽略的东西就会关闭。\n\n② 结构性位置——你住在哪里，与谁一起工作，属于哪些机构。这些塑造了你接收的信息和看到的选项。\n\n③ 依赖形成——财务的、关系的、制度的。依赖减少了未来的决策自由。有些值得接受；大多数在形成之前没有被审查。`,
      },
      {
        heading: 'IRM 在微观层面的应用',
        body: `应用于个人决策的不可逆性风险图（IRM）提出四个问题：\n\n· 这条路径的 Ω（未来自由度）是什么——承诺后还有多少选项保持开放？\n· μ（时间粘度）是多少——结构硬化的速度有多快？\n· 系统是否可纠正——如果环境变化，你能修正方向吗？\n· 下一个退出点的代价是什么——它有多远？\n\n这些是工程问题，不是哲学问题。它们有可处理的答案。`,
      },
      {
        heading: 'Gen-Invest 不做什么',
        body: `Gen-Invest 不告诉你该重视什么。它不为幸福、成功或任何特定结果进行优化。\n\n它衡量你自己的价值观——无论它们是什么——能够随时间被付诸行动的结构性条件。一个封闭你未来的决策是糟糕的决策，无论你重视什么，因为它消除了价值判断发生的空间。`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: '未来自由度', href: '/gen-invest/omega', desc: '这个承诺之后还剩多少选项？' },
      { symbol: 'μ', label: '时间粘度', href: '/gen-invest/mu', desc: '这条路径硬化的速度有多快？' },
      { symbol: '↺', label: '可纠正性', href: '/gen-invest/corrigibility', desc: '需要时可以修正方向吗？' },
    ],
    irm: { label: 'IRM 评估', href: '/mirror', desc: '将 IRM 应用于你当前的决策' },
    nextLayer: { label: 'Meso — 机构决策 →', href: '/gen-invest/meso' },
    back: '← Gen-Invest',
  },
}

export default function MicroPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* Hero */}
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
            }}>01</div>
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

      {/* Body sections */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '64px', alignItems: 'start' }}>

          {/* Main text */}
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
                    lineHeight: 1.9, color: 'var(--gs-ink)', marginBottom: '16px',
                    letterSpacing: '0.01em',
                  }}>{para}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div style={{ position: 'sticky' as const, top: '100px' }}>

            {/* Core concepts */}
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
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#EBF5EF')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)')}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                    <span style={{
                      fontFamily: 'var(--gs-font-display)', fontSize: '20px',
                      color: ACCENT, flexShrink: 0,
                    }}>{c.symbol}</span>
                    <div>
                      <div style={{
                        fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600,
                        color: 'var(--gs-navy-deep)', marginBottom: '2px',
                      }}>{c.label}</div>
                      <div style={{
                        fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300,
                        color: 'var(--gs-fog)', lineHeight: 1.4,
                      }}>{c.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* IRM */}
            <Link href={t.irm.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '18px', background: 'var(--gs-navy-deep)',
              marginBottom: '16px',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600,
                color: ACCENT, marginBottom: '4px', letterSpacing: '0.06em',
              }}>{t.irm.label}</div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
                color: 'var(--gs-fog)',
              }}>{t.irm.desc}</div>
            </Link>

            {/* Next layer */}
            <Link href={t.nextLayer.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '14px 16px', background: 'transparent',
              border: '1px solid var(--gs-rule)',
              transition: 'border-color 0.15s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = ACCENT)}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)')}
            >
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
                color: 'var(--gs-slate)', letterSpacing: '0.02em',
              }}>{t.nextLayer.label}</div>
            </Link>
          </div>
        </div>
      </div>

      {/* Layer nav */}
      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: 'var(--gs-rule)', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { label: 'Micro', href: '/gen-invest/micro', active: true, color: '#2D6A4F' },
            { label: 'Meso', href: '/gen-invest/meso', active: false, color: '#1B3A5C' },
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


// ════════════════════════════════════════════════════
// app/gen-invest/meso/page.tsx
// ════════════════════════════════════════════════════
// (separate file — same structure, different content + accent)

// MESO accent: #1B3A5C (navy)
// Content focus: institutional decisions, governance, group decisions
// Key distinction from micro: decisions affect others + accountability structures
// IRM questions shift: reversibility for whom? exit rights for whom?
// Links to: /organizations, /method/governance


// ════════════════════════════════════════════════════
// app/gen-invest/macro/page.tsx
// ════════════════════════════════════════════════════
// MACRO accent: #4A3260 (purple)
// Content focus: systemic/policy decisions, infrastructure, long time horizons
// Key distinction: decisions where individual exit is not possible
// IRM questions: collective irreversibility, system lock-in
// Links to: /method/layers, /method/governance

