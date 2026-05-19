'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const ACCENT = '#4A3260'

const content = {
  en: {
    tag: 'Gen-Invest · Macro',
    label: 'Macro · Systemic',
    title: 'Systemic Decision Architecture',
    subtitle: 'Where exit is not an option — and the cost of error is borne by those who had no choice',
    intro: 'At the macro level, Gen-Invest addresses decisions that shape systems — infrastructure, policy, standards, and the structural conditions that govern what is possible at every layer below. These are the decisions where individual exit is not available, where consequences span generations, and where the standard accountability mechanisms do not function.',
    sections: [
      {
        heading: 'The category of decisions without exit',
        body: `Most decisions allow for exit. You can change jobs, leave a relationship, exit a market. The cost of exit varies — this is what μ measures — but the option exists.\n\nMacro-level decisions create categories of outcomes from which exit is structurally impossible. You cannot exit the atmosphere. You cannot exit the monetary system. You cannot exit the regulatory framework of your jurisdiction. You cannot exit the consequences of infrastructure decisions made before you were born.\n\nThis structural inescapability defines the macro level. It is not a matter of degree — it is a categorical difference in what governance standards apply.`,
      },
      {
        heading: 'Three forms of macro irreversibility',
        body: `Macro-level decisions carry three forms of irreversibility that do not exist at lower layers:\n\n① Physical lock-in: infrastructure, built environment, resource extraction. The fossil fuel economy took 150 years to build; the consequences of that build-out will persist for 300. Physical systems create path dependencies that outlast the institutions that created them.\n\n② Normative lock-in: standards, legal frameworks, and institutional logics that become self-reinforcing. The norm becomes the constraint. The constraint becomes invisible. What was once a choice becomes "how things are done."\n\n③ Cognitive lock-in: the foreclosure of imaginative space. When a systemic arrangement persists long enough, alternatives become literally unthinkable — not because they are impossible, but because the cognitive infrastructure for generating them has atrophied.`,
      },
      {
        heading: 'The governance standard problem',
        body: `The highest governance standard in the Gen-Invest framework applies at the macro level: when exit rights cannot exist, safeguards must be proportional to the irreversibility and to the distribution of exposure.\n\nThis is not a political claim. It is a structural one. A decision that binds millions of people who had no voice in making it — and from which they cannot exit — requires a different quality of justification, a different level of epistemic rigor, and a different set of error-correction mechanisms than a decision that affects only those who consented to it.`,
      },
      {
        heading: 'What this means for decision-making now',
        body: `The macro layer is not only about grand historical decisions. It is also about the decisions being made today that will constrain the future.\n\nEvery decision that creates infrastructure creates macro-level lock-in. Every standard that becomes entrenched creates cognitive lock-in. Every policy that distributes costs to future actors without their consent operates at the macro level.\n\nThe Gen-Invest framework asks: before this decision becomes irreversible, have we mapped who bears the consequences, over what time horizon, with what exit options? If the answer is no — the decision is not ready.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Future Freedom', href: '/gen-invest/omega', desc: 'At the macro level — options for entire systems and generations' },
      { symbol: 'μ', label: 'Time Viscosity', href: '/gen-invest/mu', desc: 'Systemic path dependency — why systems resist change' },
      { symbol: '↺', label: 'Corrigibility', href: '/gen-invest/corrigibility', desc: 'Whether systemic error can still be corrected' },
    ],
    layers: { label: 'Micro · Meso · Macro Framework', href: '/method/layers', desc: 'The complete impact boundary framework' },
    governance: { label: 'Governance Safeguards', href: '/method/governance', desc: 'Standards proportional to irreversibility' },
    back: '← Gen-Invest',
  },
  de: {
    tag: 'Gen-Invest · Macro',
    label: 'Macro · Systemisch',
    title: 'Systemische Entscheidungsarchitektur',
    subtitle: 'Wo Ausstieg keine Option ist — und die Fehlerkosten von denen getragen werden, die keine Wahl hatten',
    intro: 'Auf der Macro-Ebene behandelt Gen-Invest Entscheidungen, die Systeme gestalten — Infrastruktur, Politik, Standards und strukturelle Bedingungen, die bestimmen, was auf jeder darunter liegenden Schicht möglich ist.',
    sections: [
      {
        heading: 'Die Kategorie der Entscheidungen ohne Ausstieg',
        body: `Die meisten Entscheidungen ermöglichen einen Ausstieg. Sie können den Job wechseln, eine Beziehung verlassen, einen Markt verlassen. Die Ausstiegskosten variieren — das misst μ — aber die Option existiert.\n\nEntscheidungen auf Macro-Ebene schaffen Ergebniskategorien, aus denen ein struktureller Ausstieg unmöglich ist. Sie können nicht aus der Atmosphäre austreten. Sie können nicht aus dem Währungssystem austreten.\n\nDiese strukturelle Unausweichlichkeit definiert die Macro-Ebene.`,
      },
      {
        heading: 'Drei Formen makroökonomischer Irreversibilität',
        body: `Entscheidungen auf Macro-Ebene tragen drei Formen von Irreversibilität:\n\n① Physischer Lock-in: Infrastruktur, gebaute Umgebung, Ressourcengewinnung. Die fossile Wirtschaft brauchte 150 Jahre zum Aufbau; die Konsequenzen werden 300 Jahre andauern.\n\n② Normativer Lock-in: Standards und rechtliche Rahmen, die selbstverstärkend werden. Die Norm wird zur Einschränkung. Die Einschränkung wird unsichtbar.\n\n③ Kognitiver Lock-in: die Schließung des imaginativen Raums. Wenn eine systemische Anordnung lange genug besteht, werden Alternativen buchstäblich undenkbar.`,
      },
      {
        heading: 'Das Governance-Standard-Problem',
        body: `Der höchste Governance-Standard im Gen-Invest-Framework gilt auf Macro-Ebene: Wenn Austrittsrechte nicht existieren können, müssen Schutzmaßnahmen proportional zur Irreversibilität sein.\n\nEine Entscheidung, die Millionen von Menschen bindet, die keine Stimme bei ihrer Entstehung hatten, erfordert eine andere Qualität der Rechtfertigung als eine Entscheidung, die nur diejenigen betrifft, die ihr zugestimmt haben.`,
      },
      {
        heading: 'Was das für aktuelle Entscheidungen bedeutet',
        body: `Die Macro-Schicht handelt nicht nur von großen historischen Entscheidungen. Sie handelt auch von den Entscheidungen, die heute getroffen werden und die Zukunft einschränken werden.\n\nDas Gen-Invest-Framework fragt: Bevor diese Entscheidung irreversibel wird — haben wir kartiert, wer die Konsequenzen trägt, über welchen Zeithorizont, mit welchen Ausstiegsoptionen? Wenn die Antwort nein ist — ist die Entscheidung nicht bereit.`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: 'Zukunftsfreiheit', href: '/gen-invest/omega', desc: 'Auf Macro-Ebene — Optionen für ganze Systeme und Generationen' },
      { symbol: 'μ', label: 'Zeitviskosität', href: '/gen-invest/mu', desc: 'Systemische Pfadabhängigkeit — warum Systeme Veränderungen widerstehen' },
      { symbol: '↺', label: 'Korrigierbarkeit', href: '/gen-invest/corrigibility', desc: 'Ob systemische Fehler noch korrigiert werden können' },
    ],
    layers: { label: 'Micro · Meso · Macro Framework', href: '/method/layers', desc: 'Das vollständige Wirkungsgrenzen-Framework' },
    governance: { label: 'Governance Safeguards', href: '/method/governance', desc: 'Standards proportional zur Irreversibilität' },
    back: '← Gen-Invest',
  },
  zh: {
    tag: 'Gen-Invest · Macro',
    label: 'Macro · 系统性',
    title: '系统性决策架构',
    subtitle: '退出不是选项的地方——错误代价由没有选择的人承担',
    intro: '在宏观层面，Gen-Invest 处理塑造系统的决策——基础设施、政策、标准，以及支配每个下层可能性的结构性条件。这些是个体退出不可用的决策，后果跨越代际，标准问责机制无法运作。',
    sections: [
      {
        heading: '没有退出的决策类别',
        body: `大多数决策允许退出。你可以换工作，离开一段关系，退出一个市场。退出成本各不相同——这就是 μ 测量的内容——但选项存在。\n\n宏观层面的决策创造了从结构上无法退出的结果类别。你无法退出大气层。你无法退出货币体系。你无法退出你所在司法管辖区的监管框架。\n\n这种结构性不可逃避性定义了宏观层面。这不是程度问题——这是适用治理标准的类别差异。`,
      },
      {
        heading: '宏观不可逆性的三种形式',
        body: `宏观层面的决策携带三种在较低层次不存在的不可逆性形式：\n\n① 物理锁定：基础设施、建筑环境、资源开采。化石燃料经济花了150年建立；那次建设的后果将持续300年。\n\n② 规范性锁定：标准、法律框架和变得自我强化的机构逻辑。规范变成约束。约束变得无形。\n\n③ 认知锁定：想象空间的关闭。当系统性安排持续足够长时间，替代方案变得字面上不可想象——不是因为它们不可能，而是因为产生它们的认知基础设施已经萎缩。`,
      },
      {
        heading: '治理标准问题',
        body: `Gen-Invest 框架中最高的治理标准适用于宏观层面：当退出权无法存在时，保障措施必须与不可逆性和暴露分布相称。\n\n这不是政治主张。这是结构性的。一个约束了数百万没有发言权的人——且他们无法退出的决策——需要与只影响同意者的决策不同质量的理由、不同水平的认识论严谨性和不同的错误纠正机制。`,
      },
      {
        heading: '这对当前决策意味着什么',
        body: `宏观层不仅关于重大历史决策。它也关于今天正在做出的、将约束未来的决策。\n\n每个创造基础设施的决策都创造了宏观级别的锁定。每个变得根深蒂固的标准都创造了认知锁定。\n\nGen-Invest 框架问：在这个决策变得不可逆之前，我们是否绘制了谁在什么时间跨度内承担后果，有什么退出选项？如果答案是否——决策还没准备好。`,
      },
    ],
    concepts: [
      { symbol: 'Ω', label: '未来自由度', href: '/gen-invest/omega', desc: '在宏观层面——整个系统和代际的选项' },
      { symbol: 'μ', label: '时间粘度', href: '/gen-invest/mu', desc: '系统性路径依赖——为什么系统抵制变化' },
      { symbol: '↺', label: '可纠正性', href: '/gen-invest/corrigibility', desc: '系统性错误是否仍可纠正' },
    ],
    layers: { label: 'Micro · Meso · Macro 框架', href: '/method/layers', desc: '完整的影响边界框架' },
    governance: { label: '治理保障', href: '/method/governance', desc: '与不可逆性相称的标准' },
    back: '← Gen-Invest',
  },
}

export default function MacroPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: '#0a0a12', minHeight: '100vh' }}>

      <div style={{ background: '#09090f', paddingTop: '80px', paddingBottom: '64px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/gen-invest" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: '#6b6860',
            textDecoration: 'none', display: 'inline-block', marginBottom: '28px', letterSpacing: '0.04em',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = '#2a2a38')}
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
            }}>03</div>
            <h1 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(32px, 5vw, 64px)',
              fontWeight: 300, color: '#f0ede6', lineHeight: 1.1,
            }}>{t.title}</h1>
          </div>

          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(16px, 2vw, 22px)',
            fontStyle: 'italic', color: '#6b6860', marginBottom: '24px', maxWidth: '680px',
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
                  color: '#f0ede6', marginBottom: '16px',
                  borderLeft: `3px solid ${ACCENT}`, paddingLeft: '16px',
                }}>{sec.heading}</h2>
                {sec.body.split('\n\n').map((para, j) => (
                  <p key={j} style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
                    lineHeight: 1.9, color: '#e8e6e0', marginBottom: '16px', letterSpacing: '0.01em',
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
                color: '#6b6860', marginBottom: '12px',
              }}>Core Concepts</div>
              {t.concepts.map(c => (
                <Link key={c.href} href={c.href} style={{
                  display: 'block', textDecoration: 'none',
                  padding: '14px 16px', marginBottom: '2px',
                  background: '#111118',
                  borderLeft: `3px solid ${ACCENT}`,
                  transition: 'background 0.15s',
                }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#F0EBF5')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)')}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                    <span style={{ fontFamily: 'var(--gs-font-display)', fontSize: '20px', color: ACCENT, flexShrink: 0 }}>{c.symbol}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: '#f0ede6', marginBottom: '2px' }}>{c.label}</div>
                      <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: '#6b6860', lineHeight: 1.4 }}>{c.desc}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <Link href={t.layers.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '18px', background: '#09090f', marginBottom: '8px',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: ACCENT, marginBottom: '4px', letterSpacing: '0.06em' }}>{t.layers.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300, color: '#6b6860' }}>{t.layers.desc}</div>
            </Link>

            <Link href={t.governance.href} style={{
              display: 'block', textDecoration: 'none',
              padding: '16px', background: 'transparent',
              border: '1px solid #1a1a22', marginBottom: '16px',
              transition: 'border-color 0.15s',
            }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = ACCENT)}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#1a1a22')}
            >
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600, color: '#f0ede6', marginBottom: '3px' }}>{t.governance.label}</div>
              <div style={{ fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300, color: '#6b6860' }}>{t.governance.desc}</div>
            </Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '64px auto 0', padding: '0 32px 80px' }}>
        <div style={{ height: '1px', background: '#1a1a22', marginBottom: '32px' }} />
        <div style={{ display: 'flex', gap: '2px' }}>
          {[
            { label: 'Micro', href: '/gen-invest/micro', active: false, color: '#2D6A4F' },
            { label: 'Meso', href: '/gen-invest/meso', active: false, color: '#1B3A5C' },
            { label: 'Macro', href: '/gen-invest/macro', active: true, color: '#4A3260' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{
              flex: 1, display: 'block', padding: '16px 20px', textDecoration: 'none',
              background: l.active ? l.color : 'var(--gs-warm-white)',
              borderBottom: `3px solid ${l.active ? l.color : '#1a1a22'}`,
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

      {/* ── Macro Decision OS Entry ── */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 32px 80px' }}>
        <div style={{
          background: '#09090f',
          border: '1px solid rgba(167,139,250,0.2)',
          padding: '48px',
          position: 'relative' as const,
          marginTop: '2px',
        }}>
          <div style={{
            position: 'absolute' as const, top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, transparent, #a78bfa, transparent)',
          }} />
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: '#a78bfa', marginBottom: '16px',
          }}>
            Macro Decision OS
          </div>
          <h2 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(20px, 3vw, 28px)',
            fontWeight: 300, color: '#f0ede6',
            marginBottom: '12px', lineHeight: 1.3,
          }}>
            {lang === 'zh' ? '系统耦合结构分析——为政策、战略与投资判断提供框架' :
             lang === 'de' ? 'Systemische Kopplungsanalyse für Politik, Strategie und Investment' :
             'Systemic coupling analysis — for policy, strategy, and investment judgment'}
          </h2>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: '15px',
            fontStyle: 'italic', color: '#6b6860', marginBottom: '20px', maxWidth: '560px',
          }}>
            {lang === 'zh' ? '超越叙事，看清系统的耦合惯性与调整窗口' :
             lang === 'de' ? 'Kopplungsträgheit und Anpassungsfenster erkennen' :
             'Beyond narrative — see the coupling inertia and adjustment window of any system'}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' as const, marginBottom: '28px' }}>
            {(lang === 'zh'
              ? ['制度耦合', '人才教育', '叙事结构', '认知资本分配']
              : lang === 'de'
              ? ['Institutionelle Kopplung', 'Talent & Bildung', 'Narrativstruktur', 'Kognitives Kapital']
              : ['Institutional Coupling', 'Talent & Education', 'Narrative Structure', 'Cognitive Capital']
            ).map((tag: string, i: number) => (
              <span key={i} style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                color: '#a78bfa', background: 'rgba(167,139,250,0.1)',
                border: '1px solid rgba(167,139,250,0.25)',
                padding: '3px 10px', borderRadius: '4px', letterSpacing: '0.06em',
              }}>{tag}</span>
            ))}
          </div>
          <Link href="/gen-invest/macro/decision" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
            letterSpacing: '0.08em', textDecoration: 'none',
            background: '#a78bfa', color: '#09090f',
            padding: '12px 28px', display: 'inline-block',
          }}>
            {lang === 'zh' ? '进入 Macro Decision OS →' :
             lang === 'de' ? 'Macro Decision OS öffnen →' :
             'Enter Macro Decision OS →'}
          </Link>
        </div>
      </div>

    </div>
  )
}

