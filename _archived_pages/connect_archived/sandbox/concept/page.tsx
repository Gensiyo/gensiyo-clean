// app/connect/sandbox/concept/page.tsx
'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

// ── Types ──────────────────────────────────────────────
interface ConceptState {
  challenge: string
  problemStatement: string
  variables: string[]
  hardConstraints: string[]
  softConstraints: string[]
  conceptName: string
  conceptIdea: string
  conceptWhy: string
  risks: string[]
}

const EMPTY_STATE: ConceptState = {
  challenge: '',
  problemStatement: '',
  variables: [],
  hardConstraints: [],
  softConstraints: [],
  conceptName: '',
  conceptIdea: '',
  conceptWhy: '',
  risks: [],
}

// ── Challenges ─────────────────────────────────────────
const challenges = {
  en: [
    { id: 'made-in-europa', label: 'Made in Europa', context: 'Europe is losing industrial capacity in strategic sectors — energy costs, regulatory burden, and capital flows are accelerating deindustrialization.' },
    { id: 'ai-labor', label: 'AI and Labor Markets', context: 'AI systems are displacing structured cognitive work faster than new roles are being created. Policy responses are lagging the structural transformation.' },
    { id: 'supply-chain', label: 'Global Supply Chain Resilience', context: 'Critical supply chains are highly concentrated in single geographies. Disruption risk is systemic but redundancy is expensive.' },
    { id: 'digital-sovereignty', label: 'Digital Sovereignty', context: 'Governments and organizations depend on infrastructure owned by entities with different interests and jurisdictions.' },
  ],
  de: [
    { id: 'made-in-europa', label: 'Made in Europa', context: 'Europa verliert industrielle Kapazitäten in strategischen Sektoren — Energiekosten, regulatorische Belastung und Kapitalflüsse beschleunigen die Deindustrialisierung.' },
    { id: 'ai-labor', label: 'KI und Arbeitsmärkte', context: 'KI-Systeme verdrängen strukturierte kognitive Arbeit schneller als neue Rollen geschaffen werden. Politische Reaktionen hinken dem strukturellen Wandel hinterher.' },
    { id: 'supply-chain', label: 'Globale Lieferkettenresilienz', context: 'Kritische Lieferketten sind stark in einzelnen Regionen konzentriert. Das Störungsrisiko ist systemisch, aber Redundanz ist teuer.' },
    { id: 'digital-sovereignty', label: 'Digitale Souveränität', context: 'Regierungen und Organisationen sind abhängig von Infrastruktur, die von Einheiten mit anderen Interessen und Rechtsprechungen kontrolliert wird.' },
  ],
  zh: [
    { id: 'made-in-europa', label: 'Made in Europa', context: '欧洲正在战略性行业失去工业产能——能源成本、监管负担和资本流动正在加速去工业化。' },
    { id: 'ai-labor', label: 'AI 与劳动力市场', context: 'AI 系统替代结构化认知工作的速度超过新岗位创造的速度。政策响应落后于结构性转型。' },
    { id: 'supply-chain', label: '全球供应链韧性', context: '关键供应链高度集中在单一地区。干扰风险是系统性的，但冗余成本高昂。' },
    { id: 'digital-sovereignty', label: '数字主权', context: '政府和组织依赖于由具有不同利益和司法管辖权的实体拥有的基础设施。' },
  ],
}

