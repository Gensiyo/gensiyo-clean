// app/gen-invest/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Gen-Invest',
    title: 'Decision Irreversibility Engineering',
    subtitle: 'A framework for understanding what decisions actually cost — before you make them',
    intro: 'Most decision frameworks ask: which option is best? Gen-Invest asks a prior question: which options remain correctable? The two questions produce different choices. Gen-Invest is built on the premise that in complex, uncertain environments, preserving the ability to correct course is often worth more than optimizing the initial choice.',
    layersTitle: 'Three Decision Layers',
    layersDesc: 'Every decision exists at one of three layers, defined by the boundary of its impact — not by organizational size or personal importance.',
    layers: [
      {
        id: 'Micro',
        dot: '#2D6A4F',
        href: '/gen-invest/micro',
        title: 'Micro — Individual',
        subtitle: 'Impact within the decision-maker and direct relationships',
        desc: 'Costs are primarily borne by the decision-maker. Exit options remain available. Governance requirements are advisory — the system self-corrects through personal consequence.',
        examples: ['Career decisions', 'Personal financial choices', 'Relationship commitments'],
      },
      {
        id: 'Meso',
        dot: '#1B3A5C',
        href: '/gen-invest/meso',
        title: 'Meso — Institutional',
        subtitle: 'Impact extends beyond the decision-maker\'s boundary',
        desc: 'Costs are borne by non-participants — employees, customers, suppliers, communities. Exit options are limited. Governance requirements become institutional: fiduciary duty applies.',
        examples: ['Organizational strategy', 'Product decisions affecting users', 'Employment and resource allocation'],
      },
      {
        id: 'Macro',
        dot: '#4A3260',
        href: '/gen-invest/macro',
        title: 'Macro — Systemic',
        subtitle: 'Impact crosses system boundaries',
        desc: 'Costs are borne by those with no exit option — society, future generations, place-defined communities. Governance requirements are theoretically highest. Exit is structurally unavailable.',
        examples: ['Policy decisions', 'Environmental impact', 'Systemic infrastructure'],
      },
    ],
    conceptsTitle: 'Core Concepts',
    conceptsDesc: 'Three variables that make decision irreversibility measurable.',
    concepts: [
      {
        symbol: '\u03A9',
        id: 'Omega',
        href: '/gen-invest/omega',
        title: 'Ω — Future Freedom',
        desc: 'The size of the decision space available at a future point. High Ω means many paths remain open. Low Ω means options have been foreclosed. Decisions that compress Ω are structurally costly even when their immediate expected value is high.',
      },
      {
        symbol: '\u03BC',
        id: 'Mu',
        href: '/gen-invest/mu',
        title: 'μ — Time Viscosity',
        desc: 'The rate at which a decision trajectory becomes irreversible. High μ means the path hardens quickly — commitments accumulate, dependencies form, exit costs rise. Low μ means the path remains correctable longer.',
      },
      {
        symbol: '\u21BA',
        id: 'C',
        href: '/gen-invest/corrigibility',
        title: 'Corrigibility',
        desc: 'The structural capacity of a system to accept correction. A corrigible system can receive new information, update its trajectory, and exit failing paths without identity collapse. Corrigibility is the property that makes μ manageable.',
      },
    ],
    readMore: 'Explore →',
    irmTitle: 'Decision Structure Analysis',
    irmSubtitle: 'Apply the framework to a real decision',
    irmDesc: 'IRM-09 analyses how your decision reshapes future option space. Input six structural variables. Output: Future Freedom, Lock-in Risk, and Fragility.',
    irmCta: 'Open IRM-09 →',
    irmCtaHref: '/gen-invest/irm/irm-09',
    irmHub: 'All IRM modules →',
    irmHubHref: '/gen-invest/irm',
    irmOutputs: [
      { label: 'Future Freedom', color: '#60a5fa' },
      { label: 'Lock-in Risk', color: '#fca5a5' },
      { label: 'Fragility', color: '#34d399' },
    ],
  },
  de: {
    tag: 'Gen-Invest',
    title: 'Entscheidungsirreversibilitäts-Engineering',
    subtitle: 'Ein Framework zum Verstehen, was Entscheidungen wirklich kosten — bevor Sie sie treffen',
    intro: 'Die meisten Entscheidungsframeworks fragen: welche Option ist die beste? Gen-Invest stellt eine vorgelagerte Frage: welche Optionen bleiben korrigierbar? Die beiden Fragen erzeugen unterschiedliche Entscheidungen. Gen-Invest basiert auf der Prämisse, dass in komplexen, unsicheren Umgebungen die Bewahrung der Fähigkeit zur Kurskorrektur oft mehr wert ist als die Optimierung der anfänglichen Wahl.',
    layersTitle: 'Drei Entscheidungsebenen',
    layersDesc: 'Jede Entscheidung existiert auf einer von drei Ebenen, definiert durch die Grenze ihrer Auswirkung — nicht durch Organisationsgröße oder persönliche Bedeutung.',
    layers: [
      {
        id: 'Micro',
        dot: '#2D6A4F',
        href: '/gen-invest/micro',
        title: 'Micro — Individuell',
        subtitle: 'Auswirkung innerhalb des Entscheidungsträgers und direkter Beziehungen',
        desc: 'Kosten werden hauptsächlich vom Entscheidungsträger getragen. Ausstiegsmöglichkeiten bleiben verfügbar. Governance-Anforderungen sind beratend.',
        examples: ['Karriereentscheidungen', 'Persönliche Finanzentscheidungen', 'Beziehungsverpflichtungen'],
      },
      {
        id: 'Meso',
        dot: '#1B3A5C',
        href: '/gen-invest/meso',
        title: 'Meso — Institutionell',
        subtitle: 'Auswirkung erstreckt sich über die Grenze des Entscheidungsträgers hinaus',
        desc: 'Kosten werden von Nicht-Teilnehmern getragen — Mitarbeiter, Kunden, Lieferanten, Gemeinschaften. Governance-Anforderungen werden institutionell: Treuhandpflicht gilt.',
        examples: ['Organisationsstrategie', 'Produktentscheidungen', 'Beschäftigung und Ressourcenzuteilung'],
      },
      {
        id: 'Macro',
        dot: '#4A3260',
        href: '/gen-invest/macro',
        title: 'Macro — Systemisch',
        subtitle: 'Auswirkung überschreitet Systemgrenzen',
        desc: 'Kosten werden von denen ohne Austrittsmöglichkeit getragen — Gesellschaft, zukünftige Generationen. Governance-Anforderungen sind theoretisch am höchsten.',
        examples: ['Politikentscheidungen', 'Umweltauswirkungen', 'Systemische Infrastruktur'],
      },
    ],
    conceptsTitle: 'Kernkonzepte',
    conceptsDesc: 'Drei Variablen, die Entscheidungsirreversibilität messbar machen.',
    concepts: [
      {
        symbol: '\u03A9',
        id: 'Omega',
        href: '/gen-invest/omega',
        title: '\u03A9 — Zukünftige Freiheit',
        desc: 'Die Größe des verfügbaren Entscheidungsraums an einem zukünftigen Punkt. Entscheidungen, die Ω komprimieren, sind strukturell kostspielig, selbst wenn ihr unmittelbarer Erwartungswert hoch ist.',
      },
      {
        symbol: '\u03BC',
        id: 'Mu',
        href: '/gen-invest/mu',
        title: '\u03BC — Zeitviskosität',
        desc: 'Die Rate, mit der eine Entscheidungstrajektorie irreversibel wird. Hohes μ bedeutet, der Pfad verhärtet schnell. Niedriges μ bedeutet, der Pfad bleibt länger korrigierbar.',
      },
      {
        symbol: '\u21BA',
        id: 'C',
        href: '/gen-invest/corrigibility',
        title: 'Korrigierbarkeit',
        desc: 'Die strukturelle Kapazität eines Systems, Korrekturen zu akzeptieren. Korrigierbarkeit ist die Eigenschaft, die μ handhabbar macht.',
      },
    ],
    readMore: 'Erkunden →',
    irmTitle: 'Entscheidungsstruktur-Analyse',
    irmSubtitle: 'Das Framework auf eine echte Entscheidung anwenden',
    irmDesc: 'IRM-09 analysiert, wie deine Entscheidung den zukünftigen Optionsraum verändert. Sechs Strukturvariablen eingeben. Output: Future Freedom, Lock-in Risk und Fragility.',
    irmCta: 'IRM-09 öffnen →',
    irmCtaHref: '/gen-invest/irm/irm-09',
    irmHub: 'Alle IRM-Module →',
    irmHubHref: '/gen-invest/irm',
    irmOutputs: [
      { label: 'Future Freedom', color: '#60a5fa' },
      { label: 'Lock-in Risk', color: '#fca5a5' },
      { label: 'Fragility', color: '#34d399' },
    ],
  },
  zh: {
    tag: 'Gen-Invest',
    title: '决策不可逆性工程',
    subtitle: '一个在做决策之前理解决策实际代价的框架',
    intro: '大多数决策框架问：哪个选项最好？Gen-Invest 问一个更早的问题：哪些选项保持可纠正？这两个问题产生不同的选择。Gen-Invest 建立在一个前提上：在复杂、不确定的环境中，保护纠正路线的能力通常比优化初始选择更有价值。',
    layersTitle: '三个决策层',
    layersDesc: '每个决策存在于三个层中的一个，由其影响边界定义——不是由组织规模或个人重要性定义。',
    layers: [
      {
        id: 'Micro',
        dot: '#2D6A4F',
        href: '/gen-invest/micro',
        title: 'Micro — 个人',
        subtitle: '影响在决策者和直接关系内',
        desc: '代价主要由决策者承担。退出选项保持可用。治理要求是建议性的——系统通过个人后果自我纠正。',
        examples: ['职业决策', '个人财务选择', '关系承诺'],
      },
      {
        id: 'Meso',
        dot: '#1B3A5C',
        href: '/gen-invest/meso',
        title: 'Meso — 制度',
        subtitle: '影响延伸超出决策者边界',
        desc: '代价由非参与者承担——员工、客户、供应商、社区。退出选项有限。治理要求变为制度性的：信托责任适用。',
        examples: ['组织战略', '影响用户的产品决策', '就业和资源分配'],
      },
      {
        id: 'Macro',
        dot: '#4A3260',
        href: '/gen-invest/macro',
        title: 'Macro — 系统',
        subtitle: '影响跨越系统边界',
        desc: '代价由没有退出选项的人承担——社会、未来世代、由地方定义的社区。治理要求理论上最高。退出在结构上不可用。',
        examples: ['政策决策', '环境影响', '系统性基础设施'],
      },
    ],
    conceptsTitle: '核心概念',
    conceptsDesc: '三个使决策不可逆性可测量的变量。',
    concepts: [
      {
        symbol: '\u03A9',
        id: 'Omega',
        href: '/gen-invest/omega',
        title: '\u03A9 — 未来自由',
        desc: '未来某点可用的决策空间大小。高 Ω 意味着许多路径保持开放。低 Ω 意味着选项已被关闭。压缩 Ω 的决策在结构上代价高昂，即使其即时期望值很高。',
      },
      {
        symbol: '\u03BC',
        id: 'Mu',
        href: '/gen-invest/mu',
        title: '\u03BC — 时间粘度',
        desc: '决策轨道变得不可逆的速率。高 μ 意味着路径快速硬化——承诺积累，依赖形成，退出成本上升。低 μ 意味着路径保持可纠正状态更长时间。',
      },
      {
        symbol: '\u21BA',
        id: 'C',
        href: '/gen-invest/corrigibility',
        title: '可纠正性',
        desc: '系统接受纠正的结构性能力。可纠正的系统可以接收新信息、更新轨道并退出失败路径而不产生身份崩溃。可纠正性是使 μ 可管理的属性。',
      },
    ],
    readMore: '探索 →',
    irmTitle: '决策结构分析',
    irmSubtitle: '将框架应用于真实决策',
    irmDesc: 'IRM-09 分析你的决策如何改变未来选择空间。输入六个结构变量，输出：Future Freedom、Lock-in Risk 和 Fragility。',
    irmCta: '打开 IRM-09 →',
    irmCtaHref: '/gen-invest/irm/irm-09',
    irmHub: '所有 IRM 模块 →',
    irmHubHref: '/gen-invest/irm',
    irmOutputs: [
      { label: 'Future Freedom', color: '#60a5fa' },
      { label: 'Lock-in Risk', color: '#fca5a5' },
      { label: 'Fragility', color: '#34d399' },
    ],
  },
}

