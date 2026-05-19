'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#4A3260'

const content = {
  en: {
    tag: 'Gen-Invest · Core Concept',
    symbol: 'Ω',
    title: 'Future Freedom',
    subtitle: 'The measure of how much future remains available after a decision is made',
    intro: 'Ω is the central metric of Gen-Invest. It measures not what a decision produces — but what it forecloses. A decision with high immediate value and low Ω is a decision that trades future capacity for present gain. Most irreversible harm comes from exactly this trade, made without awareness that it is being made.',
    sections: [
      {
        heading: 'What Ω measures',
        body: `Ω is the set of futures still reachable after a commitment. It is not a single number — it is a space. When you make a decision, some futures become unreachable. Ω measures the size, quality, and diversity of what remains.\n\nA high-Ω decision preserves optionality: it keeps multiple paths open, maintains reversibility, and does not concentrate dependency. A low-Ω decision narrows the space of futures — sometimes appropriately, sometimes catastrophically.\n\nThe question Gen-Invest asks is not "is this a good decision?" but "what does this decision do to Ω?" The two questions often have different answers.`,
      },
      {
        heading: 'Ω is not the same as keeping all options open',
        body: `A common misreading: maximizing Ω means never committing, never deciding, perpetually deferring. This is wrong.\n\nSome decisions that reduce Ω are correct. Deep skill development reduces optionality — you cannot simultaneously become a concert pianist and a neurosurgeon. Having children reduces Ω. Founding a company reduces Ω. These reductions are often chosen deliberately and are worth the cost.\n\nWhat Gen-Invest measures is whether the Ω reduction was seen before the decision was made. Chosen foreclosure is structurally different from unexamined foreclosure. The framework does not tell you which futures to sacrifice — it tells you when you are sacrificing futures without knowing it.`,
      },
      {
        heading: 'Ω at each level',
        body: `The meaning of Ω changes across the three layers:\n\nAt the micro level, Ω measures personal option space — what career paths, relationships, and capabilities remain available.\n\nAt the meso level, Ω measures institutional flexibility — can the organization adapt, change direction, absorb error? A low-Ω institution cannot learn.\n\nAt the macro level, Ω measures civilizational option space — what futures remain possible for systems and populations that cannot exit the consequences of current decisions. This is where Ω becomes a governance standard: decisions that reduce macro-Ω without consent of those affected require proportional justification.`,
      },
      {
        heading: 'The relationship between Ω and μ',
        body: `Ω and μ are complementary metrics. Ω measures the space of available futures at a moment in time. μ (time viscosity) measures the rate at which that space is shrinking.\n\nA decision might have high Ω today but high μ — meaning the space is still large, but it is closing fast. The urgency of the decision is determined not by Ω alone but by the ratio of Ω to μ: how much space remains, and how quickly is it disappearing?\n\nThis is the fundamental question of timing in irreversible decision-making.`,
      },
    ],
    related: [
      { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', desc: 'The rate at which Ω shrinks' },
      { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', desc: 'The capacity to restore Ω before it closes' },
    ],
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: 'Ω in personal decisions' },
      { label: 'Meso', href: '/gen-invest/meso', desc: 'Ω in institutional decisions' },
      { label: 'Macro', href: '/gen-invest/macro', desc: 'Ω in systemic decisions' },
    ],
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Kernkonzept',
    symbol: 'Ω',
    title: 'Zukunftsfreiheit',
    subtitle: 'Das Maß dafür, wie viel Zukunft nach einer Entscheidung noch verfügbar bleibt',
    intro: 'Ω ist die zentrale Metrik von Gen-Invest. Es misst nicht, was eine Entscheidung produziert — sondern was sie ausschließt. Eine Entscheidung mit hohem unmittelbarem Wert und niedrigem Ω tauscht zukünftige Kapazität gegen gegenwärtigen Gewinn.',
    sections: [
      {
        heading: 'Was Ω misst',
        body: `Ω ist die Menge der Zukünfte, die nach einer Verpflichtung noch erreichbar sind. Es ist keine einzelne Zahl — es ist ein Raum. Wenn Sie eine Entscheidung treffen, werden einige Zukünfte unerreichbar.\n\nEine hohe-Ω-Entscheidung bewahrt Optionalität: sie hält mehrere Pfade offen. Eine niedrige-Ω-Entscheidung verengt den Raum der Zukünfte.\n\nDie Frage, die Gen-Invest stellt, ist nicht "Ist das eine gute Entscheidung?" sondern "Was macht diese Entscheidung mit Ω?"`,
      },
      {
        heading: 'Ω bedeutet nicht, alle Optionen offen zu halten',
        body: `Ein häufiges Missverständnis: Ω zu maximieren bedeutet, nie zu verpflichten, nie zu entscheiden. Das ist falsch.\n\nEinige Entscheidungen, die Ω reduzieren, sind korrekt. Tiefe Kompetenzentwicklung reduziert Optionalität. Kinder zu haben reduziert Ω. Ein Unternehmen zu gründen reduziert Ω.\n\nWas Gen-Invest misst, ist, ob die Ω-Reduktion vor der Entscheidung gesehen wurde. Gewählte Schließung ist strukturell anders als ungeprüfte Schließung.`,
      },
      {
        heading: 'Ω auf jeder Ebene',
        body: `Die Bedeutung von Ω ändert sich über die drei Schichten:\n\nAuf der Micro-Ebene misst Ω den persönlichen Optionsraum.\n\nAuf der Meso-Ebene misst Ω die institutionelle Flexibilität — kann die Organisation sich anpassen?\n\nAuf der Macro-Ebene misst Ω den zivilisatorischen Optionsraum — welche Zukünfte bleiben für Systeme möglich, die nicht aus den Konsequenzen aktueller Entscheidungen austreten können.`,
      },
      {
        heading: 'Die Beziehung zwischen Ω und μ',
        body: `Ω und μ sind komplementäre Metriken. Ω misst den Raum verfügbarer Zukünfte zu einem Zeitpunkt. μ misst die Rate, mit der sich dieser Raum schließt.\n\nEine Entscheidung könnte heute hohes Ω, aber hohes μ haben — der Raum ist noch groß, schließt sich aber schnell.\n\nDies ist die fundamentale Frage des Timings in irreversibler Entscheidungsfindung.`,
      },
    ],
    related: [
      { symbol: 'μ', label: 'Zeitviskosität', href: '/gen-invest/mu', desc: 'Die Rate, mit der Ω schrumpft' },
      { symbol: '↺', label: 'Korrigierbarkeit', href: '/gen-invest/corrigibility', desc: 'Die Kapazität, Ω wiederherzustellen' },
    ],
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: 'Ω in persönlichen Entscheidungen' },
      { label: 'Meso', href: '/gen-invest/meso', desc: 'Ω in institutionellen Entscheidungen' },
      { label: 'Macro', href: '/gen-invest/macro', desc: 'Ω in systemischen Entscheidungen' },
    ],
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · 核心概念',
    symbol: 'Ω',
    title: '未来自由度',
    subtitle: '衡量决策做出后还有多少未来可用的指标',
    intro: 'Ω 是 Gen-Invest 的核心指标。它不衡量决策产生什么——而是衡量它封闭什么。一个即时价值高但 Ω 低的决策，是以未来能力换取当前收益的决策。大多数不可逆伤害正是来自这种交换，在没有意识到正在发生的情况下做出的。',
    sections: [
      {
        heading: 'Ω 测量什么',
        body: `Ω 是承诺后仍可达到的未来集合。它不是单一数字——它是一个空间。当你做出决策时，某些未来变得无法到达。Ω 衡量剩余空间的大小、质量和多样性。\n\n高 Ω 决策保留可选性：保持多条路径开放，维持可逆性，不集中依赖。低 Ω 决策缩小了未来空间——有时是适当的，有时是灾难性的。\n\nGen-Invest 提问的不是"这是个好决策吗？"而是"这个决策对 Ω 做了什么？"这两个问题往往有不同的答案。`,
      },
      {
        heading: 'Ω 不等于保持所有选项开放',
        body: `一个常见误读：最大化 Ω 意味着永不承诺，永不决策，永久推迟。这是错误的。\n\n有些降低 Ω 的决策是正确的。深度技能发展减少了可选性——你不能同时成为音乐会钢琴家和神经外科医生。有孩子减少了 Ω。创立公司减少了 Ω。这些减少往往是有意选择的，值得付出代价。\n\nGen-Invest 衡量的是：Ω 的减少是否在决策做出之前被看到。被选择的关闭在结构上不同于未经审查的关闭。该框架不告诉你牺牲哪些未来——它告诉你何时在不知情的情况下牺牲未来。`,
      },
      {
        heading: '各层次的 Ω',
        body: `Ω 的含义在三个层次间变化：\n\n在微观层面，Ω 衡量个人选项空间——哪些职业路径、关系和能力仍然可用。\n\n在中观层面，Ω 衡量机构灵活性——组织能否适应、改变方向、吸收错误？低 Ω 机构无法学习。\n\n在宏观层面，Ω 衡量文明选项空间——无法退出当前决策后果的系统和人口还有哪些未来可能。这是 Ω 成为治理标准的地方：在未经受影响者同意的情况下降低宏观 Ω 的决策需要相应理由。`,
      },
      {
        heading: 'Ω 与 μ 的关系',
        body: `Ω 和 μ 是互补指标。Ω 衡量某一时刻可用未来的空间。μ（时间粘度）衡量该空间收缩的速度。\n\n一个决策今天可能有高 Ω 但高 μ——意味着空间仍然很大，但正在快速关闭。决策的紧迫性不仅由 Ω 决定，还由 Ω 与 μ 的比率决定：还剩多少空间，消失的速度有多快？\n\n这是不可逆决策制定中时机把握的根本问题。`,
      },
    ],
    related: [
      { symbol: 'μ', label: '时间粘度', href: '/gen-invest/mu', desc: 'Ω 收缩的速度' },
      { symbol: '↺', label: '可纠正性', href: '/gen-invest/corrigibility', desc: '在关闭前恢复 Ω 的能力' },
    ],
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: '个人决策中的 Ω' },
      { label: 'Meso', href: '/gen-invest/meso', desc: '机构决策中的 Ω' },
      { label: 'Macro', href: '/gen-invest/macro', desc: '系统性决策中的 Ω' },
    ],
    back: '← Gen-Invest',
  },
}