// ── Step labels ────────────────────────────────────────
const steps = {
  en: [
    { n: '01', label: 'Problem Definition', trains: 'c₁ Philosophical Reasoning', prompt: 'Define the real problem in one sentence — not the symptom, not the narrative. What structural condition is actually at stake?', placeholder: 'e.g. Europe is losing industrial competitiveness in strategic sectors due to structural cost asymmetries that policy cannot resolve at speed.' },
    { n: '02', label: 'System Mapping', trains: 'c₅ Problem Decomposition', prompt: 'Which variables shape this problem? List the forces, actors, and conditions that determine outcomes. Aim for the structural level — not events.', placeholder: 'Add a variable...' },
    { n: '03', label: 'Constraint Analysis', trains: 'c₃ Decision Logic', prompt: 'What limits the solution space? Separate hard constraints (cannot be changed) from soft constraints (costly to change but possible).', placeholderHard: 'Add a hard constraint...', placeholderSoft: 'Add a soft constraint...' },
    { n: '04', label: 'Concept Creation', trains: 'c₂ Structured Expression', prompt: 'Propose one strategic concept that addresses the problem within the constraints. Name it. Define its core idea. Explain why it works where simpler approaches fail.', placeholderName: 'Concept name...', placeholderIdea: 'Core idea — what it is and how it works...', placeholderWhy: 'Why this concept succeeds where alternatives fail...' },
    { n: '05', label: 'Counterfactual Analysis', trains: 'c₇ Counterfactual Thinking', prompt: 'Why might this concept fail? Think through the scenarios where your concept produces worse outcomes than the status quo. Be specific.', placeholder: 'Add a risk or failure scenario...' },
    { n: '06', label: 'Strategic Proposal', trains: 'c₆ Forecasting & Planning', prompt: 'Your concept is complete. Review and refine before exporting.' },
  ],
  de: [
    { n: '01', label: 'Problemdefinition', trains: 'c₁ Philosophisches Denken', prompt: 'Definieren Sie das echte Problem in einem Satz — nicht das Symptom, nicht die Erzählung. Welche strukturelle Bedingung steht wirklich auf dem Spiel?', placeholder: 'z.B. Europa verliert an industrieller Wettbewerbsfähigkeit in strategischen Sektoren aufgrund struktureller Kostenasymmetrien...' },
    { n: '02', label: 'System Mapping', trains: 'c₅ Problemzerlegung', prompt: 'Welche Variablen prägen dieses Problem? Listen Sie die Kräfte, Akteure und Bedingungen auf, die Ergebnisse bestimmen.', placeholder: 'Variable hinzufügen...' },
    { n: '03', label: 'Constraint-Analyse', trains: 'c₃ Entscheidungslogik', prompt: 'Was begrenzt den Lösungsraum? Trennen Sie harte Constraints (können nicht geändert werden) von weichen Constraints.', placeholderHard: 'Hartes Constraint hinzufügen...', placeholderSoft: 'Weiches Constraint hinzufügen...' },
    { n: '04', label: 'Concept Building', trains: 'c₂ Strukturierte Expression', prompt: 'Schlagen Sie ein strategisches Konzept vor. Benennen Sie es. Definieren Sie seine Kernidee.', placeholderName: 'Konzeptname...', placeholderIdea: 'Kernidee...', placeholderWhy: 'Warum dieses Konzept gelingt...' },
    { n: '05', label: 'Kontrafaktische Analyse', trains: 'c₇ Kontrafaktisches Denken', prompt: 'Warum könnte dieses Konzept scheitern? Denken Sie durch Szenarien, in denen Ihr Konzept schlechtere Ergebnisse als der Status quo produziert.', placeholder: 'Risiko oder Scheitern-Szenario hinzufügen...' },
    { n: '06', label: 'Strategic Proposal', trains: 'c₆ Prognose & Planung', prompt: 'Ihr Konzept ist fertig. Überprüfen und verfeinern Sie es vor dem Export.' },
  ],
  zh: [
    { n: '01', label: '问题定义', trains: 'c₁ 哲学推理', prompt: '用一句话定义真实问题——不是症状，不是叙事。什么结构性条件实际上处于危险之中？', placeholder: '例：欧洲因政策无法快速解决的结构性成本不对称，正在战略性行业失去工业竞争力。' },
    { n: '02', label: '系统映射', trains: 'c₅ 问题分解', prompt: '哪些变量塑造了这个问题？列出决定结果的力量、参与者和条件。目标是结构层面——而非事件。', placeholder: '添加变量...' },
    { n: '03', label: '约束分析', trains: 'c₃ 决策逻辑', prompt: '什么限制了解决方案空间？将硬约束（无法改变）与软约束（改变代价高但可能）分开。', placeholderHard: '添加硬约束...', placeholderSoft: '添加软约束...' },
    { n: '04', label: '概念构建', trains: 'c₂ 结构化表达', prompt: '提出一个在约束内解决问题的战略概念。命名它。定义其核心思想。解释为什么它在更简单的方法失败的地方有效。', placeholderName: '概念名称...', placeholderIdea: '核心思想——它是什么以及如何运作...', placeholderWhy: '为什么这个概念在替代方案失败的地方能成功...' },
    { n: '05', label: '反事实分析', trains: 'c₇ 反事实思考', prompt: '这个概念为什么可能失败？思考您的概念产生比现状更糟糕结果的场景。要具体。', placeholder: '添加风险或失败场景...' },
    { n: '06', label: '战略提案', trains: 'c₆ 预测与规划', prompt: '您的概念已完成。在导出之前审查并完善。' },
  ],
}

