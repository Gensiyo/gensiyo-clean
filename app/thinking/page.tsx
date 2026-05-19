// app/thinking/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

// ─── Content ──────────────────────────────────────────────────────────────────

const content = {
  en: {
    tag: 'Method · Thinking',
    title: 'Thinking',
    subtitle: 'The mechanisms behind the framework',
    description: 'These articles explain the conceptual foundations of GENSIYO — not tools, not methodology, but the underlying logic of why the system works the way it does.',
    articles: 'All Articles',
    readMore: 'Read →',
    tools_tag: 'Analysis Tools',
    tools_title: 'Clear thinking requires clear methods.',
    tools_desc: 'Five structured tools for problem analysis. Use them before entering a Sandbox Challenge.',
    tools_sandbox: 'Apply in Sandbox →',
    tools_sandbox_href: '/sandbox',
  },
  de: {
    tag: 'Methode · Denken',
    title: 'Thinking',
    subtitle: 'Die Mechanismen hinter dem Framework',
    description: 'Diese Artikel erklären die konzeptionellen Grundlagen von GENSIYO — keine Werkzeuge, keine Methodik, sondern die zugrunde liegende Logik, warum das System so funktioniert, wie es funktioniert.',
    articles: 'Alle Artikel',
    readMore: 'Lesen →',
    tools_tag: 'Analysewerkzeuge',
    tools_title: 'Klares Denken braucht klare Methoden.',
    tools_desc: 'Fünf strukturierte Werkzeuge für die Problemanalyse. Vor einem Sandbox-Challenge verwenden.',
    tools_sandbox: 'Im Sandbox anwenden →',
    tools_sandbox_href: '/sandbox',
  },
  zh: {
    tag: '方法 · 思维',
    title: 'Thinking',
    subtitle: '框架背后的机制',
    description: '这些文章解释 GENSIYO 的概念基础——不是工具，不是方法论，而是系统为何如此运作的底层逻辑。',
    articles: '全部文章',
    readMore: '阅读 →',
    tools_tag: '分析工具',
    tools_title: '清晰思考，需要清晰的方法。',
    tools_desc: '五个结构化问题分析工具。在进入 Sandbox Challenge 之前使用。',
    tools_sandbox: '在 Sandbox 中应用 →',
    tools_sandbox_href: '/sandbox',
  },
}

// ─── Articles ─────────────────────────────────────────────────────────────────