export default function OmegaPage() {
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
            color: 'rgba(196,213,222,0.75)', lineHeight: 1.85, maxWidth: '640px',
            marginTop: '24px',
          }}>{t.intro}</p>
        </div>
      </div>

      <div style={{ height: '4px', background: `linear-gradient(90deg, ${ACCENT}, transparent)`, maxWidth: '1100px', margin: '0 auto' }} />

      {/* Body */}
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

          {/* Sidebar */}
          <div style={{ position: 'sticky' as const, top: '100px' }}>

            {/* Related concepts */}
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
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#F0EBF5')}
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

            {/* Layers */}
            <div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase' as const,
                color: 'var(--gs-fog)', marginBottom: '12px',
              }}>Ω Across Layers</div>
              {t.layers.map((l, i) => {
                const colors = ['#2D6A4F', '#1B3A5C', '#4A3260']
                return (
                  <Link key={l.href} href={l.href} style={{
                    display: 'block', textDecoration: 'none',
                    padding: '12px 16px', marginBottom: '2px',
                    background: 'var(--gs-warm-white)',
                    borderLeft: `3px solid ${colors[i]}`,
                    transition: 'background 0.15s',
                  }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#F5F3F0')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)')}
                  >
                    <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: colors[i], marginBottom: '2px' }}>{l.label}</div>
                    <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: 'var(--gs-fog)' }}>{l.desc}</div>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Concept nav */}
      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: 'var(--gs-rule)', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', active: true },
            { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', active: false },
            { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', active: false },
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