const ui = {
  en: {
    tag: 'Connect · Sandbox · Concept Challenge',
    back: '← Sandbox',
    chooseChallenge: 'Choose a Challenge',
    chooseDesc: 'Select the issue you want to work on. Each challenge trains specific CCV-8 dimensions.',
    context: 'Context',
    startChallenge: 'Start Challenge →',
    next: 'Next →',
    prev: '← Back',
    addItem: 'Add',
    hardConstraints: 'Hard Constraints',
    softConstraints: 'Soft Constraints',
    hardNote: 'Cannot be changed — structural or physical limits',
    softNote: 'Costly to change, but possible given sufficient resources',
    remove: '×',
    complete: 'Complete — View Proposal',
    exportTitle: 'Strategy Concept',
    copyLabel: 'Copy to clipboard',
    copied: 'Copied ✓',
    restart: 'Start new challenge',
    backToSandbox: '← Back to Sandbox',
    stepOf: 'Step',
    of: 'of',
    problemLabel: 'Problem',
    systemLabel: 'System Variables',
    constraintsLabel: 'Constraints',
    conceptLabel: 'Strategic Concept',
    risksLabel: 'Risk Analysis',
    nextStepsLabel: 'Next Steps',
    nextStepsText: 'Refine the concept with stakeholder input · Map implementation sequence · Identify the highest-μ decision point · Define corrigibility mechanisms',
    ccvTrainedLabel: 'CCV-8 Dimensions Trained',
    warningEmpty: 'Please complete this step before continuing.',
    proposalIntro: 'Review your complete concept below.',
  },
  de: {
    tag: 'Connect · Sandbox · Concept Challenge',
    back: '← Sandbox',
    chooseChallenge: 'Challenge auswählen',
    chooseDesc: 'Wählen Sie das Thema, an dem Sie arbeiten möchten.',
    context: 'Kontext',
    startChallenge: 'Challenge starten →',
    next: 'Weiter →',
    prev: '← Zurück',
    addItem: 'Hinzufügen',
    hardConstraints: 'Harte Constraints',
    softConstraints: 'Weiche Constraints',
    hardNote: 'Können nicht geändert werden',
    softNote: 'Kostspielig zu ändern, aber möglich',
    remove: '×',
    complete: 'Abschließen — Vorschlag anzeigen',
    exportTitle: 'Strategy Concept',
    copyLabel: 'In Zwischenablage kopieren',
    copied: 'Kopiert ✓',
    restart: 'Neue Challenge starten',
    backToSandbox: '← Zurück zur Sandbox',
    stepOf: 'Schritt',
    of: 'von',
    problemLabel: 'Problem',
    systemLabel: 'Systemvariablen',
    constraintsLabel: 'Constraints',
    conceptLabel: 'Strategisches Konzept',
    risksLabel: 'Risikoanalyse',
    nextStepsLabel: 'Nächste Schritte',
    nextStepsText: 'Konzept mit Stakeholder-Input verfeinern · Implementierungssequenz kartieren · Höchsten μ-Entscheidungspunkt identifizieren · Korrigierbarheitsmechanismen definieren',
    ccvTrainedLabel: 'Trainierte CCV-8-Dimensionen',
    warningEmpty: 'Bitte schließen Sie diesen Schritt ab.',
    proposalIntro: 'Überprüfen Sie Ihr vollständiges Konzept unten.',
  },
  zh: {
    tag: 'Connect · Sandbox · Concept Challenge',
    back: '← Sandbox',
    chooseChallenge: '选择挑战',
    chooseDesc: '选择您要处理的议题。每个挑战训练特定的 CCV-8 维度。',
    context: '背景',
    startChallenge: '开始挑战 →',
    next: '下一步 →',
    prev: '← 返回',
    addItem: '添加',
    hardConstraints: '硬约束',
    softConstraints: '软约束',
    hardNote: '无法改变——结构或物理限制',
    softNote: '改变代价高，但在足够资源下可能',
    remove: '×',
    complete: '完成——查看提案',
    exportTitle: '战略概念',
    copyLabel: '复制到剪贴板',
    copied: '已复制 ✓',
    restart: '开始新挑战',
    backToSandbox: '← 返回 Sandbox',
    stepOf: '步骤',
    of: '共',
    problemLabel: '问题',
    systemLabel: '系统变量',
    constraintsLabel: '约束条件',
    conceptLabel: '战略概念',
    risksLabel: '风险分析',
    nextStepsLabel: '下一步',
    nextStepsText: '与利益相关者输入完善概念 · 规划实施序列 · 识别最高 μ 决策点 · 定义可纠正性机制',
    ccvTrainedLabel: '训练的 CCV-8 维度',
    warningEmpty: '请在继续之前完成此步骤。',
    proposalIntro: '在下方查看您的完整概念。',
  },
}