const articles = [
  {
    id: 'T-01',
    href: '/thinking/cognitive-compounding',
    title: { en: 'The Compounding Mechanism of Cognitive Capital', de: 'Der Zinseszins-Mechanismus des kognitiven Kapitals', zh: '认知资本的复利机制' },
    summary: {
      en: 'Cognitive capital compounds like financial capital — but with one critical difference: the base is not money but the ability to understand and decide.',
      de: 'Kognitives Kapital verzinst sich wie finanzielles Kapital — mit einem entscheidenden Unterschied: Die Basis ist nicht Geld, sondern die Fähigkeit zu verstehen und zu entscheiden.',
      zh: '认知资本像金融资本一样复利增长——但有一个关键区别：基础不是金钱，而是理解和决策的能力。',
    },
    category: { en: 'Cognitive Capital', de: 'Kognitives Kapital', zh: '认知资本' },
  },
  {
    id: 'T-02',
    href: '/thinking/cognitive-resilience',
    title: { en: 'The Resilience Mechanism of Cognitive Capital', de: 'Der Resilienzmechanismus des kognitiven Kapitals', zh: '认知资本的韧性机制' },
    summary: {
      en: 'Resilience is not recovery speed — it is the structural capacity to maintain function under pressure without fundamental compromise.',
      de: 'Resilienz ist nicht Erholungsgeschwindigkeit — es ist die strukturelle Kapazität, unter Druck funktionsfähig zu bleiben ohne grundlegenden Kompromiss.',
      zh: '韧性不是恢复速度——而是在压力下保持功能而不产生根本性妥协的结构性能力。',
    },
    category: { en: 'Cognitive Capital', de: 'Kognitives Kapital', zh: '认知资本' },
  },
  {
    id: 'T-03',
    href: '/thinking/deliberation',
    title: { en: 'Concrete Pathways of Deliberation', de: 'Konkrete Wege der Überlegung', zh: '深思熟虑的具体路径' },
    summary: {
      en: 'Deliberation is not slowness. It is a structured process of expanding the decision space before committing to a path.',
      de: 'Überlegung ist nicht Langsamkeit. Es ist ein strukturierter Prozess der Erweiterung des Entscheidungsraums vor der Festlegung auf einen Weg.',
      zh: '深思熟虑不是缓慢。它是在确定路径之前扩展决策空间的结构性过程。',
    },
    category: { en: 'Decision Architecture', de: 'Entscheidungsarchitektur', zh: '决策架构' },
  },
  {
    id: 'T-04',
    href: '/thinking/execution',
    title: { en: 'A Structural Explanation of Execution Capacity', de: 'Eine strukturelle Erklärung der Ausführungskapazität', zh: '执行力的结构性解释' },
    summary: {
      en: 'Execution failure is rarely a motivation problem. It is almost always a structural problem — a mismatch between decision and available resources.',
      de: 'Ausführungsversagen ist selten ein Motivationsproblem. Es ist fast immer ein strukturelles Problem — eine Diskrepanz zwischen Entscheidung und verfügbaren Ressourcen.',
      zh: '执行失败很少是动机问题。几乎总是结构性问题——决策与可用资源之间的不匹配。',
    },
    category: { en: 'Decision Architecture', de: 'Entscheidungsarchitektur', zh: '决策架构' },
  },
  {
    id: 'T-05',
    href: '/thinking/time-viscosity',
    title: { en: 'μ — Time Viscosity', de: 'μ — Zeitviskosität', zh: 'μ 时间粘度' },
    summary: {
      en: 'Some decisions are easy to reverse. Others harden with time. μ measures how quickly a decision trajectory becomes irreversible.',
      de: 'Manche Entscheidungen sind leicht umkehrbar. Andere verhärten mit der Zeit. μ misst, wie schnell eine Entscheidungstrajektorie irreversibel wird.',
      zh: '有些决策容易撤销。有些随时间硬化。μ 衡量决策轨道变得不可逆的速度。',
    },
    category: { en: 'Gen-Invest', de: 'Gen-Invest', zh: 'Gen-Invest' },
  },
  {
    id: 'T-06',
    href: '/thinking/core-stability',
    title: { en: 'Core Stability — 内核稳定', de: 'Kernstabilität — 内核稳定', zh: '内核稳定' },
    summary: {
      en: 'Core stability is not emotional control. It is the structural condition that allows a system to process pressure without identity collapse.',
      de: 'Kernstabilität ist keine emotionale Kontrolle. Es ist die strukturelle Bedingung, die einem System ermöglicht, Druck ohne Identitätskollaps zu verarbeiten.',
      zh: '内核稳定不是情绪控制。它是允许系统在不产生身份崩溃的情况下处理压力的结构性条件。',
    },
    category: { en: 'Mental Maturity', de: 'Mentale Reife', zh: '心智成熟' },
  },
  {
    id: 'T-07',
    href: '/thinking/trajectory-inertia',
    title: { en: 'Three Layers of Trajectory Inertia', de: 'Drei Schichten der Trajektorientriägheit', zh: '轨道惯性的三层机制' },
    summary: {
      en: 'Why systems continue on failing paths: sunk cost lock-in, institutional path dependency, and cognitive inertia operate simultaneously and reinforce each other.',
      de: 'Warum Systeme auf Versagenspfaden weitermachen: Sunk-Cost-Bindung, institutionelle Pfadabhängigkeit und kognitive Trägheit wirken gleichzeitig und verstärken sich gegenseitig.',
      zh: '为何系统在失败路径上继续：沉没成本锁定、制度路径依赖和认知惯性同时运作并相互强化。',
    },
    category: { en: 'Gen-Invest', de: 'Gen-Invest', zh: 'Gen-Invest' },
  },
  {
    id: 'T-08',
    href: '/thinking/exit-rights',
    title: { en: 'Exit Rights and Irreversible Harm', de: 'Austrittsrechte und irreversibler Schaden', zh: '退出权与不可逆伤害' },
    summary: {
      en: 'The severity of a decision is determined by who bears the cost and whether they can exit. When exit is impossible, governance requirements are highest.',
      de: 'Der Schweregrad einer Entscheidung wird bestimmt durch: wer die Kosten trägt und ob sie austreten können. Wenn Austritt unmöglich ist, sind die Governance-Anforderungen am höchsten.',
      zh: '决策的严重程度由谁承担代价以及他们是否可以退出来决定。当退出不可能时，治理要求最高。',
    },
    category: { en: 'Governance', de: 'Governance', zh: '治理' },
  },
,
  {
    id: 'T-09b',
    href: '/thinking/counterfactual-thinking',
    title: { en: 'Counterfactual Thinking', de: 'Kontrafaktisches Denken', zh: '反事实思考' },
    summary: {
      en: 'Counterfactual thinking is not speculation — it is the structured ability to ask what would have happened under different conditions, and why.',
      de: 'Kontrafaktisches Denken ist keine Spekulation — es ist die strukturierte Fähigkeit zu fragen, was unter anderen Bedingungen passiert wäre und warum.',
      zh: '反事实思考不是推测——而是系统性地追问：在不同条件下会发生什么？为什么？',
    },
    category: { en: 'Decision Architecture', de: 'Entscheidungsarchitektur', zh: '决策架构' },
  },
  {
    id: 'T-10b',
    href: '/thinking/systems-thinking',
    title: { en: 'Systems Thinking', de: 'Systemdenken', zh: '系统思维' },
    summary: {
      en: 'Systems thinking is the ability to see how parts interact to produce emergent behaviours that cannot be understood by analysing components in isolation.',
      de: 'Systemdenken ist die Fähigkeit zu sehen, wie Teile interagieren, um emergente Verhaltensweisen zu erzeugen, die durch isolierte Komponentenanalyse nicht verstanden werden können.',
      zh: '系统思维是看见部分如何相互作用、产生无法通过孤立分析各组件来理解的涌现行为的能力。',
    },
    category: { en: 'Decision Architecture', de: 'Entscheidungsarchitektur', zh: '决策架构' },
  }]

