// app/connect/sandbox/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Connect · Sandbox',
    title: 'Gen-Sandbox™',
    subtitle: 'Cognitive capability training through structured problem-solving',
    intro: 'Most thinking environments reward speed and confidence. Sandbox rewards structure and honesty. It is a space to practice the kind of thinking that complex decisions actually require — before the stakes are real.',
    philosophy: 'Sandbox is not a test. There are no correct answers. The system evaluates the quality of your reasoning process, not your conclusions.',
    modesTitle: 'Three Modes',
    modes: [
      {
        id: 'concept',
        icon: '◈',
        label: 'Concept Challenge',
        sublabel: 'Individual · 6 structured steps',
        desc: 'Take a complex public or strategic issue. Work through six cognitive stages to produce a 1-page Strategy Concept. Each challenge trains specific CCV-8 dimensions.',
        color: '#2D6A4F',
        href: '/connect/sandbox/concept',
        available: true,
      },
      {
        id: 'simulation',
        icon: '◎',
        label: 'Strategy Simulation',
        sublabel: 'Individual · Scenario-based',
        desc: 'You are placed in a role — policy advisor, founder, analyst. A situation changes. You must respond with structure: identify variables, propose action, defend it.',
        color: '#1B3A5C',
        href: '/connect/sandbox/simulation',
        available: false,
      },
      {
        id: 'collaborative',
        icon: '◉',
        label: 'Collaborative Lab',
        sublabel: 'Team · 4–6 people',
        desc: 'A team builds a strategic concept together. Roles are assigned. The system tracks argument quality, integration of diverse views, and collaborative decision logic.',
        color: '#4A3260',
        href: '/connect/sandbox/collaborative',
        available: false,
      },
    ],
    ccvTitle: 'CCV-8',
    ccvSubtitle: 'Cognitive Capability Vector',
    ccvDesc: 'Every Sandbox exercise maps to a standard set of eight cognitive dimensions. GENSIYO defines CCV-8 as the capability profile underlying high-quality strategic thinking.',
    ccvNote: 'C = (c₁, c₂, c₃, c₄, c₅, c₆, c₇, c₈)',
    ccvDimensions: [
      {
        n: 'c₁', id: 'PR',
        label: 'Philosophical Reasoning',
        zh: '哲学推理',
        core: 'Identify the nature of a problem',
        signals: ['Asks the right questions', 'Understands deep causality', 'Avoids surface explanations'],
        value: 'Strategic insight',
        color: '#2D6A4F',
      },
      {
        n: 'c₂', id: 'SE',
        label: 'Structured Expression',
        zh: '结构化表达',
        core: 'Communicate complex problems clearly',
        signals: ['MECE decomposition', 'Logical frameworks', 'High-density communication'],
        value: 'Management communication',
        color: '#2D6A4F',
      },
      {
        n: 'c₃', id: 'DL',
        label: 'Decision Logic',
        zh: '决策逻辑',
        core: 'Select optimal paths under constraints',
        signals: ['Priority judgment', 'Trade-off analysis', 'Strategic path design'],
        value: 'Strategic decision-making',
        color: '#1B3A5C',
      },
      {
        n: 'c₄', id: 'EI',
        label: 'Evidence Interpretation',
        zh: '证据解释',
        core: 'Identify patterns in data and history',
        signals: ['Data interpretation', 'Historical comparison', 'Trend recognition'],
        value: 'Data-driven decisions',
        color: '#1B3A5C',
      },
      {
        n: 'c₅', id: 'PD',
        label: 'Problem Decomposition',
        zh: '问题分解',
        core: 'Break complex problems into solvable modules',
        signals: ['Multi-dimensional analysis', 'Key variable identification', 'Factor isolation'],
        value: 'Complex problem-solving',
        color: '#4A3260',
      },
      {
        n: 'c₆', id: 'FP',
        label: 'Forecasting & Planning',
        zh: '预测规划',
        core: 'Navigate future uncertainty',
        signals: ['Scenario analysis', 'Risk identification', 'Strategic planning'],
        value: 'Long-term strategy',
        color: '#4A3260',
      },
      {
        n: 'c₇', id: 'CT',
        label: 'Counterfactual Thinking',
        zh: '反事实思考',
        core: 'Understand what different choices produce',
        signals: ['Multi-path reasoning', 'Balanced judgment', 'Avoids single narrative'],
        value: 'Risk management',
        color: '#7B5E3A',
      },
      {
        n: 'c₈', id: 'CF',
        label: 'Collaborative Feedback',
        zh: '协作反馈',
        core: 'Optimize cognition within groups',
        signals: ['Integrates diverse views', 'High-quality discussion', 'Collaborative decisions'],
        value: 'Organizational intelligence',
        color: '#7B5E3A',
      },
    ],
    rolesTitle: 'CCV-8 by Role',
    rolesDesc: 'Organizations seek these eight capabilities. CCV-8 makes the match explicit.',
    roles: [
      { role: 'Strategy Consultant', dims: ['c₁', 'c₃', 'c₆', 'c₇'] },
      { role: 'Product Manager', dims: ['c₂', 'c₃', 'c₅', 'c₈'] },
      { role: 'Data Analyst', dims: ['c₄', 'c₅', 'c₆'] },
      { role: 'CEO / Founder', dims: ['c₁', 'c₃', 'c₆', 'c₇', 'c₈'] },
    ],
    challengesTitle: 'Current Challenges',
    challengesDesc: 'Each challenge is a complex public or strategic issue. Complete one to begin building your cognitive profile.',
    challenges: [
      { id: 'made-in-europa', label: 'Made in Europa', desc: 'Industrial competitiveness, energy costs, and strategic autonomy in European manufacturing.', trains: ['c₁', 'c₃', 'c₅', 'c₆', 'c₇', 'c₂'] },
      { id: 'ai-labor', label: 'AI and Labor Markets', desc: 'Structural displacement, new role creation, and policy responses to AI-driven economic transformation.', trains: ['c₁', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'supply-chain', label: 'Global Supply Chain Resilience', desc: 'Concentration risk, geopolitical dependency, and the cost of redundancy in critical supply chains.', trains: ['c₃', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'digital-sovereignty', label: 'Digital Sovereignty', desc: 'Data governance, platform dependency, and the strategic implications of infrastructure ownership.', trains: ['c₁', 'c₃', 'c₆', 'c₇', 'c₂'] },
    ],
    startLabel: 'Start Challenge →',
    soonLabel: 'Soon',
    back: '← Connect',
  },
  de: {
    tag: 'Connect · Sandbox',
    title: 'Gen-Sandbox™',
    subtitle: 'Kognitive Fähigkeitstraining durch strukturiertes Problemlösen',
    intro: 'Die meisten Denkumgebungen belohnen Geschwindigkeit und Vertrauen. Sandbox belohnt Struktur und Ehrlichkeit. Es ist ein Raum, um die Art des Denkens zu üben, die komplexe Entscheidungen wirklich erfordern — bevor die Einsätze real sind.',
    philosophy: 'Sandbox ist kein Test. Es gibt keine richtigen Antworten. Das System bewertet die Qualität Ihres Denkprozesses, nicht Ihre Schlussfolgerungen.',
    modesTitle: 'Drei Modi',
    modes: [
      {
        id: 'concept',
        icon: '◈',
        label: 'Concept Challenge',
        sublabel: 'Individuell · 6 strukturierte Schritte',
        desc: 'Nehmen Sie ein komplexes öffentliches oder strategisches Thema. Arbeiten Sie durch sechs kognitive Phasen, um ein 1-seitiges Strategy Concept zu erstellen.',
        color: '#2D6A4F',
        href: '/connect/sandbox/concept',
        available: true,
      },
      {
        id: 'simulation',
        icon: '◎',
        label: 'Strategy Simulation',
        sublabel: 'Individuell · Szenariobasiert',
        desc: 'Sie werden in eine Rolle versetzt — Politikberater, Gründer, Analyst. Eine Situation ändert sich. Sie müssen strukturiert reagieren.',
        color: '#1B3A5C',
        href: '/connect/sandbox/simulation',
        available: false,
      },
      {
        id: 'collaborative',
        icon: '◉',
        label: 'Collaborative Lab',
        sublabel: 'Team · 4–6 Personen',
        desc: 'Ein Team entwickelt gemeinsam ein strategisches Konzept. Rollen werden zugewiesen. Das System verfolgt Argumentqualität und kollaborative Entscheidungslogik.',
        color: '#4A3260',
        href: '/connect/sandbox/collaborative',
        available: false,
      },
    ],
    ccvTitle: 'CCV-8',
    ccvSubtitle: 'Cognitive Capability Vector',
    ccvDesc: 'Jede Sandbox-Übung mappt auf einen Standardsatz von acht kognitiven Dimensionen. GENSIYO definiert CCV-8 als das Fähigkeitsprofil, das hochwertiges strategisches Denken unterstützt.',
    ccvNote: 'C = (c₁, c₂, c₃, c₄, c₅, c₆, c₇, c₈)',
    ccvDimensions: [
      { n: 'c₁', id: 'PR', label: 'Philosophical Reasoning', zh: '哲学推理', core: 'Problemwesen identifizieren', signals: ['Stellt die richtigen Fragen', 'Versteht tiefe Kausalität', 'Vermeidet oberflächliche Erklärungen'], value: 'Strategische Einsicht', color: '#2D6A4F' },
      { n: 'c₂', id: 'SE', label: 'Structured Expression', zh: '结构化表达', core: 'Komplexe Probleme klar kommunizieren', signals: ['MECE-Zerlegung', 'Logische Frameworks', 'Hochdichte Kommunikation'], value: 'Management-Kommunikation', color: '#2D6A4F' },
      { n: 'c₃', id: 'DL', label: 'Decision Logic', zh: '决策逻辑', core: 'Optimale Pfade unter Constraints wählen', signals: ['Prioritätsurteil', 'Trade-off-Analyse', 'Strategisches Pfaddesign'], value: 'Strategische Entscheidungsfindung', color: '#1B3A5C' },
      { n: 'c₄', id: 'EI', label: 'Evidence Interpretation', zh: '证据解释', core: 'Muster in Daten und Geschichte identifizieren', signals: ['Dateninterpretation', 'Historischer Vergleich', 'Trenderkennung'], value: 'Datengestützte Entscheidungen', color: '#1B3A5C' },
      { n: 'c₅', id: 'PD', label: 'Problem Decomposition', zh: '问题分解', core: 'Komplexe Probleme in lösbare Module aufteilen', signals: ['Mehrdimensionale Analyse', 'Schlüsselvariablen-Identifikation', 'Faktorenisolation'], value: 'Komplexes Problemlösen', color: '#4A3260' },
      { n: 'c₆', id: 'FP', label: 'Forecasting & Planning', zh: '预测规划', core: 'Zukünftige Unsicherheit navigieren', signals: ['Szenarioanalyse', 'Risikoidentifikation', 'Strategische Planung'], value: 'Langzeitstrategie', color: '#4A3260' },
      { n: 'c₇', id: 'CT', label: 'Counterfactual Thinking', zh: '反事实思考', core: 'Verstehen, was verschiedene Entscheidungen produzieren', signals: ['Mehrpfad-Reasoning', 'Ausgewogenes Urteil', 'Vermeidet Einzel-Narrativ'], value: 'Risikomanagement', color: '#7B5E3A' },
      { n: 'c₈', id: 'CF', label: 'Collaborative Feedback', zh: '协作反馈', core: 'Kognition in Gruppen optimieren', signals: ['Integriert diverse Ansichten', 'Hochwertige Diskussion', 'Kollaborative Entscheidungen'], value: 'Organisationale Intelligenz', color: '#7B5E3A' },
    ],
    rolesTitle: 'CCV-8 nach Rolle',
    rolesDesc: 'Organisationen suchen diese acht Fähigkeiten. CCV-8 macht den Match explizit.',
    roles: [
      { role: 'Strategieberater', dims: ['c₁', 'c₃', 'c₆', 'c₇'] },
      { role: 'Produktmanager', dims: ['c₂', 'c₃', 'c₅', 'c₈'] },
      { role: 'Datenanalyst', dims: ['c₄', 'c₅', 'c₆'] },
      { role: 'CEO / Gründer', dims: ['c₁', 'c₃', 'c₆', 'c₇', 'c₈'] },
    ],
    challengesTitle: 'Aktuelle Challenges',
    challengesDesc: 'Jede Challenge ist ein komplexes öffentliches oder strategisches Thema. Schließen Sie eine ab, um Ihr kognitives Profil aufzubauen.',
    challenges: [
      { id: 'made-in-europa', label: 'Made in Europa', desc: 'Industrielle Wettbewerbsfähigkeit, Energiekosten und strategische Autonomie in der europäischen Fertigung.', trains: ['c₁', 'c₃', 'c₅', 'c₆', 'c₇', 'c₂'] },
      { id: 'ai-labor', label: 'KI und Arbeitsmärkte', desc: 'Strukturelle Verdrängung, neue Rollenschaffung und politische Reaktionen auf KI-getriebenen wirtschaftlichen Wandel.', trains: ['c₁', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'supply-chain', label: 'Globale Lieferkettenresilienz', desc: 'Konzentrationsrisiko, geopolitische Abhängigkeit und die Kosten der Redundanz in kritischen Lieferketten.', trains: ['c₃', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'digital-sovereignty', label: 'Digitale Souveränität', desc: 'Daten-Governance, Plattformabhängigkeit und die strategischen Implikationen des Infrastrukturbesitzes.', trains: ['c₁', 'c₃', 'c₆', 'c₇', 'c₂'] },
    ],
    startLabel: 'Challenge starten →',
    soonLabel: 'Bald',
    back: '← Connect',
  },
  zh: {
    tag: 'Connect · Sandbox',
    title: 'Gen-Sandbox™',
    subtitle: '通过结构化问题解决进行认知能力训练',
    intro: '大多数思维环境奖励速度和自信。Sandbox 奖励结构和诚实。这是一个练习复杂决策实际需要的思维方式的空间——在风险真实之前。',
    philosophy: 'Sandbox 不是测试。没有正确答案。系统评估您推理过程的质量，而非您的结论。',
    modesTitle: '三种模式',
    modes: [
      {
        id: 'concept',
        icon: '◈',
        label: 'Concept Challenge',
        sublabel: '个人 · 6个结构化步骤',
        desc: '选取一个复杂的公共或战略议题。通过六个认知阶段产出1页战略概念。每个挑战训练特定的 CCV-8 维度。',
        color: '#2D6A4F',
        href: '/connect/sandbox/concept',
        available: true,
      },
      {
        id: 'simulation',
        icon: '◎',
        label: 'Strategy Simulation',
        sublabel: '个人 · 情景式',
        desc: '您被置于一个角色中——政策顾问、创始人、分析师。情况发生变化。您必须用结构回应：识别变量、提出行动、为其辩护。',
        color: '#1B3A5C',
        href: '/connect/sandbox/simulation',
        available: false,
      },
      {
        id: 'collaborative',
        icon: '◉',
        label: 'Collaborative Lab',
        sublabel: '团队 · 4–6人',
        desc: '团队共同构建战略概念。角色被分配。系统追踪论点质量、多元观点整合和协作决策逻辑。',
        color: '#4A3260',
        href: '/connect/sandbox/collaborative',
        available: false,
      },
    ],
    ccvTitle: 'CCV-8',
    ccvSubtitle: '认知能力向量',
    ccvDesc: '每个 Sandbox 练习映射到八个认知维度的标准集合。GENSIYO 将 CCV-8 定义为高质量战略思维背后的能力画像。',
    ccvNote: 'C = (c₁, c₂, c₃, c₄, c₅, c₆, c₇, c₈)',
    ccvDimensions: [
      { n: 'c₁', id: 'PR', label: 'Philosophical Reasoning', zh: '哲学推理', core: '识别问题本质', signals: ['提出正确问题', '理解深层因果', '避免表层解释'], value: '战略洞察', color: '#2D6A4F' },
      { n: 'c₂', id: 'SE', label: 'Structured Expression', zh: '结构化表达', core: '清晰表达复杂问题', signals: ['MECE 分解', '逻辑框架', '高密度表达'], value: '管理沟通能力', color: '#2D6A4F' },
      { n: 'c₃', id: 'DL', label: 'Decision Logic', zh: '决策逻辑', core: '在约束条件下选择最优路径', signals: ['优先级判断', 'trade-off 分析', '战略路径设计'], value: '战略决策能力', color: '#1B3A5C' },
      { n: 'c₄', id: 'EI', label: 'Evidence Interpretation', zh: '证据解释', core: '从数据和历史中识别模式', signals: ['数据解释', '历史比较', '识别趋势'], value: '数据驱动决策', color: '#1B3A5C' },
      { n: 'c₅', id: 'PD', label: 'Problem Decomposition', zh: '问题分解', core: '把复杂问题拆解为可解决模块', signals: ['多维分析', '关键变量识别', '因素拆解'], value: '复杂问题解决能力', color: '#4A3260' },
      { n: 'c₆', id: 'FP', label: 'Forecasting & Planning', zh: '预测规划', core: '理解未来不确定性', signals: ['情景分析', '风险识别', '战略规划'], value: '长期战略能力', color: '#4A3260' },
      { n: 'c₇', id: 'CT', label: 'Counterfactual Thinking', zh: '反事实思考', core: '理解"如果不同选择会怎样"', signals: ['多路径推演', '平衡判断', '避免单一叙事'], value: '风险管理能力', color: '#7B5E3A' },
      { n: 'c₈', id: 'CF', label: 'Collaborative Feedback', zh: '协作反馈', core: '在群体中优化认知', signals: ['吸收不同观点', '高质量讨论', '协作决策'], value: '组织智能', color: '#7B5E3A' },
    ],
    rolesTitle: 'CCV-8 按角色',
    rolesDesc: '企业招聘本质上在找这八种能力。CCV-8 使匹配显性化。',
    roles: [
      { role: '战略顾问', dims: ['c₁', 'c₃', 'c₆', 'c₇'] },
      { role: '产品经理', dims: ['c₂', 'c₃', 'c₅', 'c₈'] },
      { role: '数据分析', dims: ['c₄', 'c₅', 'c₆'] },
      { role: 'CEO / Founder', dims: ['c₁', 'c₃', 'c₆', 'c₇', 'c₈'] },
    ],
    challengesTitle: '当前挑战',
    challengesDesc: '每个挑战是一个复杂的公共或战略议题。完成一个，开始构建您的认知画像。',
    challenges: [
      { id: 'made-in-europa', label: 'Made in Europa', desc: '欧洲制造业的产业竞争力、能源成本和战略自主性。', trains: ['c₁', 'c₃', 'c₅', 'c₆', 'c₇', 'c₂'] },
      { id: 'ai-labor', label: 'AI 与劳动力市场', desc: '结构性替代、新角色创造以及对 AI 驱动经济转型的政策响应。', trains: ['c₁', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'supply-chain', label: '全球供应链韧性', desc: '关键供应链中的集中风险、地缘政治依赖和冗余成本。', trains: ['c₃', 'c₄', 'c₅', 'c₆', 'c₇'] },
      { id: 'digital-sovereignty', label: '数字主权', desc: '数据治理、平台依赖以及基础设施所有权的战略含义。', trains: ['c₁', 'c₃', 'c₆', 'c₇', 'c₂'] },
    ],
    startLabel: '开始挑战 →',
    soonLabel: '即将推出',
    back: '← Connect',
  },
}

// ── Component ──────────────────────────────────────────
export default function SandboxPage() {
  const { lang } = useLang()
  const t = content[lang]
  const [hoveredDim, setHoveredDim] = useState<string | null>(null)

  const allDimIds = t.ccvDimensions.map(d => d.n)

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '72px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/connect" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
            textDecoration: 'none', letterSpacing: '0.04em', display: 'inline-block', marginBottom: '28px',
          }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
          >
            {t.back}
          </Link>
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
            maxWidth: '640px', letterSpacing: '0.01em', marginBottom: '20px',
          }}>
            {t.intro}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: '15px',
            fontStyle: 'italic', color: 'var(--gs-accent)',
            borderLeft: '2px solid var(--gs-accent)', paddingLeft: '16px',
            maxWidth: '560px',
          }}>
            {t.philosophy}
          </p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, #2D6A4F, #1B3A5C, #4A3260, transparent)', maxWidth: '1320px', margin: '0 auto' }} />

      {/* ── Three Modes ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '32px',
        }}>
          {t.modesTitle}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2px' }}>
          {t.modes.map(m => (
            <div key={m.id} style={{
              position: 'relative' as const,
              padding: '36px 32px',
              background: m.available ? 'var(--gs-warm-white)' : 'var(--gs-warm-white)',
              borderTop: `4px solid ${m.color}`,
              opacity: m.available ? 1 : 0.6,
            }}>
              {!m.available && (
                <div style={{
                  position: 'absolute' as const, top: '16px', right: '16px',
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px',
                  color: 'var(--gs-fog)', border: '1px solid var(--gs-mist)',
                  borderRadius: '3px', padding: '2px 8px', letterSpacing: '0.08em',
                }}>
                  {t.soonLabel}
                </div>
              )}
              <div style={{
                fontSize: '28px', color: m.color, marginBottom: '16px', lineHeight: 1,
              }}>
                {m.icon}
              </div>
              <h2 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '22px',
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
              {m.available && (
                <Link href={m.href} style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600,
                  color: m.color, textDecoration: 'none', letterSpacing: '0.06em',
                  borderBottom: `1px solid ${m.color}`, paddingBottom: '2px',
                  transition: 'opacity 0.15s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  {t.startLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── CCV-8 Framework ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '80px 32px 0' }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          flexWrap: 'wrap' as const, gap: '16px', marginBottom: '48px',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: 'var(--gs-fog)', marginBottom: '8px',
            }}>
              {t.ccvTitle}
            </div>
            <h2 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(24px, 3vw, 40px)',
              fontWeight: 300, color: 'var(--gs-navy-deep)', marginBottom: '8px',
            }}>
              {t.ccvSubtitle}
            </h2>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
              color: 'var(--gs-slate)', maxWidth: '520px', lineHeight: 1.7,
            }}>
              {t.ccvDesc}
            </p>
          </div>
          <div style={{
            fontFamily: 'var(--gs-font-display)', fontSize: '18px',
            color: 'var(--gs-fog)', letterSpacing: '0.06em', whiteSpace: 'nowrap' as const,
          }}>
            {t.ccvNote}
          </div>
        </div>

        {/* Eight dimensions grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2px', marginBottom: '48px' }}>
          {t.ccvDimensions.map(d => {
            const isHovered = hoveredDim === d.n
            return (
              <div key={d.n}
                onMouseEnter={() => setHoveredDim(d.n)}
                onMouseLeave={() => setHoveredDim(null)}
                style={{
                  padding: '28px 24px',
                  background: isHovered ? d.color : 'var(--gs-warm-white)',
                  borderLeft: `3px solid ${isHovered ? d.color : 'var(--gs-rule)'}`,
                  transition: 'all 0.2s', cursor: 'default',
                }}
              >
                {/* Label row */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '12px' }}>
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 700,
                    letterSpacing: '0.1em', color: isHovered ? 'rgba(255,255,255,0.5)' : d.color,
                  }}>
                    {d.n}
                  </span>
                  <span style={{
                    fontFamily: 'var(--gs-font-display)', fontSize: '16px',
                    fontWeight: 400,
                    color: isHovered ? '#fff' : 'var(--gs-navy-deep)',
                  }}>
                    {d.label}
                  </span>
                </div>

                {/* Chinese label */}
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px',
                  color: isHovered ? 'rgba(255,255,255,0.6)' : 'var(--gs-fog)',
                  marginBottom: '14px', letterSpacing: '0.04em',
                }}>
                  {d.zh}
                </div>

                {/* Core */}
                <p style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 400,
                  color: isHovered ? 'rgba(255,255,255,0.85)' : 'var(--gs-ink)',
                  marginBottom: '14px', lineHeight: 1.5,
                }}>
                  {d.core}
                </p>

                {/* Signals */}
                <div style={{ marginBottom: '16px' }}>
                  {d.signals.map((s, i) => (
                    <div key={i} style={{
                      fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
                      color: isHovered ? 'rgba(255,255,255,0.7)' : 'var(--gs-slate)',
                      lineHeight: 1.6,
                      display: 'flex', gap: '8px', alignItems: 'flex-start',
                    }}>
                      <span style={{ color: isHovered ? 'rgba(255,255,255,0.4)' : d.color, flexShrink: 0 }}>·</span>
                      {s}
                    </div>
                  ))}
                </div>

                {/* Value */}
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                  letterSpacing: '0.12em', textTransform: 'uppercase' as const,
                  color: isHovered ? 'rgba(255,255,255,0.5)' : d.color,
                  borderTop: `1px solid ${isHovered ? 'rgba(255,255,255,0.15)' : 'var(--gs-rule)'}`,
                  paddingTop: '12px',
                }}>
                  ↳ {d.value}
                </div>
              </div>
            )
          })}
        </div>

        {/* Role mapping */}
        <div style={{
          padding: '40px 40px',
          background: 'var(--gs-navy-deep)',
          marginBottom: '0',
        }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '8px',
          }}>
            {t.rolesTitle}
          </div>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
            color: 'var(--gs-fog)', marginBottom: '28px', lineHeight: 1.6,
          }}>
            {t.rolesDesc}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {t.roles.map(r => (
              <div key={r.role}>
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 500,
                  color: 'var(--gs-warm-white)', marginBottom: '10px',
                }}>
                  {r.role}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                  {r.dims.map(dim => {
                    const d = t.ccvDimensions.find(x => x.n === dim)
                    return (
                      <span key={dim} style={{
                        fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                        color: d?.color || 'var(--gs-accent)',
                        background: `${d?.color || 'var(--gs-accent)'}18`,
                        padding: '3px 10px', borderRadius: '3px',
                        letterSpacing: '0.06em',
                      }}>
                        {dim}
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Current Challenges ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.challengesTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '40px', lineHeight: 1.7,
        }}>
          {t.challengesDesc}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2px' }}>
          {t.challenges.map(c => (
            <Link key={c.id}
              href={`/connect/sandbox/concept?challenge=${c.id}`}
              style={{
                display: 'block', padding: '28px 24px',
                background: 'var(--gs-warm-white)',
                borderBottom: '2px solid var(--gs-rule)',
                textDecoration: 'none', transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#F0EDE8'
                ;(e.currentTarget as HTMLElement).style.borderColor = '#2D6A4F'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)'
              }}
            >
              <h3 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '20px',
                fontWeight: 400, color: 'var(--gs-navy-deep)', marginBottom: '10px',
              }}>
                {c.label}
              </h3>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.7, color: 'var(--gs-slate)', marginBottom: '16px',
              }}>
                {c.desc}
              </p>
              {/* CCV dims trained */}
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '5px' }}>
                {c.trains.map(dim => {
                  const d = t.ccvDimensions.find(x => x.n === dim)
                  return (
                    <span key={dim} style={{
                      fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                      color: d?.color || 'var(--gs-accent)',
                      background: `${d?.color || 'var(--gs-accent)'}12`,
                      padding: '2px 8px', borderRadius: '3px',
                      letterSpacing: '0.06em',
                    }}>
                      {dim}
                    </span>
                  )
                })}
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}

