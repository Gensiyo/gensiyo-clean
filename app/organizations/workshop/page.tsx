// app/organizations/workshop/page.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Organizations · Workshop',
    title: 'Decision Infrastructure Workshop',
    subtitle: 'Has your team ever felt like everyone is working hard — but something still cannot align?',
    intro: 'The problem is rarely that the team lacks talent or effort. It is that each person carries a different structural model — different understandings of risk, time horizon, stability, and what counts as a good outcome. The team appears to discuss the same thing while living in different realities. GENSIYO Workshop does not make everyone agree. It helps your team see each other\'s judgment structures for the first time.',

    soulTag: 'The Soul of Workshop',
    soulTitle: 'Collaborative Cognition',
    soulDesc: 'Workshop is a high-density node within the Cognitive Collaboration Laboratory — a place where exploration and sedimentation happen in a more structured way.',
    soulPrinciple: 'What Workshop truly trains is the ability to maintain structural collaborative thinking through complexity and discomfort.',
    soulOutput: 'The real output of a Workshop is not the document. It is the team\'s first experience of staying in structural inquiry through cognitive discomfort. That experience cannot be undone.',
    soulNote: 'Real change comes from within — from inside the team\'s own cognitive structure.',
    soulLayers: [
      { label: 'Layer 0', name: 'Cognitive Safety', desc: 'Not comfort — but the ability to continue structural inquiry through discomfort. We distinguish the person from the structure: not "you are wrong" but "we are using different structural models."' },
      { label: 'Layer 1–2', name: 'Brainstorm & Reflection', desc: 'Open exploration followed by structural examination. What are the hidden assumptions behind these ideas?' },
      { label: 'Layer 3', name: 'Alignment', desc: 'The hardest layer. Do we understand the same word the same way? OrgIRM makes disagreement structural, not personal.' },
      { label: 'Layer 4–5', name: 'Distillation & Coordination', desc: 'Not compromise — but deeper clarity. The team arrives at a shared structural language for the problem.' },
    ],

    modelTitle: 'The Model',
    modelItems: [
      { old: 'Consultant-led discussion', new: 'System-guided thinking' },
      { old: 'Expensive, infrequent sessions', new: 'On-demand, repeatable' },
      { old: 'Unstructured output', new: 'Exportable Strategy Concept' },
      { old: 'Facilitator holds the framework', new: 'Framework is in the system' },
    ],
    stagesTitle: 'Six Stages',
    stagesDesc: 'Every workshop follows the same cognitive structure. The system provides prompts, surfaces blind spots, and assembles the output.',
    stages: [
      { n: '01', label: 'Problem Framing', desc: 'Define the real problem — not the symptom. The system provides templates and challenges vague formulations.', trains: 'Philosophical Reasoning' },
      { n: '02', label: 'System Mapping', desc: 'Identify the variables that shape the problem. The system generates a visual map from team input.', trains: 'Problem Decomposition' },
      { n: '03', label: 'Constraint Analysis', desc: 'Enumerate hard and soft constraints. What cannot be changed? What is assumed but uncertain?', trains: 'Decision Logic' },
      { n: '04', label: 'Concept Building', desc: 'Propose one strategic concept that works within the constraints. Name it. Define its core idea.', trains: 'Structured Expression' },
      { n: '05', label: 'Risk Analysis', desc: 'Why might this concept fail? The system prompts counterfactual scenarios your team may not have considered.', trains: 'Counterfactual Thinking' },
      { n: '06', label: 'Strategic Proposal', desc: 'The system assembles team input into a 1-page exportable Strategy Concept: problem, system, constraints, concept, risks, next steps.', trains: 'Forecasting & Planning' },
    ],
    formatsTitle: 'Workshop Formats',
    formats: [
      { duration: '30 min', label: 'Sprint', desc: 'Stages 1–3. Problem definition and constraint mapping. Ideal for focused pre-decision alignment.' },
      { duration: '60 min', label: 'Standard', desc: 'Stages 1–5. Full analytical cycle without final proposal. Ideal for exploratory strategy sessions.' },
      { duration: '90 min', label: 'Full', desc: 'All 6 stages. Complete Strategy Concept output. Ideal for decision-making sessions with export.' },
    ],
    aiTitle: 'Cognitive Facilitation',
    aiDesc: 'The system monitors the discussion for cognitive blind spots and surfaces prompts when patterns appear.',
    aiPrompts: [
      { type: 'Bias Warning', text: 'Your discussion focuses mainly on internal capabilities. Have you considered external market dynamics?' },
      { type: 'Missing Variable', text: 'You listed cost and technology. Have you considered regulation or talent constraints?' },
      { type: 'Trade-off Reminder', text: 'Every strategy involves trade-offs. What are you willing to sacrifice to make this concept work?' },
    ],
    ctaStart: 'Start a Workshop',
    ctaStartHref: '/organizations/workshop/start',
    ctaContact: 'Discuss facilitated sessions →',
    ctaContactHref: '/contact',
    back: '← Organizations',
  },
  de: {
    tag: 'Organisationen · Workshop',
    title: 'Entscheidungsinfrastruktur-Workshop',
    subtitle: 'Hat Ihr Team das Gefühl, dass alle hart arbeiten — aber etwas lässt sich einfach nicht ausrichten?',
    intro: 'Das Problem ist selten mangelndes Talent. Es ist, dass jede Person ein anderes Strukturmodell trägt — unterschiedliche Risikowahrnehmung, Zeithorizonte, Stabilitätsdefinitionen. Das Team diskutiert scheinbar dasselbe, lebt aber in verschiedenen Realitäten. GENSIYO Workshop hilft Ihrem Team, die Urteilsstrukturen des anderen zum ersten Mal wirklich zu sehen.',

    soulTag: 'Die Seele des Workshops',
    soulTitle: 'Kollaborative Kognition',
    soulDesc: 'Der Workshop ist ein hochdichter Knoten im Kognitiven Kollaborationslabor — ein Ort, an dem Exploration und Sedimentierung strukturierter stattfinden.',
    soulPrinciple: 'Was der Workshop wirklich trainiert, ist die Fähigkeit, strukturiertes kollaboratives Denken durch Komplexität und Unbehagen aufrechtzuerhalten.',
    soulOutput: 'Der echte Output eines Workshops ist nicht das Dokument. Es ist die erste Erfahrung des Teams, in struktureller Untersuchung durch kognitive Unbehagen zu bleiben. Diese Erfahrung kann nicht rückgängig gemacht werden.',
    soulNote: 'Echter Wandel kommt von innen — aus der eigenen kognitiven Struktur des Teams.',
    soulLayers: [
      { label: 'Layer 0', name: 'Kognitive Sicherheit', desc: 'Nicht Komfort — sondern die Fähigkeit, durch Unbehagen hindurch strukturiert zu denken. Wir trennen Person und Struktur: nicht "Sie liegen falsch", sondern "wir verwenden verschiedene Strukturmodelle."' },
      { label: 'Layer 1–2', name: 'Brainstorm & Reflexion', desc: 'Offene Erkundung gefolgt von struktureller Untersuchung. Welche verborgenen Annahmen stecken hinter diesen Ideen?' },
      { label: 'Layer 3', name: 'Alignment', desc: 'Die schwerste Schicht. Verstehen wir dasselbe Wort gleich? OrgIRM macht Meinungsverschiedenheiten strukturell, nicht persönlich.' },
      { label: 'Layer 4–5', name: 'Destillation & Koordination', desc: 'Kein Kompromiss — sondern tiefere Klarheit. Das Team gelangt zu einer gemeinsamen Struktursprache für das Problem.' },
    ],

    modelTitle: 'Das Modell',
    modelItems: [
      { old: 'Beratergeführte Diskussion', new: 'Systemgeführtes Denken' },
      { old: 'Teure, seltene Sessions', new: 'On-Demand, wiederholbar' },
      { old: 'Unstrukturierter Output', new: 'Exportierbares Strategy Concept' },
      { old: 'Moderator hält das Framework', new: 'Framework ist im System' },
    ],
    stagesTitle: 'Sechs Phasen',
    stagesDesc: 'Jeder Workshop folgt derselben kognitiven Struktur. Das System liefert Prompts, deckt blinde Flecken auf und assembliert den Output.',
    stages: [
      { n: '01', label: 'Problem Framing', desc: 'Definieren Sie das echte Problem — nicht das Symptom.', trains: 'Philosophisches Denken' },
      { n: '02', label: 'System Mapping', desc: 'Identifizieren Sie die Variablen, die das Problem prägen.', trains: 'Problemzerlegung' },
      { n: '03', label: 'Constraint-Analyse', desc: 'Zählen Sie harte und weiche Constraints auf.', trains: 'Entscheidungslogik' },
      { n: '04', label: 'Concept Building', desc: 'Schlagen Sie ein strategisches Konzept vor, das innerhalb der Constraints funktioniert.', trains: 'Strukturierte Expression' },
      { n: '05', label: 'Risikoanalyse', desc: 'Warum könnte dieses Konzept scheitern?', trains: 'Kontrafaktisches Denken' },
      { n: '06', label: 'Strategic Proposal', desc: 'Das System assembliert den Team-Input in ein 1-seitiges exportierbares Strategy Concept.', trains: 'Prognose & Planung' },
    ],
    formatsTitle: 'Workshop-Formate',
    formats: [
      { duration: '30 Min', label: 'Sprint', desc: 'Phasen 1–3. Problemdefinition und Constraint-Mapping.' },
      { duration: '60 Min', label: 'Standard', desc: 'Phasen 1–5. Vollständiger analytischer Zyklus ohne finalen Vorschlag.' },
      { duration: '90 Min', label: 'Full', desc: 'Alle 6 Phasen. Vollständiger Strategy Concept Output mit Export.' },
    ],
    aiTitle: 'Kognitive Facilitation',
    aiDesc: 'Das System überwacht die Diskussion auf kognitive blinde Flecken.',
    aiPrompts: [
      { type: 'Bias-Warnung', text: 'Ihre Diskussion konzentriert sich hauptsächlich auf interne Fähigkeiten. Haben Sie externe Marktdynamiken berücksichtigt?' },
      { type: 'Fehlende Variable', text: 'Sie haben Kosten und Technologie aufgelistet. Haben Sie Regulierung oder Talentbeschränkungen berücksichtigt?' },
      { type: 'Trade-off-Erinnerung', text: 'Jede Strategie beinhaltet Trade-offs. Was sind Sie bereit zu opfern?' },
    ],
    ctaStart: 'Workshop starten',
    ctaStartHref: '/organizations/workshop/start',
    ctaContact: 'Moderierte Sessions besprechen →',
    ctaContactHref: '/contact',
    back: '← Organisationen',
  },
  zh: {
    tag: '组织 · 工作坊',
    title: '决策基础设施工作坊',
    subtitle: '你的团队是否曾经感觉，大家都很努力，但就是无法真正对齐？',
    intro: '问题往往不是团队不够聪明，也不是不够努力——而是每个人背后的结构模型不同。对风险的理解不同，对时间尺度的判断不同，对"稳定"的定义不同。于是团队看似在讨论同一件事，实际上活在不同的现实里。GENSIYO Workshop 不是让大家达成一致，而是帮助团队第一次真正看见彼此的判断结构。',

    soulTag: '工作坊的灵魂',
    soulTitle: '协同认知',
    soulDesc: 'Workshop 是认知协同实验室中的高密度节点——在这里，探索与沉淀以更结构化的方式发生。',
    soulPrinciple: 'Workshop 真正训练的，是在复杂性与不适中，仍保持结构性协同能力。',
    soulOutput: '真正的输出不是文档，而是团队第一次在认知不适中保持结构推敲的真实经历。这个经历无法被撤销。',
    soulNote: '真正的变迁来自内部——来自团队内部认知结构的改变。',
    soulLayers: [
      { label: 'Layer 0', name: '认知安全层', desc: '不是让人舒服，而是让人能在不适中继续推敲。区分人和结构：不是"你错了"，而是"我们使用了不同的结构模型"。' },
      { label: 'Layer 1–2', name: '发散与推敲', desc: '开放式探索，随后进行结构性审查。这些想法背后隐藏的假设是什么？' },
      { label: 'Layer 3', name: '判断校准', desc: '最难的层次。我们对同一个词的理解一样吗？OrgIRM 将分歧参数化，使其成为结构问题而非人际问题。' },
      { label: 'Layer 4–5', name: '概念沉淀与协调', desc: '不是妥协，而是更深的清晰。团队最终形成对问题的共同结构性语言。' },
    ],

    modelTitle: '模型对比',
    modelItems: [
      { old: '顾问主导讨论', new: '系统引导思考' },
      { old: '昂贵、低频会议', new: '随需、可重复' },
      { old: '非结构化输出', new: '可导出战略概念' },
      { old: '引导师掌握框架', new: '框架内置于系统' },
    ],
    stagesTitle: '六个阶段',
    stagesDesc: '每个工作坊遵循相同的认知结构。系统提供提示、发现盲点并组装输出。',
    stages: [
      { n: '01', label: '问题定义', desc: '定义真实问题——而非症状。系统提供模板并挑战模糊表述。', trains: '哲学推理' },
      { n: '02', label: '系统映射', desc: '识别塑造问题的变量。系统从团队输入生成可视化系统图。', trains: '问题分解' },
      { n: '03', label: '约束分析', desc: '列举硬约束和软约束。什么不能改变？什么是假设但不确定的？', trains: '决策逻辑' },
      { n: '04', label: '概念构建', desc: '提出一个在约束内有效的战略概念。命名它，定义其核心思想。', trains: '结构化表达' },
      { n: '05', label: '风险分析', desc: '这个概念为什么可能失败？系统提示团队可能未考虑的反事实场景。', trains: '反事实思考' },
      { n: '06', label: '战略提案', desc: '系统将团队输入组装成1页可导出的战略概念：问题、系统、约束、概念、风险、下一步。', trains: '预测与规划' },
    ],
    formatsTitle: '工作坊格式',
    formats: [
      { duration: '30 分钟', label: 'Sprint', desc: '阶段1–3。问题定义和约束映射。适合聚焦的决策前对齐。' },
      { duration: '60 分钟', label: 'Standard', desc: '阶段1–5。完整分析周期，无最终提案。适合探索性战略会议。' },
      { duration: '90 分钟', label: 'Full', desc: '全部6个阶段。完整战略概念输出，含导出。适合决策会议。' },
    ],
    aiTitle: '认知引导机制',
    aiDesc: '系统监控讨论中的认知盲点，当出现模式时提供提示。',
    aiPrompts: [
      { type: '偏见警告', text: '您的讨论主要集中在内部能力上。您是否考虑了外部市场动态？' },
      { type: '缺失变量', text: '您列出了成本和技术。您是否考虑了监管或人才约束？' },
      { type: '权衡提醒', text: '每个战略都涉及权衡。为了让这个概念有效，您愿意牺牲什么？' },
    ],
    ctaStart: '开始工作坊',
    ctaStartHref: '/organizations/workshop/start',
    ctaContact: '讨论引导式会议 →',
    ctaContactHref: '/contact',
    back: '← 组织',
  },
}

