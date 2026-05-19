// app/connect/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Connect',
    title: 'Connect',
    subtitle: 'Cognitive capital — developed, demonstrated, and connected to real-world application',
    intro: 'Connect is the part of GENSIYO that faces outward. After developing cognitive capability through Mirror and Gen-Invest, Connect is where that capability becomes visible, demonstrable, and matchable to the contexts where it creates value.',
    modulesTitle: 'Modules',
    modules: [
      {
        id: 'sandbox',
        href: '/connect/sandbox',
        icon: '◈',
        label: 'Gen-Sandbox™',
        sublabel: 'Cognitive training through structured problem-solving',
        desc: 'Work through complex public and strategic issues using a six-stage cognitive framework. Each exercise trains specific CCV-8 dimensions and produces a demonstrable Strategy Concept.',
        status: 'active',
        color: '#2D6A4F',
        cta: 'Enter Sandbox →',
      },
      {
        id: 'cognitive-capital',
        href: '/connect/cognitive-capital',
        icon: '◎',
        label: 'Cognitive Capital',
        sublabel: 'What it is — and why it compounds',
        desc: 'In complex environments, the ability to understand and solve structural problems becomes a form of capital. This module explains the cognitive economy framework and how capability translates to opportunity.',
        status: 'active',
        color: '#1B3A5C',
        cta: 'Read →',
      },
      {
        id: 'market',
        href: '/connect/market',
        icon: '◉',
        label: 'Gen-Market™',
        sublabel: 'Cognitive Capital Exchange',
        desc: 'A platform connecting cognitive capability profiles to organizations and projects that need them. CCV-8 profiles, strategy portfolios, and capability matching — connecting ability to opportunity.',
        status: 'soon',
        color: '#4A3260',
        cta: 'Coming soon',
      },
    ],
    ccvTitle: 'The CCV-8 Standard',
    ccvDesc: 'Every Connect module measures and develops capability along the same eight dimensions. CCV-8 is GENSIYO\'s standard for cognitive capability — the vector that makes it portable, demonstrable, and matchable.',
    ccvItems: [
      { n: 'c₁', label: 'Philosophical Reasoning', zh: '哲学推理', color: '#2D6A4F' },
      { n: 'c₂', label: 'Structured Expression', zh: '结构化表达', color: '#2D6A4F' },
      { n: 'c₃', label: 'Decision Logic', zh: '决策逻辑', color: '#1B3A5C' },
      { n: 'c₄', label: 'Evidence Interpretation', zh: '证据解释', color: '#1B3A5C' },
      { n: 'c₅', label: 'Problem Decomposition', zh: '问题分解', color: '#4A3260' },
      { n: 'c₆', label: 'Forecasting & Planning', zh: '预测规划', color: '#4A3260' },
      { n: 'c₇', label: 'Counterfactual Thinking', zh: '反事实思考', color: '#7B5E3A' },
      { n: 'c₈', label: 'Collaborative Feedback', zh: '协作反馈', color: '#7B5E3A' },
    ],
    philosophyTitle: 'Why Connect exists',
    philosophyText: 'Standard credentials signal that someone completed a program. They do not show how someone thinks under pressure, how they structure an ambiguous problem, or whether their judgment holds when the stakes are real.\n\nConnect is built on a different premise: capability should be demonstrable, not just claimed. The exercises in Sandbox produce artifacts — actual Strategy Concepts — that show the quality of reasoning, not just its presence.\n\nThis is what cognitive capital means: thinking that has been tested, structured, and made visible.',
  },
  de: {
    tag: 'Connect',
    title: 'Connect',
    subtitle: 'Kognitives Kapital — entwickelt, demonstriert und mit realen Anwendungen verbunden',
    intro: 'Connect ist der Teil von GENSIYO, der nach außen gerichtet ist. Nach der Entwicklung kognitiver Fähigkeiten durch Mirror und Gen-Invest ist Connect der Ort, wo diese Fähigkeiten sichtbar, demonstrierbar und mit Kontexten verbunden werden, in denen sie Wert schaffen.',
    modulesTitle: 'Module',
    modules: [
      {
        id: 'sandbox',
        href: '/connect/sandbox',
        icon: '◈',
        label: 'Gen-Sandbox™',
        sublabel: 'Kognitives Training durch strukturiertes Problemlösen',
        desc: 'Arbeiten Sie komplexe öffentliche und strategische Themen mit einem sechsstufigen kognitiven Framework durch. Jede Übung trainiert spezifische CCV-8-Dimensionen.',
        status: 'active',
        color: '#2D6A4F',
        cta: 'Sandbox betreten →',
      },
      {
        id: 'cognitive-capital',
        href: '/connect/cognitive-capital',
        icon: '◎',
        label: 'Kognitives Kapital',
        sublabel: 'Was es ist — und warum es sich zusammensetzt',
        desc: 'In komplexen Umgebungen wird die Fähigkeit, strukturelle Probleme zu verstehen und zu lösen, zu einer Form von Kapital.',
        status: 'active',
        color: '#1B3A5C',
        cta: 'Lesen →',
      },
      {
        id: 'market',
        href: '/connect/market',
        icon: '◉',
        label: 'Gen-Market™',
        sublabel: 'Cognitive Capital Exchange',
        desc: 'Eine Plattform, die kognitive Fähigkeitsprofile mit Organisationen und Projekten verbindet, die sie benötigen.',
        status: 'soon',
        color: '#4A3260',
        cta: 'Demnächst',
      },
    ],
    ccvTitle: 'Der CCV-8-Standard',
    ccvDesc: 'Jedes Connect-Modul misst und entwickelt Fähigkeiten entlang derselben acht Dimensionen. CCV-8 ist GENSIYOs Standard für kognitive Fähigkeiten.',
    ccvItems: [
      { n: 'c₁', label: 'Philosophical Reasoning', zh: '哲学推理', color: '#2D6A4F' },
      { n: 'c₂', label: 'Structured Expression', zh: '结构化表达', color: '#2D6A4F' },
      { n: 'c₃', label: 'Decision Logic', zh: '决策逻辑', color: '#1B3A5C' },
      { n: 'c₄', label: 'Evidence Interpretation', zh: '证据解释', color: '#1B3A5C' },
      { n: 'c₅', label: 'Problem Decomposition', zh: '问题分解', color: '#4A3260' },
      { n: 'c₆', label: 'Forecasting & Planning', zh: '预测规划', color: '#4A3260' },
      { n: 'c₇', label: 'Counterfactual Thinking', zh: '反事实思考', color: '#7B5E3A' },
      { n: 'c₈', label: 'Collaborative Feedback', zh: '协作反馈', color: '#7B5E3A' },
    ],
    philosophyTitle: 'Warum Connect existiert',
    philosophyText: 'Standardzertifikate signalisieren, dass jemand ein Programm abgeschlossen hat. Sie zeigen nicht, wie jemand unter Druck denkt oder wie er ein mehrdeutiges Problem strukturiert.\n\nConnect basiert auf einer anderen Prämisse: Fähigkeit sollte demonstrierbar sein, nicht nur behauptet. Die Übungen in Sandbox produzieren Artefakte — tatsächliche Strategy Concepts — die die Qualität des Denkens zeigen.\n\nDas ist es, was kognitives Kapital bedeutet: Denken, das getestet, strukturiert und sichtbar gemacht wurde.',
  },
  zh: {
    tag: 'Connect',
    title: 'Connect',
    subtitle: '认知资本——发展、展示并连接到真实应用场景',
    intro: 'Connect 是 GENSIYO 面向外部的部分。通过 Mirror 和 Gen-Invest 发展认知能力后，Connect 是这种能力变得可见、可展示并与创造价值的场景相连接的地方。',
    modulesTitle: '模块',
    modules: [
      {
        id: 'sandbox',
        href: '/connect/sandbox',
        icon: '◈',
        label: 'Gen-Sandbox™',
        sublabel: '通过结构化问题解决进行认知训练',
        desc: '使用六阶段认知框架处理复杂的公共和战略议题。每个练习训练特定的 CCV-8 维度，并产出可展示的战略概念。',
        status: 'active',
        color: '#2D6A4F',
        cta: '进入 Sandbox →',
      },
      {
        id: 'cognitive-capital',
        href: '/connect/cognitive-capital',
        icon: '◎',
        label: '认知资本',
        sublabel: '它是什么——以及为什么它会复利',
        desc: '在复杂环境中，理解和解决结构性问题的能力成为一种资本。本模块解释认知经济框架以及能力如何转化为机会。',
        status: 'active',
        color: '#1B3A5C',
        cta: '阅读 →',
      },
      {
        id: 'market',
        href: '/connect/market',
        icon: '◉',
        label: 'Gen-Market™',
        sublabel: '认知资本交换所',
        desc: '一个将认知能力画像与需要它们的组织和项目相连接的平台。CCV-8 画像、战略作品集和能力匹配——连接能力与机会。',
        status: 'soon',
        color: '#4A3260',
        cta: '即将推出',
      },
    ],
    ccvTitle: 'CCV-8 标准',
    ccvDesc: '每个 Connect 模块沿相同的八个维度测量和发展能力。CCV-8 是 GENSIYO 认知能力标准——使其可移植、可展示和可匹配的向量。',
    ccvItems: [
      { n: 'c₁', label: 'Philosophical Reasoning', zh: '哲学推理', color: '#2D6A4F' },
      { n: 'c₂', label: 'Structured Expression', zh: '结构化表达', color: '#2D6A4F' },
      { n: 'c₃', label: 'Decision Logic', zh: '决策逻辑', color: '#1B3A5C' },
      { n: 'c₄', label: 'Evidence Interpretation', zh: '证据解释', color: '#1B3A5C' },
      { n: 'c₅', label: 'Problem Decomposition', zh: '问题分解', color: '#4A3260' },
      { n: 'c₆', label: 'Forecasting & Planning', zh: '预测规划', color: '#4A3260' },
      { n: 'c₇', label: 'Counterfactual Thinking', zh: '反事实思考', color: '#7B5E3A' },
      { n: 'c₈', label: 'Collaborative Feedback', zh: '协作反馈', color: '#7B5E3A' },
    ],
    philosophyTitle: 'Connect 存在的原因',
    philosophyText: '标准证书表明某人完成了一个课程。它们无法展示某人在压力下如何思考，如何构建模糊问题，或当风险真实时判断是否保持。\n\nConnect 建立在不同的前提上：能力应该是可展示的，而不仅仅是被声称的。Sandbox 中的练习产出实际成果——真实的战略概念——展示推理的质量，而非仅其存在。\n\n这就是认知资本的含义：经过测试、结构化并使其可见的思维。',
  },
}

