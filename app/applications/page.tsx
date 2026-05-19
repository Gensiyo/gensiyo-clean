// app/applications/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Application Projects',
    title: 'GENSIYO Application Projects',
    subtitle: 'A Scientific Navigation Layer for a Complex World',
    desc: 'Helping real participants regain mature participation capacity within complex professional systems. Not replacing professional judgment — providing structural navigation support.',
    methodTag: 'Our Method',
    methodDesc: 'GENSIYO applies a Scientific Navigation approach: continuous observation, structured correlation, dynamic reassessment, interdisciplinary coordination, and route recalculation when reality changes. The goal is not premature certainty. The goal is to reduce disorientation in complex systems.',
    projectsTag: 'Application Projects',
    projects: [
      {
        id: 'gen-health',
        label: 'GEN-Health',
        desc: 'Health GPS — navigating complex healthcare systems without replacing professional judgment. Structured understanding, appointment preparation, longitudinal care-path continuity.',
        href: null,
        status: 'coming',
      },
      {
        id: 'gen-invest',
        label: 'GEN-Invest',
        desc: 'Quiet Structural Compounding — long-term capital navigation based on structural persistence, bottleneck analysis, and reality calibration. Not investment advice. Scientific Navigation applied to capital.',
        href: '/gen-invest',
        status: 'live',
      },
      {
        id: 'trajectory',
        label: 'Trajectory Design',
        desc: 'Career and life-path navigation for the AI era. Not "which job is safe" — but what cognitive capital are you accumulating, and what will it be worth in ten years.',
        href: null,
        status: 'coming',
      },
      {
        id: 'recht',
        label: 'Recht Navigation',
        desc: 'Structural navigation through legal systems and regulatory environments. Coordination across knowledge boundaries — without replacing legal professionals.',
        href: null,
        status: 'coming',
      },
      {
        id: 'steuer',
        label: 'Steuer & Buchhaltung',
        desc: 'Tax and accounting navigation for individuals and organizations operating across complex regulatory environments.',
        href: null,
        status: 'coming',
      },
      {
        id: 'coordination',
        label: 'Coordination & Strategy',
        desc: 'Collaborative cognition for organizations. Judgment quality management — helping teams form shared structural language and navigate complexity together.',
        href: '/organizations',
        status: 'live',
      },
    ],
    liveLabel: 'Available now',
    comingLabel: 'Coming soon',
    noteTag: 'A Note on Scope',
    noteText: 'None of these projects replace doctors, lawyers, financial advisors, or other professionals. GENSIYO provides structural navigation support — helping people understand complex systems well enough to participate meaningfully in decisions that affect them.',
  },
  de: {
    tag: 'Anwendungsprojekte',
    title: 'GENSIYO Anwendungsprojekte',
    subtitle: 'Eine wissenschaftliche Navigationsschicht für eine komplexe Welt',
    desc: 'Menschen helfen, in komplexen Fachsystemen wieder handlungsfähig zu werden. Nicht als Ersatz für professionelles Urteil — sondern als strukturelle Navigationshilfe.',
    methodTag: 'Unsere Methode',
    methodDesc: 'GENSIYO wendet einen wissenschaftlichen Navigationsansatz an: kontinuierliche Beobachtung, strukturierte Korrelation, dynamische Neubewertung, interdisziplinäre Koordination und Routenneuberechnung bei Realitätsveränderungen. Das Ziel ist nicht vorzeitige Gewissheit. Das Ziel ist die Reduktion von Desorientierung in komplexen Systemen.',
    projectsTag: 'Anwendungsprojekte',
    projects: [
      {
        id: 'gen-health',
        label: 'GEN-Health',
        desc: 'Gesundheits-GPS — Navigation komplexer Gesundheitssysteme ohne Ersatz professionellen Urteils.',
        href: null,
        status: 'coming',
      },
      {
        id: 'gen-invest',
        label: 'GEN-Invest',
        desc: 'Langfristige Kapitalnavigation basierend auf struktureller Persistenz, Engpassanalyse und Realitätskalibrierung.',
        href: '/gen-invest',
        status: 'live',
      },
      {
        id: 'trajectory',
        label: 'Trajectory Design',
        desc: 'Lebens- und Karrierenavigation für das KI-Zeitalter. Welches kognitive Kapital akkumulieren Sie, und was wird es in zehn Jahren wert sein?',
        href: null,
        status: 'coming',
      },
      {
        id: 'recht',
        label: 'Recht Navigation',
        desc: 'Strukturelle Navigation durch rechtliche Systeme und regulatorische Umgebungen.',
        href: null,
        status: 'coming',
      },
      {
        id: 'steuer',
        label: 'Steuer & Buchhaltung',
        desc: 'Steuer- und Buchhaltungsnavigation für Einzelpersonen und Organisationen.',
        href: null,
        status: 'coming',
      },
      {
        id: 'coordination',
        label: 'Koordination & Strategie',
        desc: 'Kollaborative Kognition für Organisationen. Urteilsqualitätsmanagement für Teams.',
        href: '/organizations',
        status: 'live',
      },
    ],
    liveLabel: 'Verfügbar',
    comingLabel: 'Demnächst',
    noteTag: 'Hinweis zum Umfang',
    noteText: 'Keines dieser Projekte ersetzt Ärzte, Anwälte, Finanzberater oder andere Fachleute. GENSIYO bietet strukturelle Navigationsunterstützung.',
  },
  zh: {
    tag: '应用项目',
    title: 'GENSIYO 应用项目',
    subtitle: '复杂世界的科学导航层',
    desc: '帮助现实参与者在复杂专业系统中重新拥有成熟参与能力。不是替代专业判断，而是提供结构性导航支持。',
    methodTag: '我们的方法',
    methodDesc: 'GENSIYO 采用科学导航方法：持续观察、结构性关联、动态重新评估、跨学科协调，以及当现实变化时重新规划路线。目标不是过早的确定性，而是减少在复杂系统中的迷失感。',
    projectsTag: '应用项目',
    projects: [
      {
        id: 'gen-health',
        label: 'GEN-Health',
        desc: '健康 GPS——在不替代专业判断的前提下，导航复杂的医疗系统。结构性理解、就诊准备、纵向护理路径连续性。',
        href: null,
        status: 'coming',
      },
      {
        id: 'gen-invest',
        label: 'GEN-Invest',
        desc: '静默结构性复利——基于结构持久性、瓶颈分析和现实校准的长期资本导航。不是投资建议，而是科学导航在资本层的应用。',
        href: '/gen-invest',
        status: 'live',
      },
      {
        id: 'trajectory',
        label: '轨道设计',
        desc: 'AI 时代的职业与人生路径导航。不是"哪个职业安全"，而是：你正在积累什么认知资本，它在十年后值什么？',
        href: null,
        status: 'coming',
      },
      {
        id: 'recht',
        label: 'Recht Navigation',
        desc: '通过法律系统和监管环境的结构性导航。跨知识边界的协调——不替代法律专业人士。',
        href: null,
        status: 'coming',
      },
      {
        id: 'steuer',
        label: 'Steuer & Buchhaltung',
        desc: '面向在复杂监管环境中运营的个人和组织的税务与会计导航。',
        href: null,
        status: 'coming',
      },
      {
        id: 'coordination',
        label: '协调与战略',
        desc: '面向组织的协同认知。判断质量管理——帮助团队形成共同结构语言，共同导航复杂性。',
        href: '/organizations',
        status: 'live',
      },
    ],
    liveLabel: '已上线',
    comingLabel: '即将上线',
    noteTag: '关于范围的说明',
    noteText: '这些项目均不替代医生、律师、财务顾问或其他专业人士。GENSIYO 提供结构性导航支持——帮助人们对影响自己的决策有足够清晰的结构性理解，以便真正参与其中。',
  },
}