// ─── Tools ────────────────────────────────────────────────────────────────────

const tools = [
  {
    id: 'T-09',
    href: '/thinking/first-principles',
    title: { en: 'First Principles', de: 'Erste Prinzipien', zh: '第一性原理' },
    problem: { en: 'Avoids analogical thinking', de: 'Vermeidet analogisches Denken', zh: '避免类比思维' },
    checklist: {
      en: ['What assumptions am I making?', 'Which constraints are real vs habitual?', 'What can be rebuilt from scratch?'],
      de: ['Welche Annahmen mache ich?', 'Welche Constraints sind real vs gewohnheitsmäßig?', 'Was kann von Grund auf neu aufgebaut werden?'],
      zh: ['我正在做哪些假设？', '哪些约束是真实的，哪些只是习惯？', '什么可以从头重新推导？'],
    },
    color: '#c8a96e',
    sandbox_step: { en: 'Step 2 · Problem Framing', de: 'Step 2 · Problemdefinition', zh: 'Step 2 · 问题界定' },
  },
  {
    id: 'T-10',
    href: '/thinking/assumption-audit',
    title: { en: 'Assumption Audit', de: 'Annahmen-Audit', zh: '假设拆解' },
    problem: { en: 'Surfaces hidden assumptions', de: 'Deckt versteckte Annahmen auf', zh: '发现隐藏假设' },
    checklist: {
      en: ['What must be true for this to work?', 'Which assumptions are uncertain?', 'Which assumptions were inherited, not chosen?'],
      de: ['Was muss wahr sein, damit das funktioniert?', 'Welche Annahmen sind unsicher?', 'Welche Annahmen wurden geerbt, nicht gewählt?'],
      zh: ['这个决策成立的前提是什么？', '哪些假设是不确定的？', '哪些假设是继承来的，而不是主动选择的？'],
    },
    color: '#60a5fa',
    sandbox_step: { en: 'Step 2 + Step 5', de: 'Step 2 + Step 5', zh: 'Step 2 + Step 5' },
  },
  {
    id: 'T-11',
    href: '/thinking/constraint-map',
    title: { en: 'Constraint Map', de: 'Constraint-Karte', zh: '约束识别' },
    problem: { en: 'Clarifies system limits', de: 'Klärt Systemgrenzen', zh: '看清系统限制' },
    checklist: {
      en: ['Which constraints are physically unavoidable?', 'Which constraints are just convention?', 'What becomes possible if habitual constraints are removed?'],
      de: ['Welche Constraints sind physisch unvermeidbar?', 'Welche Constraints sind nur Konvention?', 'Was wird möglich, wenn gewohnheitsmäßige Constraints entfernt werden?'],
      zh: ['哪些约束是物理上不可绕过的？', '哪些约束只是惯例？', '去掉习惯性约束后，什么变成可能？'],
    },
    color: '#34d399',
    sandbox_step: { en: 'Step 3 · System Analysis', de: 'Step 3 · Systemanalyse', zh: 'Step 3 · 系统分析' },
  },
  {
    id: 'T-12',
    href: '/thinking/second-order',
    title: { en: 'Second-Order Effects', de: 'Zweitrangige Effekte', zh: '二阶效应' },
    problem: { en: 'Sees long-term consequences', de: 'Sieht langfristige Konsequenzen', zh: '看长期后果' },
    checklist: {
      en: ['What are the direct effects?', 'What happens next — and then what?', 'Which second-order effect is irreversible?'],
      de: ['Was sind die direkten Effekte?', 'Was passiert als nächstes — und dann?', 'Welcher zweitrangige Effekt ist irreversibel?'],
      zh: ['直接效应是什么？', '然后会发生什么——再然后呢？', '哪个二阶效应是不可逆的？'],
    },
    color: '#a78bfa',
    sandbox_step: { en: 'Step 4 · Concept Design', de: 'Step 4 · Konzeptdesign', zh: 'Step 4 · 概念设计' },
  },
  {
    id: 'T-13',
    href: '/thinking/inversion',
    title: { en: 'Inversion', de: 'Inversion', zh: '逆向推导' },
    problem: { en: 'Prevents systematic errors', de: 'Verhindert systematische Fehler', zh: '避免系统性错误' },
    checklist: {
      en: ['How could this decision fail completely?', 'Which failure modes exist in the current plan?', 'What are the necessary conditions implied by their opposites?'],
      de: ['Wie könnte diese Entscheidung vollständig scheitern?', 'Welche Scheiternsmodi existieren im aktuellen Plan?', 'Was sind die notwendigen Bedingungen, die durch ihre Gegenteile impliziert werden?'],
      zh: ['这个决策怎样会彻底失败？', '当前计划里哪些失败模式已经存在？', '把失败方法反转后，得出的必要条件是什么？'],
    },
    color: '#fbbf24',
    sandbox_step: { en: 'Step 2 + Step 4', de: 'Step 2 + Step 4', zh: 'Step 2 + Step 4' },
  },
]