export default function ConnectPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '72px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '20px',
          }}>
            {t.tag}
          </div>
          <h1 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(40px, 5vw, 72px)',
            fontWeight: 300, letterSpacing: '0.03em', lineHeight: 1.1,
            color: 'var(--gs-warm-white)', marginBottom: '20px',
          }}>
            {t.title}
          </h1>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(16px, 2vw, 22px)',
            fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '28px',
          }}>
            {t.subtitle}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.75)',
            maxWidth: '660px', letterSpacing: '0.01em',
          }}>
            {t.intro}
          </p>
        </div>
      </div>

      <div style={{
        height: '4px',
        background: 'linear-gradient(90deg, #2D6A4F, #1B3A5C, #4A3260, transparent)',
        maxWidth: '1320px', margin: '0 auto',
      }} />

      {/* ── Modules ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '32px',
        }}>
          {t.modulesTitle}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2px' }}>
          {t.modules.map(m => (
            <div key={m.id} style={{
              position: 'relative' as const,
              padding: '36px 32px',
              background: 'var(--gs-warm-white)',
              borderTop: `4px solid ${m.color}`,
              opacity: m.status === 'soon' ? 0.65 : 1,
            }}>
              {m.status === 'soon' && (
                <div style={{
                  position: 'absolute' as const, top: '16px', right: '16px',
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px',
                  color: 'var(--gs-fog)', border: '1px solid var(--gs-mist)',
                  borderRadius: '3px', padding: '2px 8px', letterSpacing: '0.08em',
                }}>
                  soon
                </div>
              )}

              <div style={{ fontSize: '28px', color: m.color, marginBottom: '16px', lineHeight: 1 }}>
                {m.icon}
              </div>
              <h2 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '24px',
                fontWeight: 400, color: 'var(--gs-navy-deep)', marginBottom: '6px',
              }}>
                {m.label}
              </h2>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px',
                color: m.color, marginBottom: '16px', letterSpacing: '0.06em',
              }}>
                {m.sublabel}
              </div>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.75, color: 'var(--gs-slate)', marginBottom: '24px',
              }}>
                {m.desc}
              </p>
              {m.status === 'active' ? (
                <Link href={m.href} style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600,
                  color: m.color, textDecoration: 'none',
                  borderBottom: `1px solid ${m.color}`, paddingBottom: '2px',
                  letterSpacing: '0.06em', transition: 'opacity 0.15s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  {m.cta}
                </Link>
              ) : (
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px',
                  color: 'var(--gs-mist)', letterSpacing: '0.06em',
                }}>
                  {m.cta}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── CCV-8 ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.ccvTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '32px', lineHeight: 1.7, maxWidth: '580px',
        }}>
          {t.ccvDesc}
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2px',
        }}>
          {t.ccvItems.map(d => (
            <div key={d.n} style={{
              padding: '20px', background: 'var(--gs-warm-white)',
              borderBottom: `2px solid ${d.color}`,
            }}>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 700,
                letterSpacing: '0.1em', color: d.color, marginBottom: '8px',
              }}>
                {d.n}
              </div>
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '14px',
                color: 'var(--gs-navy-deep)', marginBottom: '4px', lineHeight: 1.3,
              }}>
                {d.label}
              </div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px',
                color: 'var(--gs-fog)',
              }}>
                {d.zh}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Philosophy ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          maxWidth: '680px',
          borderLeft: '3px solid var(--gs-accent)',
          paddingLeft: '32px',
        }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-fog)', marginBottom: '20px',
          }}>
            {t.philosophyTitle}
          </div>
          {t.philosophyText.split('\n\n').map((para, i) => (
            <p key={i} style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
              lineHeight: 1.85, color: 'var(--gs-ink)', marginBottom: '20px',
              letterSpacing: '0.01em',
            }}>
              {para}
            </p>
          ))}
        </div>
      </div>

    </div>
  )
}