// ── Input helpers ──────────────────────────────────────
function ListInput({
  items, onAdd, onRemove, placeholder, color,
}: {
  items: string[]
  onAdd: (v: string) => void
  onRemove: (i: number) => void
  placeholder: string
  color: string
}) {
  const [val, setVal] = useState('')
  function submit() {
    if (val.trim()) { onAdd(val.trim()); setVal('') }
  }
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: '10px',
          padding: '10px 14px', marginBottom: '4px',
          background: `${color}0A`, borderLeft: `2px solid ${color}`,
        }}>
          <span style={{
            flex: 1, fontFamily: 'var(--gs-font-ui)', fontSize: '14px',
            fontWeight: 300, color: 'var(--gs-ink)', lineHeight: 1.5,
          }}>
            {item}
          </span>
          <button onClick={() => onRemove(i)} style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '14px',
            color: 'var(--gs-fog)', background: 'none', border: 'none',
            cursor: 'pointer', flexShrink: 0, lineHeight: 1,
          }}>×</button>
        </div>
      ))}
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder={placeholder}
          style={{
            flex: 1, padding: '10px 14px',
            fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
            color: 'var(--gs-ink)', background: 'var(--gs-warm-white)',
            border: '1px solid var(--gs-rule)', outline: 'none',
            borderRadius: '6px',
          }}
        />
        <button onClick={submit} style={{
          padding: '10px 18px',
          fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 600,
          color: color, background: `${color}12`,
          border: `1px solid ${color}`, borderRadius: '6px',
          cursor: 'pointer', letterSpacing: '0.06em',
          transition: 'background 0.15s',
        }}>+</button>
      </div>
    </div>
  )
}