export default function ApplicationsPage() {
  const { lang } = useLang()
  const t = content[lang] ?? content['zh']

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
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 300, letterSpacing: '0.03em', lineHeight: 1.1,
            color: '#e8e6e0', marginBottom: '16px',
          }}>
            {t.title}
          </h1>
          <p style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(16px, 2vw, 20px)',
            fontStyle: 'italic', color: 'var(--gs-accent)', marginBottom: '28px',
          }}>
            {t.subtitle}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.75)',
            maxWidth: '680px', letterSpacing: '0.01em',
          }}>
            {t.desc}
          </p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--gs-accent), transparent)', maxWidth: '1320px', margin: '0 auto' }} />

      {/* ── Method ── */}
      <div style={{ background: 'var(--gs-navy-deep)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '56px 32px' }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-fog)', marginBottom: '16px',
          }}>
            {t.methodTag}
          </div>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.72)', maxWidth: '680px',
          }}>
            {t.methodDesc}
          </p>
        </div>
      </div>

      {/* ── Projects grid ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '40px',
        }}>
          {t.projectsTag}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2px' }}>
          {t.projects.map((project) => {
            const isLive = project.status === 'live'
            const inner = (
              <div style={{
                padding: '36px 28px',
                background: isLive ? 'var(--gs-navy-deep)' : 'var(--gs-warm-white)',
                borderTop: `2px solid ${isLive ? 'var(--gs-accent)' : 'var(--gs-rule)'}`,
                height: '100%',
                transition: 'opacity 0.15s',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', marginBottom: '16px',
                }}>
                  <h3 style={{
                    fontFamily: 'var(--gs-font-display)', fontSize: '22px',
                    fontWeight: 400,
                    color: isLive ? '#e8e6e0' : 'var(--gs-navy-deep)',
                  }}>
                    {project.label}
                  </h3>
                  <span style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase' as const,
                    color: isLive ? 'var(--gs-accent)' : 'var(--gs-fog)',
                    background: isLive ? 'rgba(200,169,110,0.1)' : 'rgba(255,255,255,0.06)',
                    padding: '3px 10px', borderRadius: '100px',
                    border: `1px solid ${isLive ? 'rgba(200,169,110,0.3)' : 'rgba(0,0,0,0.1)'}`,
                  }}>
                    {isLive ? t.liveLabel : t.comingLabel}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
                  lineHeight: 1.8,
                  color: isLive ? 'rgba(196,213,222,0.7)' : 'var(--gs-slate)',
                }}>
                  {project.desc}
                </p>
                {isLive && (
                  <div style={{
                    marginTop: '20px',
                    fontFamily: 'var(--gs-font-ui)', fontSize: '12px',
                    fontWeight: 500, color: 'var(--gs-accent)',
                    letterSpacing: '0.03em',
                  }}>
                    →
                  </div>
                )}
              </div>
            )

            return isLive && project.href ? (
              <Link key={project.id} href={project.href} style={{ textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {inner}
              </Link>
            ) : (
              <div key={project.id}>{inner}</div>
            )
          })}
        </div>
      </div>

      {/* ── Note ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px 80px' }}>
        <div style={{
          borderLeft: '3px solid var(--gs-rule)',
          paddingLeft: '24px', maxWidth: '680px',
        }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
            letterSpacing: '0.14em', textTransform: 'uppercase' as const,
            color: 'var(--gs-fog)', marginBottom: '12px',
          }}>
            {t.noteTag}
          </div>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
            lineHeight: 1.8, color: 'var(--gs-slate)',
          }}>
            {t.noteText}
          </p>
        </div>
      </div>

    </div>
  )
}