export default function WorkshopPage() {
  const { lang } = useLang()
  const t = content[lang]
  const [activePrompt, setActivePrompt] = useState(0)

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '72px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <Link href="/organizations" style={{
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
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(40px, 5vw, 68px)',
            fontWeight: 300, letterSpacing: '0.03em', lineHeight: 1.1,
            color: '#e8e6e0', marginBottom: '20px',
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
            maxWidth: '680px', letterSpacing: '0.01em',
          }}>
            {t.intro}
          </p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--gs-accent), transparent)', maxWidth: '1320px', margin: '0 auto' }} />

      {/* ── Soul of Workshop ── */}
      <div style={{ background: 'var(--gs-navy-deep)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px' }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '16px',
          }}>
            {t.soulTag}
          </div>
          <h2 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(28px, 3vw, 44px)',
            fontWeight: 300, color: '#e8e6e0', marginBottom: '20px', letterSpacing: '0.02em',
          }}>
            {t.soulTitle}
          </h2>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.75)', maxWidth: '640px',
            marginBottom: '16px',
          }}>
            {t.soulDesc}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: '17px', fontStyle: 'italic',
            color: 'var(--gs-fog)', maxWidth: '640px', marginBottom: '40px', lineHeight: 1.7,
          }}>
            {t.soulPrinciple}
          </p>

          {/* Soul layers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2px', marginBottom: '40px' }}>
            {t.soulLayers.map((layer, i) => (
              <div key={i} style={{
                padding: '28px 24px',
                background: 'rgba(255,255,255,0.03)',
                borderTop: '2px solid var(--gs-accent)',
              }}>
                <div style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                  letterSpacing: '0.14em', textTransform: 'uppercase' as const,
                  color: 'var(--gs-accent)', marginBottom: '8px',
                }}>
                  {layer.label}
                </div>
                <div style={{
                  fontFamily: 'var(--gs-font-display)', fontSize: '16px',
                  fontWeight: 400, color: '#e8e6e0', marginBottom: '10px',
                }}>
                  {layer.name}
                </div>
                <p style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                  lineHeight: 1.7, color: 'rgba(196,213,222,0.65)',
                }}>
                  {layer.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Core quote */}
          <div style={{
            borderLeft: '3px solid var(--gs-accent)',
            paddingLeft: '24px', maxWidth: '680px',
          }}>
            <p style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '16px',
              fontStyle: 'italic', lineHeight: 1.8,
              color: 'rgba(196,213,222,0.8)', marginBottom: '12px',
            }}>
              "{t.soulOutput}"
            </p>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 300,
              color: 'var(--gs-fog)', letterSpacing: '0.03em',
            }}>
              — {t.soulNote}
            </p>
          </div>
        </div>
      </div>

      {/* ── Model comparison ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '32px',
        }}>
          {t.modelTitle}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', maxWidth: '800px' }}>
          {t.modelItems.map((item, i) => (
            <div key={i} style={{ display: 'contents' }}>
              <div style={{
                padding: '18px 24px', background: 'var(--gs-warm-white)',
                borderLeft: '3px solid var(--gs-rule)',
              }}>
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                  color: '#6b7280', textDecoration: 'line-through',
                }}>
                  {item.old}
                </span>
              </div>
              <div style={{
                padding: '18px 24px', background: 'var(--gs-navy-deep)',
                borderLeft: '3px solid var(--gs-accent)',
              }}>
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 400,
                  color: '#e8e6e0',
                }}>
                  {item.new}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Six stages ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.stagesTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '40px', lineHeight: 1.7, maxWidth: '600px',
        }}>
          {t.stagesDesc}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {t.stages.map((s, i) => (
            <div key={i} style={{
              padding: '28px 24px', background: 'var(--gs-warm-white)',
              borderTop: `2px solid ${i < 2 ? '#2D6A4F' : i < 4 ? '#1B3A5C' : '#4A3260'}`,
            }}>
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '36px',
                fontWeight: 200, color: 'var(--gs-mist)', lineHeight: 1, marginBottom: '16px',
              }}>
                {s.n}
              </div>
              <h3 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '18px',
                fontWeight: 400, color: 'var(--gs-navy-deep)', marginBottom: '10px',
              }}>
                {s.label}
              </h3>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.7, color: 'var(--gs-slate)', marginBottom: '16px',
              }}>
                {s.desc}
              </p>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.1em', color: 'var(--gs-accent)',
                textTransform: 'uppercase' as const,
              }}>
                ↳ {s.trains}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Formats ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '32px',
        }}>
          {t.formatsTitle}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', maxWidth: '900px' }}>
          {t.formats.map((f, i) => (
            <div key={i} style={{ padding: '28px 24px', background: 'var(--gs-navy-deep)' }}>
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '32px',
                fontWeight: 200, color: 'var(--gs-accent)', marginBottom: '4px',
              }}>
                {f.duration}
              </div>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.12em', color: 'var(--gs-fog)',
                textTransform: 'uppercase' as const, marginBottom: '16px',
              }}>
                {f.label}
              </div>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.7, color: 'rgba(196,213,222,0.7)',
              }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── AI Facilitation ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.aiTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '32px', lineHeight: 1.7, maxWidth: '600px',
        }}>
          {t.aiDesc}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', maxWidth: '900px' }}>
          {t.aiPrompts.map((p, i) => (
            <div key={i}
              onMouseEnter={() => setActivePrompt(i)}
              style={{
                padding: '24px', background: activePrompt === i ? 'var(--gs-navy)' : 'var(--gs-warm-white)',
                borderLeft: `3px solid ${activePrompt === i ? 'var(--gs-accent)' : 'var(--gs-rule)'}`,
                transition: 'all 0.2s', cursor: 'default',
              }}
            >
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase' as const,
                color: activePrompt === i ? 'var(--gs-accent)' : 'var(--gs-fog)',
                marginBottom: '12px',
              }}>
                {p.type}
              </div>
              <p style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '14px',
                fontStyle: 'italic', lineHeight: 1.7,
                color: activePrompt === i ? 'var(--gs-warm-white)' : 'var(--gs-slate)',
              }}>
                "{p.text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          padding: '48px', background: 'var(--gs-navy-deep)', borderRadius: '12px',
          display: 'flex', flexWrap: 'wrap' as const,
          alignItems: 'center', justifyContent: 'space-between', gap: '24px',
        }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '28px',
              fontWeight: 300, color: '#e8e6e0', marginBottom: '8px',
            }}>
              {t.ctaStart}
            </h2>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px',
              fontWeight: 300, color: 'var(--gs-fog)',
            }}>
              30 / 60 / 90 min
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' as const }}>
            <Link href={t.ctaStartHref} style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 600,
              padding: '14px 32px', background: 'var(--gs-accent)',
              color: 'var(--gs-navy-deep)', textDecoration: 'none',
              borderRadius: '8px', letterSpacing: '0.04em', transition: 'opacity 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              {t.ctaStart}
            </Link>
            <Link href={t.ctaContactHref} style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 400,
              padding: '14px 24px', background: 'transparent',
              color: 'var(--gs-fog)', textDecoration: 'none',
              border: '1px solid var(--gs-navy-mid)', borderRadius: '8px',
              letterSpacing: '0.04em', transition: 'color 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gs-warm-white)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gs-fog)')}
            >
              {t.ctaContact}
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}