// ── Main component ─────────────────────────────────────
export default function ConceptPage() {
  const { lang } = useLang()
  const t = ui[lang]
  const stepDefs = steps[lang]
  const challengeList = challenges[lang]

  const [phase, setPhase] = useState<'choose' | 'work' | 'result'>('choose')
  const [selectedChallenge, setSelectedChallenge] = useState<typeof challengeList[0] | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [state, setState] = useState<ConceptState>(EMPTY_STATE)
  const [inputVal, setInputVal] = useState('')
  const [hardInput, setHardInput] = useState('')
  const [softInput, setSoftInput] = useState('')
  const [warning, setWarning] = useState(false)
  const [copied, setCopied] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)

  function scrollTop() {
    topRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function startChallenge() {
    if (!selectedChallenge) return
    setState({ ...EMPTY_STATE, challenge: selectedChallenge.label })
    setCurrentStep(0)
    setPhase('work')
    scrollTop()
  }

  function canAdvance(): boolean {
    switch (currentStep) {
      case 0: return state.problemStatement.trim().length > 10
      case 1: return state.variables.length >= 2
      case 2: return state.hardConstraints.length >= 1 || state.softConstraints.length >= 1
      case 3: return state.conceptName.trim().length > 0 && state.conceptIdea.trim().length > 10
      case 4: return state.risks.length >= 1
      default: return true
    }
  }

  function advance() {
    if (!canAdvance()) { setWarning(true); return }
    setWarning(false)
    if (currentStep < 5) {
      setCurrentStep(s => s + 1)
      scrollTop()
    } else {
      setPhase('result')
      scrollTop()
    }
  }

  function back() {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1)
      scrollTop()
    } else {
      setPhase('choose')
    }
  }

  function restart() {
    setState(EMPTY_STATE)
    setSelectedChallenge(null)
    setCurrentStep(0)
    setPhase('choose')
    scrollTop()
  }

  function buildProposalText(): string {
    const s = state
    const ch = selectedChallenge
    const d = new Date().toISOString().slice(0, 10)
    return `GENSIYO · Strategy Concept
Challenge: ${ch?.label || ''}
Date: ${d}

PROBLEM
${s.problemStatement}

SYSTEM VARIABLES
${s.variables.map(v => `· ${v}`).join('\n')}

CONSTRAINTS
Hard: ${s.hardConstraints.map(c => `· ${c}`).join(' ')}
Soft: ${s.softConstraints.map(c => `· ${c}`).join(' ')}

STRATEGIC CONCEPT — ${s.conceptName}
${s.conceptIdea}

Why it works:
${s.conceptWhy}

RISK ANALYSIS
${s.risks.map(r => `· ${r}`).join('\n')}

NEXT STEPS
· Refine concept with stakeholder input
· Map implementation sequence
· Identify highest-μ decision point
· Define corrigibility mechanisms`
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(buildProposalText()).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const step = stepDefs[currentStep]
  const accentColor = '#2D6A4F'

  // ── CHOOSE PHASE ──────────────────────────────────
  if (phase === 'choose') {
    return (
      <div ref={topRef} className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>
        <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '72px', paddingBottom: '56px' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 32px' }}>
            <Link href="/connect/sandbox" style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
              textDecoration: 'none', letterSpacing: '0.04em', display: 'inline-block', marginBottom: '28px',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-mist)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
            >{t.back}</Link>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)', marginBottom: '14px',
            }}>{t.tag}</div>
            <h1 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 300, color: 'var(--gs-warm-white)', marginBottom: '10px',
            }}>{t.chooseChallenge}</h1>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
              color: 'var(--gs-fog)', lineHeight: 1.7,
            }}>{t.chooseDesc}</p>
          </div>
        </div>

        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '48px 32px 80px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '2px', marginBottom: '32px' }}>
            {challengeList.map(c => {
              const sel = selectedChallenge?.id === c.id
              return (
                <button key={c.id} onClick={() => setSelectedChallenge(c)} style={{
                  display: 'block', textAlign: 'left' as const,
                  padding: '24px 28px', background: sel ? 'var(--gs-navy-deep)' : 'var(--gs-warm-white)',
                  border: 'none', borderLeft: `4px solid ${sel ? accentColor : 'var(--gs-rule)'}`,
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => {
                    if (!sel) {
                      (e.currentTarget as HTMLElement).style.borderColor = accentColor
                      ;(e.currentTarget as HTMLElement).style.background = '#F0EDE8'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!sel) {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--gs-rule)'
                      ;(e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
                    }
                  }}
                >
                  <div style={{
                    fontFamily: 'var(--gs-font-display)', fontSize: '20px',
                    fontWeight: 400, color: sel ? 'var(--gs-warm-white)' : 'var(--gs-navy-deep)',
                    marginBottom: '8px',
                  }}>{c.label}</div>
                  <div style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase' as const,
                    color: sel ? 'var(--gs-accent)' : 'var(--gs-fog)', marginBottom: '8px',
                  }}>{t.context}</div>
                  <p style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                    color: sel ? 'var(--gs-fog)' : 'var(--gs-slate)', lineHeight: 1.6,
                  }}>{c.context}</p>
                </button>
              )
            })}
          </div>

          <button onClick={startChallenge} disabled={!selectedChallenge} style={{
            padding: '14px 36px',
            fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 600,
            background: selectedChallenge ? 'var(--gs-navy-deep)' : 'var(--gs-mist)',
            color: selectedChallenge ? 'var(--gs-warm-white)' : 'var(--gs-fog)',
            border: 'none', borderRadius: '8px', cursor: selectedChallenge ? 'pointer' : 'default',
            letterSpacing: '0.06em', transition: 'background 0.15s',
          }}
            onMouseEnter={e => { if (selectedChallenge) (e.currentTarget.style.background = 'var(--gs-navy)') }}
            onMouseLeave={e => { if (selectedChallenge) (e.currentTarget.style.background = 'var(--gs-navy-deep)') }}
          >{t.startChallenge}</button>
        </div>
      </div>
    )
  }

  // ── RESULT PHASE ──────────────────────────────────
  if (phase === 'result') {
    const s = state
    const allDims = ['c₁', 'c₂', 'c₃', 'c₄', 'c₅', 'c₆', 'c₇', 'c₈']
    const trainedDims = ['c₁', 'c₂', 'c₃', 'c₅', 'c₆', 'c₇']
    const dimColors: Record<string, string> = {
      'c₁': '#2D6A4F', 'c₂': '#2D6A4F',
      'c₃': '#1B3A5C', 'c₄': '#1B3A5C',
      'c₅': '#4A3260', 'c₆': '#4A3260',
      'c₇': '#7B5E3A', 'c₈': '#7B5E3A',
    }
    return (
      <div ref={topRef} className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>
        <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '72px', paddingBottom: '48px' }}>
          <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 32px' }}>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)', marginBottom: '12px',
            }}>{t.tag}</div>
            <h1 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 300, color: 'var(--gs-warm-white)', marginBottom: '8px',
            }}>{t.exportTitle}</h1>
            <p style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '18px',
              fontStyle: 'italic', color: 'var(--gs-accent)',
            }}>{s.conceptName || '—'}</p>
          </div>
        </div>

        <div style={{ height: '3px', background: `linear-gradient(90deg, ${accentColor}, transparent)`, maxWidth: '860px', margin: '0 auto' }} />

        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '48px 32px 80px' }}>

          {/* Proposal sections */}
          {[
            { label: t.problemLabel, content: s.problemStatement },
            { label: t.systemLabel, content: s.variables.map(v => `· ${v}`).join('\n') },
            {
              label: t.constraintsLabel,
              content: [
                s.hardConstraints.length ? `${t.hardConstraints}:\n${s.hardConstraints.map(c => `· ${c}`).join('\n')}` : '',
                s.softConstraints.length ? `${t.softConstraints}:\n${s.softConstraints.map(c => `· ${c}`).join('\n')}` : '',
              ].filter(Boolean).join('\n\n'),
            },
            { label: t.conceptLabel, content: `${s.conceptName}\n\n${s.conceptIdea}${s.conceptWhy ? '\n\n' + s.conceptWhy : ''}` },
            { label: t.risksLabel, content: s.risks.map(r => `· ${r}`).join('\n') },
            { label: t.nextStepsLabel, content: t.nextStepsText },
          ].map((sec, i) => (
            <div key={i} style={{ marginBottom: '32px' }}>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.16em', textTransform: 'uppercase' as const,
                color: accentColor, marginBottom: '10px',
                paddingBottom: '8px', borderBottom: '1px solid var(--gs-rule)',
              }}>{sec.label}</div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
                lineHeight: 1.85, color: 'var(--gs-ink)', whiteSpace: 'pre-line' as const,
              }}>{sec.content}</div>
            </div>
          ))}

          {/* CCV trained */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase' as const,
              color: 'var(--gs-fog)', marginBottom: '12px',
            }}>{t.ccvTrainedLabel}</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' as const }}>
              {allDims.map(d => {
                const active = trainedDims.includes(d)
                const col = dimColors[d]
                return (
                  <span key={d} style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                    padding: '4px 12px', borderRadius: '4px',
                    color: active ? col : 'var(--gs-mist)',
                    background: active ? `${col}15` : 'transparent',
                    border: active ? `1px solid ${col}` : '1px solid var(--gs-rule)',
                    letterSpacing: '0.06em',
                  }}>{d}</span>
                )
              })}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' as const }}>
            <button onClick={copyToClipboard} style={{
              padding: '12px 24px',
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
              background: 'var(--gs-navy-deep)', color: 'var(--gs-warm-white)',
              border: 'none', borderRadius: '8px', cursor: 'pointer',
              letterSpacing: '0.04em', transition: 'background 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}
            >{copied ? t.copied : t.copyLabel}</button>

            <button onClick={restart} style={{
              padding: '12px 24px',
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px',
              background: 'none', color: 'var(--gs-slate)',
              border: '1px solid var(--gs-rule)', borderRadius: '8px', cursor: 'pointer',
              letterSpacing: '0.04em',
            }}>{t.restart}</button>

            <Link href="/connect/sandbox" style={{
              display: 'inline-flex', alignItems: 'center',
              padding: '12px 24px',
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px',
              color: 'var(--gs-fog)', textDecoration: 'none',
              letterSpacing: '0.04em',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-ink)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
            >{t.backToSandbox}</Link>
          </div>
        </div>
      </div>
    )
  }

  // ── WORK PHASE ────────────────────────────────────
  return (
    <div ref={topRef} className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '64px', paddingBottom: '40px' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 32px' }}>
          <button onClick={back} style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px', color: 'var(--gs-fog)',
            background: 'none', border: 'none', cursor: 'pointer',
            letterSpacing: '0.04em', marginBottom: '24px', display: 'block',
          }}>{t.prev}</button>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '6px',
          }}>
            {state.challenge} · {t.stepOf} {currentStep + 1} {t.of} 6
          </div>
          <h1 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(24px, 3.5vw, 40px)',
            fontWeight: 300, color: 'var(--gs-warm-white)', marginBottom: '6px',
          }}>{step.label}</h1>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px',
            color: accentColor, letterSpacing: '0.08em',
          }}>↳ {step.trains}</div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ height: '3px', background: 'var(--gs-mist)' }}>
        <div style={{
          height: '100%',
          width: `${((currentStep + 1) / 6) * 100}%`,
          background: accentColor,
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Step dots */}
      <div style={{
        background: 'var(--gs-warm-white)', borderBottom: '1px solid var(--gs-rule)',
        padding: '12px 32px',
      }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
          {stepDefs.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: i < currentStep ? accentColor : i === currentStep ? 'var(--gs-navy-deep)' : 'transparent',
                border: `2px solid ${i <= currentStep ? (i < currentStep ? accentColor : 'var(--gs-navy-deep)') : 'var(--gs-rule)'}`,
                flexShrink: 0,
              }}>
                {i < currentStep ? (
                  <span style={{ color: '#fff', fontSize: '11px' }}>✓</span>
                ) : (
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                    color: i === currentStep ? 'var(--gs-warm-white)' : 'var(--gs-fog)',
                  }}>{i + 1}</span>
                )}
              </div>
              {i < 5 && <div style={{ width: '20px', height: '1px', background: i < currentStep ? accentColor : 'var(--gs-rule)' }} />}
            </div>
          ))}
          <span style={{
            marginLeft: 'auto',
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', color: 'var(--gs-fog)',
            letterSpacing: '0.04em',
          }}>
            {stepDefs[currentStep].label}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '48px 32px 80px' }}>

        {/* Prompt */}
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          lineHeight: 1.8, color: 'var(--gs-slate)', marginBottom: '32px',
          maxWidth: '640px',
        }}>{step.prompt}</p>

        {/* ── Step 0 — Problem statement ── */}
        {currentStep === 0 && (
          <textarea
            value={state.problemStatement}
            onChange={e => setState(s => ({ ...s, problemStatement: e.target.value }))}
            placeholder={(step as any).placeholder}
            rows={4}
            style={{
              width: '100%', padding: '16px 18px',
              fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
              color: 'var(--gs-ink)', background: 'var(--gs-warm-white)',
              border: `1.5px solid ${state.problemStatement.trim().length > 10 ? accentColor : 'var(--gs-rule)'}`,
              borderRadius: '8px', outline: 'none', resize: 'vertical' as const,
              lineHeight: 1.7,
            }}
          />
        )}

        {/* ── Step 1 — Variables ── */}
        {currentStep === 1 && (
          <ListInput
            items={state.variables}
            onAdd={v => setState(s => ({ ...s, variables: [...s.variables, v] }))}
            onRemove={i => setState(s => ({ ...s, variables: s.variables.filter((_, j) => j !== i) }))}
            placeholder={(step as any).placeholder}
            color={accentColor}
          />
        )}

        {/* ── Step 2 — Constraints ── */}
        {currentStep === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase' as const,
                color: '#8B3A3A', marginBottom: '4px',
              }}>{(step as any).hardConstraints || t.hardConstraints}</div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300,
                color: 'var(--gs-fog)', marginBottom: '12px', lineHeight: 1.5,
              }}>{(step as any).hardNote || t.hardNote}</div>
              <ListInput
                items={state.hardConstraints}
                onAdd={v => setState(s => ({ ...s, hardConstraints: [...s.hardConstraints, v] }))}
                onRemove={i => setState(s => ({ ...s, hardConstraints: s.hardConstraints.filter((_, j) => j !== i) }))}
                placeholder={(step as any).placeholderHard || '...'}
                color="#8B3A3A"
              />
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase' as const,
                color: '#B8860B', marginBottom: '4px',
              }}>{(step as any).softConstraints || t.softConstraints}</div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 300,
                color: 'var(--gs-fog)', marginBottom: '12px', lineHeight: 1.5,
              }}>{(step as any).softNote || t.softNote}</div>
              <ListInput
                items={state.softConstraints}
                onAdd={v => setState(s => ({ ...s, softConstraints: [...s.softConstraints, v] }))}
                onRemove={i => setState(s => ({ ...s, softConstraints: s.softConstraints.filter((_, j) => j !== i) }))}
                placeholder={(step as any).placeholderSoft || '...'}
                color="#B8860B"
              />
            </div>
          </div>
        )}

        {/* ── Step 3 — Concept ── */}
        {currentStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '16px' }}>
            <input
              value={state.conceptName}
              onChange={e => setState(s => ({ ...s, conceptName: e.target.value }))}
              placeholder={(step as any).placeholderName}
              style={{
                padding: '14px 18px',
                fontFamily: 'var(--gs-font-display)', fontSize: '20px', fontWeight: 300,
                color: 'var(--gs-navy-deep)', background: 'var(--gs-warm-white)',
                border: `1.5px solid ${state.conceptName.trim() ? accentColor : 'var(--gs-rule)'}`,
                borderRadius: '8px', outline: 'none', letterSpacing: '0.02em',
              }}
            />
            <textarea
              value={state.conceptIdea}
              onChange={e => setState(s => ({ ...s, conceptIdea: e.target.value }))}
              placeholder={(step as any).placeholderIdea}
              rows={4}
              style={{
                padding: '14px 18px',
                fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
                color: 'var(--gs-ink)', background: 'var(--gs-warm-white)',
                border: `1.5px solid ${state.conceptIdea.trim().length > 10 ? accentColor : 'var(--gs-rule)'}`,
                borderRadius: '8px', outline: 'none', resize: 'vertical' as const,
                lineHeight: 1.7,
              }}
            />
            <textarea
              value={state.conceptWhy}
              onChange={e => setState(s => ({ ...s, conceptWhy: e.target.value }))}
              placeholder={(step as any).placeholderWhy}
              rows={3}
              style={{
                padding: '14px 18px',
                fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
                color: 'var(--gs-ink)', background: 'var(--gs-warm-white)',
                border: '1.5px solid var(--gs-rule)',
                borderRadius: '8px', outline: 'none', resize: 'vertical' as const,
                lineHeight: 1.7,
              }}
            />
          </div>
        )}

        {/* ── Step 4 — Risks ── */}
        {currentStep === 4 && (
          <ListInput
            items={state.risks}
            onAdd={v => setState(s => ({ ...s, risks: [...s.risks, v] }))}
            onRemove={i => setState(s => ({ ...s, risks: s.risks.filter((_, j) => j !== i) }))}
            placeholder={(step as any).placeholder}
            color="#8B3A3A"
          />
        )}

        {/* ── Step 5 — Review ── */}
        {currentStep === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '20px' }}>
            {[
              { label: t.problemLabel, val: state.problemStatement },
              { label: t.systemLabel, val: state.variables.join(' · ') },
              { label: t.constraintsLabel, val: [...state.hardConstraints, ...state.softConstraints].join(' · ') },
              { label: t.conceptLabel, val: `${state.conceptName} — ${state.conceptIdea.slice(0, 120)}${state.conceptIdea.length > 120 ? '…' : ''}` },
              { label: t.risksLabel, val: state.risks.join(' · ') },
            ].map((r, i) => (
              <div key={i} style={{
                padding: '16px 20px', background: 'var(--gs-warm-white)',
                borderLeft: `3px solid ${accentColor}`,
              }}>
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                  letterSpacing: '0.12em', textTransform: 'uppercase' as const,
                  color: accentColor, marginBottom: '6px',
                }}>{r.label}</div>
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                  color: 'var(--gs-ink)', lineHeight: 1.6,
                }}>{r.val || '—'}</div>
              </div>
            ))}
          </div>
        )}

        {/* Warning */}
        {warning && (
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '12px',
            color: '#8B3A3A', marginTop: '16px',
          }}>{t.warningEmpty}</p>
        )}

        {/* Navigation */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: '40px', paddingTop: '24px', borderTop: '1px solid var(--gs-rule)',
        }}>
          <button onClick={back} style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px',
            color: 'var(--gs-slate)', background: 'none',
            border: '1px solid var(--gs-rule)', borderRadius: '6px',
            padding: '10px 20px', cursor: 'pointer', letterSpacing: '0.04em',
          }}>{t.prev}</button>

          <button onClick={advance} style={{
            padding: '12px 28px',
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
            background: 'var(--gs-navy-deep)', color: 'var(--gs-warm-white)',
            border: 'none', borderRadius: '8px', cursor: 'pointer',
            letterSpacing: '0.06em', transition: 'background 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}
          >
            {currentStep === 5 ? t.complete : t.next}
          </button>
        </div>
      </div>
    </div>
  )
}
