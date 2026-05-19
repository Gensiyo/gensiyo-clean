'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#4A3260'

const content = {
  en: {
    tag: 'Gen-Invest · Core Concept',
    symbol: 'μ',
    title: 'Time Viscosity',
    subtitle: 'The rate at which a path hardens — and the window for correction closes',
    intro: 'μ measures how fast a decision becomes irreversible. Not whether it is reversible now, but at what rate reversibility is being lost. A decision with high μ is one where the window for course-correction is closing quickly — and the cost of waiting compounds faster than most people perceive.',
    sections: [
      {
        heading: 'Why time matters in irreversibility',
        body: `Most people think about irreversibility as a binary: either a decision can be undone, or it cannot. This framing misses the most important dimension — the rate of change.\n\nA decision that is reversible today may be effectively irreversible in six months, not because anything dramatic happened, but because of accumulated small commitments, sunk costs, dependency formations, and narrative entrenchment. μ measures this rate of hardening.\n\nHigh-μ situations require urgent attention not because the decision is already irreversible, but because the time available to make it is shrinking faster than the decision-making system is moving.`,
      },
      {
        heading: 'Three mechanisms of μ',
        body: `μ is produced by three distinct mechanisms, which often operate simultaneously:\n\n① Sunk cost lock-in: resources already invested create psychological and structural pressure to continue. The investment becomes the argument for the next investment. Each commitment raises the exit cost of the previous one.\n\n② Institutional path dependency: organizations and systems develop processes, roles, and incentive structures around a decision. These structures persist even when the original rationale disappears. The path dependency outlasts the path.\n\n③ Cognitive inertia: beliefs, frameworks, and mental models that formed around a decision become self-reinforcing. They filter incoming information to confirm the original choice. The longer the commitment persists, the more the cognitive infrastructure resists updating.\n\nThese three mechanisms are the subject of T-07 in the Thinking series.`,
      },
      {
        heading: 'Measuring μ',
        body: `μ is not a precise mathematical quantity in most practical contexts. What it provides is a diagnostic question: in what direction is reversibility moving, and at what rate?\n\nHigh μ indicators:\n— Dependencies are forming faster than they are being mapped\n— Exit costs are rising with each passing period\n— Stakeholders are beginning to make commitments contingent on this decision\n— The narrative around the decision is hardening into orthodoxy\n— Alternative framings are becoming harder to surface\n\nLow μ indicators:\n— The decision can be reversed with approximately the same cost today as three months ago\n— No secondary commitments have formed around it\n— The information environment is still yielding disconfirming signals`,
      },
      {
        heading: 'The μ-Ω relationship in timing',
        body: `The decision timing problem is fundamentally about the relationship between Ω and μ. If Ω is large and μ is low — there is no urgency. If Ω is large but μ is high — the situation requires immediate attention despite looking spacious.\n\nThe most dangerous configurations are those where Ω appears high (many options seem available) but μ is also high (options are closing faster than they appear). This is the classic slow-emergency pattern: nothing looks urgent until suddenly everything is foreclosed.\n\nGen-Invest uses the Ω/μ ratio as a timing diagnostic. Not as a precise calculation, but as a forcing function: have you asked how fast your option space is closing, relative to how fast you are moving?`,
      },
    ],
    related: [
      { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', desc: 'The space that μ is shrinking' },
      { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', desc: 'The capacity to act before μ closes the window' },
    ],
    thinking: { label: 'T-07 · Trajectory Inertia', href: '/thinking/trajectory-inertia', desc: 'The three mechanisms behind high μ — in depth' },
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: 'μ in personal paths' },
      { label: 'Meso', href: '/gen-invest/meso', desc: 'μ in organizational structures' },
      { label: 'Macro', href: '/gen-invest/macro', desc: 'μ in systemic lock-in' },
    ],
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Kernkonzept',
    symbol: 'μ',
    title: 'Zeitviskosität',
    subtitle: 'Die Rate, mit der ein Pfad sich verhärtet — und das Korrekturfenster sich schließt',
    intro: 'μ misst, wie schnell eine Entscheidung irreversibel wird. Nicht ob sie jetzt reversibel ist, sondern mit welcher Rate Reversibilität verloren geht.',
    sections: [
      {
        heading: 'Warum Zeit bei Irreversibilität wichtig ist',
        body: `Die meisten Menschen denken bei Irreversibilität binär: entweder kann eine Entscheidung rückgängig gemacht werden, oder nicht. Diese Rahmung verfehlt die wichtigste Dimension — die Veränderungsrate.\n\nEine heute reversible Entscheidung kann in sechs Monaten effektiv irreversibel sein, nicht weil etwas Dramatisches passierte, sondern durch angesammelte kleine Verpflichtungen, versunkene Kosten und Abhängigkeitsformationen. μ misst diese Verhärtungsrate.`,
      },
      {
        heading: 'Drei Mechanismen von μ',
        body: `μ wird durch drei unterschiedliche Mechanismen erzeugt:\n\n① Sunk-Cost-Lock-in: bereits investierte Ressourcen erzeugen psychologischen und strukturellen Druck zur Fortsetzung.\n\n② Institutionelle Pfadabhängigkeit: Organisationen entwickeln Prozesse und Anreizstrukturen um eine Entscheidung herum. Diese Strukturen bleiben bestehen, auch wenn die ursprüngliche Begründung verschwindet.\n\n③ Kognitive Trägheit: Überzeugungen, die sich um eine Entscheidung gebildet haben, werden selbstverstärkend. Sie filtern eingehende Informationen, um die ursprüngliche Wahl zu bestätigen.`,
      },
      {
        heading: 'μ messen',
        body: `Hohe μ-Indikatoren:\n— Abhängigkeiten bilden sich schneller als sie kartiert werden\n— Ausstiegskosten steigen mit jeder Periode\n— Stakeholder beginnen, Verpflichtungen abhängig von dieser Entscheidung zu machen\n\nNiedrige μ-Indikatoren:\n— Die Entscheidung kann heute mit ungefähr denselben Kosten umgekehrt werden wie vor drei Monaten\n— Es haben sich keine sekundären Verpflichtungen darum gebildet`,
      },
      {
        heading: 'Die μ-Ω-Beziehung im Timing',
        body: `Das Entscheidungs-Timing-Problem dreht sich grundlegend um die Beziehung zwischen Ω und μ. Wenn Ω groß und μ niedrig ist — gibt es keine Dringlichkeit. Wenn Ω groß, aber μ hoch ist — erfordert die Situation sofortige Aufmerksamkeit.\n\nDie gefährlichsten Konfigurationen sind jene, bei denen Ω hoch erscheint, aber μ ebenfalls hoch ist. Das ist das klassische Muster des langsamen Notfalls: nichts sieht dringend aus, bis plötzlich alles ausgeschlossen ist.`,
      },
    ],
    related: [
      { symbol: 'Ω', label: 'Zukunftsfreiheit', href: '/gen-invest/omega', desc: 'Der Raum, den μ schrumpfen lässt' },
      { symbol: '↺', label: 'Korrigierbarkeit', href: '/gen-invest/corrigibility', desc: 'Die Kapazität zu handeln, bevor μ das Fenster schließt' },
    ],
    thinking: { label: 'T-07 · Trajektorienträgheit', href: '/thinking/trajectory-inertia', desc: 'Die drei Mechanismen hinter hohem μ — vertieft' },
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: 'μ in persönlichen Pfaden' },
      { label: 'Meso', href: '/gen-invest/meso', desc: 'μ in Organisationsstrukturen' },
      { label: 'Macro', href: '/gen-invest/macro', desc: 'μ in systemischem Lock-in' },
    ],
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · 核心概念',
    symbol: 'μ',
    title: '时间粘度',
    subtitle: '路径硬化的速度——以及纠正窗口关闭的速度',
    intro: 'μ 衡量决策变得不可逆的速度。不是它现在是否可逆，而是可逆性正在以什么速度丧失。高 μ 决策是纠正窗口正在快速关闭的决策——等待的代价比大多数人感知的更快复利。',
    sections: [
      {
        heading: '为什么时间在不可逆性中很重要',
        body: `大多数人将不可逆性视为二元的：决策要么可以撤销，要么不能。这种框架忽略了最重要的维度——变化速度。\n\n今天可逆的决策六个月后可能实际上不可逆，不是因为发生了什么戏剧性的事情，而是通过积累的小承诺、沉没成本、依赖形成和叙事固化。μ 衡量这种硬化速度。\n\n高 μ 情况需要紧急关注，不是因为决策已经不可逆，而是因为做出决策的可用时间比决策系统运转的速度收缩得更快。`,
      },
      {
        heading: 'μ 的三种机制',
        body: `μ 由三种不同的机制产生，它们通常同时运作：\n\n① 沉没成本锁定：已经投入的资源产生继续的心理和结构性压力。投资成为下一次投资的论据。每次承诺都提高了前一次的退出成本。\n\n② 机构路径依赖：组织和系统围绕决策发展出流程、角色和激励结构。这些结构在原始理由消失后仍然存在。路径依赖比路径持续更长。\n\n③ 认知惯性：围绕决策形成的信念、框架和心理模型变得自我强化。它们过滤传入的信息以确认原始选择。承诺持续时间越长，认知基础设施抵制更新的程度越强。\n\n这三种机制是 Thinking 系列 T-07 的主题。`,
      },
      {
        heading: '测量 μ',
        body: `高 μ 指标：\n— 依赖的形成速度比映射速度更快\n— 退出成本随每个时期上升\n— 利益相关者开始做出以此决策为条件的承诺\n— 围绕决策的叙事正在固化为正统\n— 替代框架变得越来越难以浮现\n\n低 μ 指标：\n— 今天逆转决策的成本与三个月前大致相同\n— 没有围绕它形成次级承诺\n— 信息环境仍在产生反确认信号`,
      },
      {
        heading: '时机中的 μ-Ω 关系',
        body: `决策时机问题从根本上关于 Ω 和 μ 之间的关系。如果 Ω 大而 μ 低——没有紧迫性。如果 Ω 大但 μ 高——尽管看起来空间充裕，情况仍需立即关注。\n\n最危险的配置是 Ω 看起来高（似乎有很多选项）但 μ 也高（选项关闭的速度比看起来更快）的情况。这是经典的慢速紧急情况模式：没有什么看起来紧迫，直到突然一切都被封闭。\n\nGen-Invest 使用 Ω/μ 比率作为时机诊断。不是作为精确计算，而是作为强制函数：相对于你移动的速度，你是否问过你的选项空间关闭的速度有多快？`,
      },
    ],
    related: [
      { symbol: 'Ω', label: '未来自由度', href: '/gen-invest/omega', desc: 'μ 正在收缩的空间' },
      { symbol: '↺', label: '可纠正性', href: '/gen-invest/corrigibility', desc: '在 μ 关闭窗口前行动的能力' },
    ],
    thinking: { label: 'T-07 · 轨道惯性', href: '/thinking/trajectory-inertia', desc: '高 μ 背后的三种机制——深度解析' },
    layers: [
      { label: 'Micro', href: '/gen-invest/micro', desc: '个人路径中的 μ' },
      { label: 'Meso', href: '/gen-invest/meso', desc: '组织结构中的 μ' },
      { label: 'Macro', href: '/gen-invest/macro', desc: '系统性锁定中的 μ' },
    ],
    back: '← Gen-Invest',
  },
}

export default function MuPage() {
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

            {/* T-07 link */}
            <Link href={t.thinking.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '18px', background: 'var(--gs-navy-deep)', marginBottom: '24px',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: ACCENT, marginBottom: '4px', letterSpacing: '0.06em' }}>{t.thinking.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: 'var(--gs-fog)' }}>{t.thinking.desc}</div>
            </Link>

            <div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase' as const,
                color: 'var(--gs-fog)', marginBottom: '12px',
              }}>μ Across Layers</div>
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

      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: 'var(--gs-rule)', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', active: false },
            { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', active: true },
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