// ─── Category colors ──────────────────────────────────────────────────────────

const categoryColor: Record<string, string> = {
  'Cognitive Capital':        '#2D6A4F',
  'Kognitives Kapital':       '#2D6A4F',
  '认知资本':                 '#2D6A4F',
  'Decision Architecture':    '#1B3A5C',
  'Entscheidungsarchitektur': '#1B3A5C',
  '决策架构':                 '#1B3A5C',
  'Gen-Invest':               '#4A3260',
  'Mental Maturity':          '#7B5E3A',
  'Mentale Reife':            '#7B5E3A',
  '心智成熟':                 '#7B5E3A',
  'Governance':               '#8B3A3A',
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ThinkingPage() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{
        background: 'var(--gs-navy-deep)',
        paddingTop: '80px',
        paddingBottom: '64px',
      }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)',
            marginBottom: '20px',
          }}>
            {t.tag}
          </div>
          <h1 style={{
            fontFamily: 'var(--gs-font-display)',
            fontSize: 'clamp(48px, 6vw, 80px)',
            fontWeight: 300,
            letterSpacing: '0.04em',
            color: 'var(--gs-warm-white)',
            marginBottom: '16px',
            lineHeight: 1.1,
          }}>
            {t.title}
          </h1>
          <div style={{
            fontFamily: 'var(--gs-font-display)',
            fontSize: 'clamp(18px, 2vw, 24px)',
            fontStyle: 'italic',
            color: 'var(--gs-fog)',
            marginBottom: '24px',
          }}>
            {t.subtitle}
          </div>
          <p style={{
            fontFamily: 'var(--gs-font-ui)',
            fontSize: '15px',
            fontWeight: 300,
            lineHeight: 1.8,
            color: 'rgba(196, 213, 222, 0.7)',
            maxWidth: '640px',
          }}>
            {t.description}
          </p>
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{
        height: '4px',
        background: `linear-gradient(90deg, var(--gs-accent), transparent)`,
        maxWidth: '1320px',
        margin: '0 auto',
      }} />

      {/* ── Articles Grid ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '64px 32px 0' }}>

        <div style={{
          fontFamily: 'var(--gs-font-ui)',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.16em',
          textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)',
          marginBottom: '40px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--gs-rule)',
        }}>
          {t.articles} — {articles.length}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '2px',
        }}>
          {articles.map((article) => {
            const cat = article.category[lang]
            const color = categoryColor[cat] ?? 'var(--gs-navy-mid)'
            return (
              <Link
                key={article.id}
                href={article.href}
                style={{
                  display: 'block',
                  background: 'var(--gs-warm-white)',
                  padding: '32px',
                  textDecoration: 'none',
                  borderLeft: `3px solid ${color}`,
                  transition: 'background 0.2s, transform 0.2s',
                  position: 'relative' as const,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#F0EDE8'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateX(0)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                    letterSpacing: '0.12em', color: 'var(--gs-fog)',
                  }}>{article.id}</span>
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 500,
                    letterSpacing: '0.08em', color, background: `${color}15`,
                    padding: '2px 8px', borderRadius: '3px',
                  }}>{cat}</span>
                </div>
                <h2 style={{
                  fontFamily: 'var(--gs-font-display)', fontSize: '20px', fontWeight: 400,
                  lineHeight: 1.3, color: 'var(--gs-navy-deep)', marginBottom: '12px', letterSpacing: '0.01em',
                }}>{article.title[lang]}</h2>
                <p style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                  lineHeight: 1.7, color: 'var(--gs-slate)', marginBottom: '20px',
                }}>{article.summary[lang]}</p>
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 500,
                  letterSpacing: '0.06em', color,
                }}>{t.readMore}</div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* ── Tools Section ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 32px 80px' }}>

        {/* Section header */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap' as const,
          gap: '16px',
          marginBottom: '48px',
          paddingBottom: '24px',
          borderBottom: '1px solid var(--gs-rule)',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--gs-font-ui)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)',
              marginBottom: '12px',
            }}>
              {t.tools_tag}
            </div>
            <h2 style={{
              fontFamily: 'var(--gs-font-display)',
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 300,
              letterSpacing: '0.02em',
              color: 'var(--gs-navy-deep)',
              lineHeight: 1.2,
            }}>
              {t.tools_title}
            </h2>
            <p style={{
              fontFamily: 'var(--gs-font-ui)',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--gs-slate)',
              marginTop: '10px',
              lineHeight: 1.7,
            }}>
              {t.tools_desc}
            </p>
          </div>
          <Link href={t.tools_sandbox_href} style={{
            fontFamily: 'var(--gs-font-ui)',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: 'var(--gs-accent)',
            textDecoration: 'none',
            border: '1px solid var(--gs-accent)',
            padding: '10px 20px',
            borderRadius: '4px',
            whiteSpace: 'nowrap' as const,
            transition: 'all 0.18s',
            flexShrink: 0,
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--gs-accent)'
            ;(e.currentTarget as HTMLElement).style.color = 'var(--gs-navy-deep)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
            ;(e.currentTarget as HTMLElement).style.color = 'var(--gs-accent)'
          }}
          >
            {t.tools_sandbox}
          </Link>
        </div>

        {/* Tools grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2px',
        }}>
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              style={{
                display: 'block',
                background: 'var(--gs-warm-white)',
                padding: '28px',
                textDecoration: 'none',
                borderLeft: `3px solid ${tool.color}`,
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#F0EDE8'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateX(0)'
              }}
            >
              {/* ID + step tag */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                  letterSpacing: '0.12em', color: 'var(--gs-fog)',
                }}>{tool.id}</span>
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 500,
                  color: tool.color, background: `${tool.color}18`,
                  padding: '2px 8px', borderRadius: '3px', letterSpacing: '0.04em',
                }}>{tool.sandbox_step[lang]}</span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '20px', fontWeight: 400,
                color: 'var(--gs-navy-deep)', marginBottom: '6px', letterSpacing: '0.01em',
              }}>{tool.title[lang]}</h3>

              {/* Problem it solves */}
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 400,
                color: tool.color, marginBottom: '18px', letterSpacing: '0.02em',
              }}>{tool.problem[lang]}</p>

              {/* Checklist */}
              <div style={{ borderTop: `1px solid ${tool.color}22`, paddingTop: '14px' }}>
                {tool.checklist[lang].map((q, qi) => (
                  <div key={qi} style={{
                    display: 'flex', gap: '8px', alignItems: 'flex-start',
                    marginBottom: qi < tool.checklist[lang].length - 1 ? '8px' : 0,
                  }}>
                    <span style={{
                      color: tool.color, fontSize: '11px', flexShrink: 0, marginTop: '2px', fontWeight: 700,
                    }}>?</span>
                    <span style={{
                      fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
                      color: 'var(--gs-slate)', lineHeight: 1.6,
                    }}>{q}</span>
                  </div>
                ))}
              </div>

              {/* Read link */}
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.06em', color: tool.color, marginTop: '16px',
              }}>
                {lang === 'zh' ? '阅读 →' : lang === 'de' ? 'Lesen →' : 'Read →'}
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}