export default function GenInvestPage() {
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
            fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '32px',
          }}>
            {t.subtitle}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196, 213, 222, 0.75)',
            maxWidth: '680px', letterSpacing: '0.01em',
          }}>
            {t.intro}
          </p>
        </div>
      </div>

      {/* ── Accent ── */}
      <div style={{
        height: '4px',
        background: 'linear-gradient(90deg, #2D6A4F, #1B3A5C, #4A3260, transparent)',
        maxWidth: '1320px', margin: '0 auto',
      }} />

      {/* ── Three Layers ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.layersTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '40px', lineHeight: 1.7,
        }}>
          {t.layersDesc}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2px' }}>
          {t.layers.map((layer) => (
            <Link key={layer.id} href={layer.href} style={{
              display: 'block', padding: '36px 32px',
              background: 'var(--gs-warm-white)',
              borderTop: `4px solid ${layer.dot}`,
              textDecoration: 'none',
              transition: 'background 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#F0EDE8'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--gs-warm-white)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: layer.dot, flexShrink: 0,
                }} />
                <span style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                  letterSpacing: '0.14em', textTransform: 'uppercase' as const,
                  color: layer.dot,
                }}>
                  {layer.id}
                </span>
              </div>
              <h2 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '24px',
                fontWeight: 400, color: 'var(--gs-navy-deep)',
                marginBottom: '8px', lineHeight: 1.2,
              }}>
                {layer.title}
              </h2>
              <p style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '14px',
                fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '16px',
              }}>
                {layer.subtitle}
              </p>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.7, color: 'var(--gs-slate)', marginBottom: '20px',
              }}>
                {layer.desc}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                {layer.examples.map((ex) => (
                  <span key={ex} style={{
                    fontFamily: 'var(--gs-font-ui)', fontSize: '11px',
                    color: layer.dot, background: `${layer.dot}12`,
                    padding: '3px 10px', borderRadius: '3px',
                    letterSpacing: '0.03em',
                  }}>
                    {ex}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Core Concepts ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.conceptsTitle}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '40px', lineHeight: 1.7,
        }}>
          {t.conceptsDesc}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {t.concepts.map((c) => (
            <Link key={c.id} href={c.href} style={{
              display: 'block', padding: '36px 32px',
              background: 'var(--gs-navy-deep)',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--gs-navy)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--gs-navy-deep)')}
            >
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '48px',
                fontWeight: 300, color: 'var(--gs-accent)',
                lineHeight: 1, marginBottom: '20px',
              }}>
                {c.symbol}
              </div>
              <h3 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '22px',
                fontWeight: 400, color: 'var(--gs-warm-white)',
                marginBottom: '14px', lineHeight: 1.2,
              }}>
                {c.title}
              </h3>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.75, color: 'var(--gs-fog)',
                marginBottom: '24px',
              }}>
                {c.desc}
              </p>
              <span style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px',
                fontWeight: 500, color: 'var(--gs-accent)',
                letterSpacing: '0.06em',
              }}>
                {t.readMore}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ── IRM Entry Block ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          background: 'var(--gs-navy-deep)',
          border: '1px solid rgba(200,169,110,0.2)',
          padding: '48px',
          position: 'relative' as const,
          overflow: 'hidden' as const,
        }}>
          {/* Gold top accent */}
          <div style={{
            position: 'absolute' as const, top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--gs-accent), transparent)',
          }} />

          {/* Radial glow */}
          <div style={{
            position: 'absolute' as const, top: '50%', right: '10%',
            transform: 'translateY(-50%)',
            width: '300px', height: '300px',
            background: 'radial-gradient(ellipse, rgba(200,169,110,0.06), transparent 70%)',
            pointerEvents: 'none' as const,
          }} />

          <div style={{ maxWidth: '640px', position: 'relative' as const }}>
            {/* Label */}
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)', marginBottom: '16px',
            }}>
              IRM-09
            </div>

            {/* Title */}
            <h2 style={{
              fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 300, letterSpacing: '0.02em',
              color: 'var(--gs-warm-white)', marginBottom: '8px', lineHeight: 1.2,
            }}>
              {t.irmTitle}
            </h2>
            <p style={{
              fontFamily: 'var(--gs-font-display)', fontSize: '16px',
              fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '20px',
            }}>
              {t.irmSubtitle}
            </p>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
              lineHeight: 1.8, color: 'rgba(196,213,222,0.7)', marginBottom: '28px',
            }}>
              {t.irmDesc}
            </p>

            {/* Output tags */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' as const, marginBottom: '32px' }}>
              {t.irmOutputs.map((o) => (
                <span key={o.label} style={{
                  fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: o.color, background: `${o.color}14`,
                  border: `1px solid ${o.color}33`,
                  padding: '4px 12px', borderRadius: '4px',
                }}>
                  {o.label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' as const, alignItems: 'center' }}>
              <Link href={t.irmCtaHref} style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
                letterSpacing: '0.08em', textDecoration: 'none',
                background: 'var(--gs-accent)', color: 'var(--gs-navy-deep)',
                padding: '12px 28px',
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {t.irmCta}
              </Link>
              <Link href={t.irmHubHref} style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.06em', textDecoration: 'none',
                color: 'var(--gs-fog)',
                border: '1px solid rgba(196,213,222,0.2)',
                padding: '11px 20px',
                transition: 'border-color 0.2s, color 0.2s',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,213,222,0.5)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--gs-warm-white)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(196,213,222,0.2)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--gs-fog)'
                }}
              >
                {t.irmHub}
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}


