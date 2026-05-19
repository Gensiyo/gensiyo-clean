// app/connect/page.tsx
'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const content = {
  en: {
    tag: 'Connect',
    title: 'Cognitive Collaboration Laboratory',
    subtitle: 'A Field for Exploration and Sedimentation',
    desc: 'Not a forum. Not a social platform. A space where structural thinking happens through real friction — and where what emerges does not disappear, but sediments into something that can be carried forward.',
    whatTag: 'What This Is',
    whatItems: [
      {
        label: 'Collaborative Cognition',
        desc: 'The quality of collective thinking is not determined by how many ideas are generated, but by whether different cognitive structures can genuinely coordinate. This laboratory is designed for that coordination.',
      },
      {
        label: 'A Growth Space',
        desc: 'You do not need to arrive with cognitive capital. The process of genuine participation — exploring, pushing back, revising — is how it forms.',
      },
      {
        label: 'Not Comfortable. Navigable.',
        desc: 'Real structural inquiry involves discomfort. The laboratory is designed not to eliminate that discomfort, but to make it navigable — so thinking continues rather than retreats.',
      },
    ],
    differentTag: 'Different From Ordinary Discussion',
    differentRows: [
      { left: 'Fast consensus', right: 'Structural alignment' },
      { left: 'More ideas', right: 'Better judgment' },
      { left: 'Agreement', right: 'Shared structural language' },
      { left: 'Output: content', right: 'Output: cognitive sedimentation' },
    ],
    workshopTag: 'Workshop Connection',
    workshopDesc: 'Workshop is a high-density node within this laboratory — where exploration and sedimentation happen in a more structured, time-bounded way.',
    workshopLink: 'Learn about Workshop →',
    noteTag: 'A Note on Participation',
    noteText: 'The free period is not a conversion funnel. It is a window — time for the right people to discover whether this space has value for them. No pressure. No ranking. No scoring.',
    freeLabel: 'Free for the first month',
    ctaLabel: 'Enter the Laboratory',
    ctaHref: '/anmelden',
  },
  de: {
    tag: 'Connect',
    title: 'Kognitives Kollaborationslabor',
    subtitle: 'Ein Feld für Erkundung und Sedimentierung',
    desc: 'Kein Forum. Keine soziale Plattform. Ein Raum, in dem strukturelles Denken durch echte Reibung entsteht — und wo das, was sich zeigt, nicht verschwindet, sondern sich zu etwas sedimentiert, das weitergetragen werden kann.',
    whatTag: 'Was Das Ist',
    whatItems: [
      {
        label: 'Kollaborative Kognition',
        desc: 'Die Qualität kollektiven Denkens wird nicht dadurch bestimmt, wie viele Ideen generiert werden, sondern ob verschiedene kognitive Strukturen wirklich koordinieren können.',
      },
      {
        label: 'Ein Wachstumsraum',
        desc: 'Sie müssen nicht mit kognitivem Kapital ankommen. Der Prozess echter Beteiligung — erkunden, hinterfragen, revidieren — ist wie es sich bildet.',
      },
      {
        label: 'Nicht Komfortabel. Navigierbar.',
        desc: 'Echte strukturelle Untersuchung beinhaltet Unbehagen. Das Labor ist nicht darauf ausgelegt, dieses Unbehagen zu eliminieren, sondern es navigierbar zu machen.',
      },
    ],
    differentTag: 'Anders Als Gewöhnliche Diskussion',
    differentRows: [
      { left: 'Schneller Konsens', right: 'Strukturelle Ausrichtung' },
      { left: 'Mehr Ideen', right: 'Besseres Urteilsvermögen' },
      { left: 'Übereinstimmung', right: 'Gemeinsame Struktursprache' },
      { left: 'Output: Inhalt', right: 'Output: Kognitive Sedimentierung' },
    ],
    workshopTag: 'Workshop-Verbindung',
    workshopDesc: 'Workshop ist ein hochdichter Knoten innerhalb dieses Labors — wo Erkundung und Sedimentierung auf strukturiertere, zeitgebundene Weise stattfinden.',
    workshopLink: 'Mehr über Workshop →',
    noteTag: 'Eine Anmerkung zur Teilnahme',
    noteText: 'Der kostenlose Zeitraum ist kein Konversionstrichter. Es ist ein Fenster — Zeit für die richtigen Menschen, um herauszufinden, ob dieser Raum für sie Wert hat.',
    freeLabel: 'Ersten Monat kostenlos',
    ctaLabel: 'Das Labor betreten',
    ctaHref: '/anmelden',
  },
  zh: {
    tag: 'Connect',
    title: '认知协同实验室',
    subtitle: '一个探索与沉淀的认知场',
    desc: '不是论坛，不是社交平台。这是一个让结构性思考在真实摩擦中发生的空间——在这里浮现出来的东西不会消失，而是沉淀为可以继续生长的结构。',
    whatTag: '这是什么',
    whatItems: [
      {
        label: '协同认知',
        desc: '集体思考的质量，不取决于产生了多少想法，而取决于不同认知结构之间是否能够真正协调。这个实验室为这种协调而设计。',
      },
      {
        label: '成长空间',
        desc: '你不需要带着认知资本进来。真实参与的过程——探索、推敲、修正——本身就是认知资本形成的方式。',
      },
      {
        label: '不是舒适，而是可导航',
        desc: '真实的结构性推敲会带来不适。实验室的设计不是消除这种不适，而是让它可以被承受——让思考继续，而不是退缩。',
      },
    ],
    differentTag: '与普通讨论的区别',
    differentRows: [
      { left: '快速共识', right: '结构性对齐' },
      { left: '更多想法', right: '更好的判断' },
      { left: '达成一致', right: '形成共同结构语言' },
      { left: '输出：内容', right: '输出：认知沉淀' },
    ],
    workshopTag: '与Workshop的关系',
    workshopDesc: 'Workshop 是认知协同实验室中的高密度节点——在这里，探索与沉淀以更结构化、更集中的方式发生。',
    workshopLink: '了解 Workshop →',
    noteTag: '关于参与的说明',
    noteText: '免费期不是转化漏斗，而是一个认识窗口——给真正合适的人时间和机会，发现这个空间对他们是否有价值。没有压力，没有排名，没有评分。',
    freeLabel: '首月免费',
    ctaLabel: '进入实验室',
    ctaHref: '/anmelden',
  },
}

export default function ConnectPage() {
  const { lang } = useLang()
  const t = content[lang] ?? content['en']

  return (
    <div className="gs-page" style={{ background: '#09090f', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: '#0a0f1e', paddingTop: '80px', paddingBottom: '72px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{
            fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: '#c8a96e', marginBottom: '20px',
          }}>
            {t.tag}
          </div>
          <h1 style={{
            fontFamily: 'serif', fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 300, letterSpacing: '0.03em', lineHeight: 1.1,
            color: '#e8e6e0', marginBottom: '16px',
          }}>
            {t.title}
          </h1>
          <p style={{
            fontFamily: 'serif', fontSize: 'clamp(16px, 2vw, 22px)',
            fontStyle: 'italic', color: '#c8a96e', marginBottom: '28px',
            letterSpacing: '0.02em',
          }}>
            {t.subtitle}
          </p>
          <p style={{
            fontFamily: 'sans-serif', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.75)',
            maxWidth: '640px', letterSpacing: '0.01em',
          }}>
            {t.desc}
          </p>
        </div>
      </div>

      <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--gs-accent), transparent)', maxWidth: '1320px', margin: '0 auto' }} />

      {/* ── What this is ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: '#9ca3af', marginBottom: '40px',
        }}>
          {t.whatTag}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {t.whatItems.map((item, i) => (
            <div key={i} style={{
              padding: '36px 28px',
              background: i === 0 ? '#0a0f1e' : '#f5f0eb',
              borderTop: `2px solid ${i === 0 ? '#c8a96e' : '#e5e7eb'}`,
            }}>
              <h3 style={{
                fontFamily: 'serif', fontSize: '20px',
                fontWeight: 400, marginBottom: '14px',
                color: i === 0 ? '#e8e6e0' : '#0a0f1e',
              }}>
                {item.label}
              </h3>
              <p style={{
                fontFamily: 'sans-serif', fontSize: '14px', fontWeight: 300,
                lineHeight: 1.8,
                color: i === 0 ? 'rgba(196,213,222,0.72)' : '#64748b',
              }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Different from ordinary discussion ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: '#9ca3af', marginBottom: '32px',
        }}>
          {t.differentTag}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', maxWidth: '720px' }}>
          {t.differentRows.map((row, i) => (
            <div key={i} style={{ display: 'contents' }}>
              <div style={{
                padding: '16px 24px', background: '#f5f0eb',
                borderLeft: '3px solid var(--gs-rule)',
              }}>
                <span style={{
                  fontFamily: 'sans-serif', fontSize: '13px',
                  fontWeight: 300, color: '#9ca3af',
                  textDecoration: 'line-through',
                }}>
                  {row.left}
                </span>
              </div>
              <div style={{
                padding: '16px 24px', background: '#0a0f1e',
                borderLeft: '3px solid var(--gs-accent)',
              }}>
                <span style={{
                  fontFamily: 'sans-serif', fontSize: '13px',
                  fontWeight: 400, color: '#e8e6e0',
                }}>
                  {row.right}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Workshop connection ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 0' }}>
        <div style={{
          padding: '40px', background: '#0a0f1e',
          borderLeft: '3px solid var(--gs-accent)',
          maxWidth: '720px',
        }}>
          <div style={{
            fontFamily: 'sans-serif', fontSize: '10px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: '#c8a96e', marginBottom: '16px',
          }}>
            {t.workshopTag}
          </div>
          <p style={{
            fontFamily: 'sans-serif', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196,213,222,0.75)', marginBottom: '20px',
          }}>
            {t.workshopDesc}
          </p>
          <Link href="/organizations/workshop" style={{
            fontFamily: 'sans-serif', fontSize: '13px', fontWeight: 500,
            color: '#c8a96e', textDecoration: 'none', letterSpacing: '0.03em',
            transition: 'opacity 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            {t.workshopLink}
          </Link>
        </div>
      </div>

      {/* ── Participation note ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '72px 32px 80px' }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap' as const,
          alignItems: 'flex-start', justifyContent: 'space-between',
          gap: '40px',
        }}>
          <div style={{ maxWidth: '520px' }}>
            <div style={{
              fontFamily: 'sans-serif', fontSize: '10px', fontWeight: 600,
              letterSpacing: '0.16em', textTransform: 'uppercase' as const,
              color: '#9ca3af', marginBottom: '16px',
            }}>
              {t.noteTag}
            </div>
            <p style={{
              fontFamily: 'sans-serif', fontSize: '14px', fontWeight: 300,
              lineHeight: 1.8, color: '#64748b',
            }}>
              {t.noteText}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' as const, alignItems: 'flex-end', gap: '12px' }}>
            <div style={{
              fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase' as const,
              color: '#c8a96e',
            }}>
              {t.freeLabel}
            </div>
            <Link href={t.ctaHref} style={{
              fontFamily: 'sans-serif', fontSize: '14px', fontWeight: 600,
              padding: '14px 36px', background: '#c8a96e',
              color: '#0a0f1e', textDecoration: 'none',
              borderRadius: '8px', letterSpacing: '0.04em',
              transition: 'opacity 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              {t.ctaLabel}
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}

