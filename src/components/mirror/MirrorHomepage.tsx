"use client";
// src/components/mirror/MirrorHomepage.tsx

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import CockpitMini from "./CockpitMini";

const content = {
  zh: {
    tag: "Mirror",
    title: "Mirror",
    subtitle: "认知状态检查",
    tagline: "Mirror 不评判人——它检查条件。",
    description: "在做出重要决策之前，Mirror 帮你看见正在影响你判断的内在驱动力、外部扭曲和认知状态。这不是心理测试，而是决策前的结构性检查。",
    modules_label: "四个检查模块",
    modules: [
      {
        id: "IRM-01",
        href: "/mirror/irm-01",
        symbol: "∇Φ",
        title: "认知驱动力诊断",
        subtitle: "你在决策时，真正在保护什么？",
        desc: "识别你的决策驱动力类型、压力下的变形模式，以及你对自己驱动力的认知准确度。",
        color: "#60a5fa",
      },
      {
        id: "IRM-02",
        href: "/mirror/irm-02",
        symbol: "Σ",
        title: "知识框架边界",
        subtitle: "你的专业训练让你看见什么，同时让你看不见什么？",
        desc: "识别你的知识结构类型、框架的可迁移性边界，以及你系统性看不见的维度。",
        color: "#a78bfa",
      },
      {
        id: "IRM-03",
        href: "/mirror/irm-03",
        symbol: "●",
        title: "信息处理盲区",
        subtitle: "你如何过滤和整合你看见的信息？",
        desc: "识别你的信息类型偏好、系统性认知偏误风险，以及不确定性下的信息整合策略。",
        color: "#34d399",
      },
      {
        id: "IRM-04",
        href: "/mirror/irm-04",
        symbol: "⊗",
        title: "判断决策模式",
        subtitle: "你在不确定性中，如何最终行动？",
        desc: "识别你的行动触发机制、风险感知结构、不确定性下的行动策略，以及决策后的归因模式。",
        color: "#fbbf24",
      },
    ],
    flow_label: "使用顺序",
    flow_desc: "建议按 IRM-01 → IRM-02 → IRM-03 → IRM-04 顺序完成。每个模块独立，也可以单独使用。",
    irm05_title: "决策风险扫描",
    irm05_badge: "IRM-05",
    irm05_subtitle: "不是你作为决策者是谁——而是这个决策在结构上是什么",
    irm05_desc: "当你面对一个重要的、感觉难以质疑的决策时，IRM-05 扫描它的耦合性、惯性积累、可逆性质量，以及当前激活的认知偏误。",
    irm05_cta: "开始扫描 →",
    irm05_note: "在做出承诺之前使用。约14分钟，20个问题。",
    irm05_badge: "IRM-05",
    irm05_title: "决策风险扫描",
    irm05_subtitle: "不是你作为决策者是谁——而是这个决策在结构上是什么",
    irm05_desc: "当你面对一个重要的、感觉难以质疑的决策时，运行 IRM-05 扫描它的耦合性、惯性积累、可逆性质量，以及当前激活的认知偏误。在做出承诺之前使用。",
    irm05_cta: "开始扫描 →",
    irm09_label: "决策结构分析",
    irm09_desc: "Mirror 检查完成后，用 IRM-09 分析决策的客观结构。",
    irm09_link: "进入 IRM-09 →",
    irm09_href: "/gen-invest/irm/irm-09",
    progress_label: "当前进度",
  },
  en: {
    tag: "Mirror",
    title: "Mirror",
    subtitle: "Cognitive State Check",
    tagline: "Mirror does not judge people — it checks conditions.",
    description: "Before making an important decision, Mirror helps you see the inner drivers, external distortions, and cognitive states that may be influencing your judgment. This is not a psychological test — it is a structural check before commitment.",
    modules_label: "Four Check Modules",
    modules: [
      {
        id: "IRM-01",
        href: "/mirror/irm-01",
        symbol: "∇Φ",
        title: "Decision Driver",
        subtitle: "Identify your dominant inner attractor",
        desc: "What is driving this decision? Fear, desire, identity, or genuine judgment?",
        color: "#60a5fa",
      },
      {
        id: "IRM-02",
        href: "/mirror/irm-02",
        symbol: "Σ",
        title: "Decision Environment",
        subtitle: "Check external distortion",
        desc: "Are you being pushed by external tempo, narratives, or social pressure?",
        color: "#a78bfa",
      },
      {
        id: "IRM-03",
        href: "/mirror/irm-03",
        symbol: "●",
        title: "Cognitive Stability",
        subtitle: "Check core stability",
        desc: "Do you currently have the capacity to carry uncertainty and the space to pause?",
        color: "#34d399",
      },
      {
        id: "IRM-04",
        href: "/mirror/irm-04",
        symbol: "⊗",
        title: "Irreversibility Radar",
        subtitle: "Check commitment lock-in risk",
        desc: "Before committing — define your next step, exit conditions, and next check-in time.",
        color: "#fbbf24",
      },
    ],
    flow_label: "Recommended sequence",
    flow_desc: "Complete in order: IRM-01 → IRM-02 → IRM-03 → IRM-04. Each module is independent and can also be used alone.",
    irm05_title: "Decision Risk Scan",
    irm05_badge: "IRM-05",
    irm05_subtitle: "Not who you are as a decision-maker — what this decision structurally is",
    irm05_desc: "When you face an important decision that feels committed or difficult to question, IRM-05 scans its coupling structure, accumulated inertia, reversibility quality, and currently active cognitive biases.",
    irm05_cta: "Start scan →",
    irm05_note: "Use before making a commitment. ~14 min, 20 questions.",
    irm05_badge: "IRM-05",
    irm05_title: "Decision Risk Scan",
    irm05_subtitle: "Not who you are as a decision-maker — what this decision structurally is",
    irm05_desc: "When you face an important decision that feels committed or difficult to question, IRM-05 scans its coupling structure, accumulated inertia, reversibility quality, and currently active cognitive biases. Use before making a commitment.",
    irm05_cta: "Start scan →",
    irm09_label: "Decision Structure Analysis",
    irm09_desc: "After completing Mirror, use IRM-09 to analyse the objective structure of your decision.",
    irm09_link: "Enter IRM-09 →",
    irm09_href: "/gen-invest/irm/irm-09",
    progress_label: "Current progress",
  },
  de: {
    tag: "Mirror",
    title: "Mirror",
    subtitle: "Kognitiver Zustandscheck",
    tagline: "Mirror beurteilt keine Menschen — es prüft Bedingungen.",
    description: "Vor einer wichtigen Entscheidung hilft Mirror dabei, die inneren Treiber, externen Verzerrungen und kognitiven Zustände zu erkennen, die das Urteilsvermögen beeinflussen könnten. Dies ist kein psychologischer Test — es ist ein struktureller Check vor dem Commitment.",
    modules_label: "Vier Prüfmodule",
    modules: [
      {
        id: "IRM-01",
        href: "/mirror/irm-01",
        symbol: "∇Φ",
        title: "Entscheidungstreiber",
        subtitle: "Dominanten inneren Attraktor identifizieren",
        desc: "Was treibt diese Entscheidung an? Angst, Wunsch, Identität oder echtes Urteil?",
        color: "#60a5fa",
      },
      {
        id: "IRM-02",
        href: "/mirror/irm-02",
        symbol: "Σ",
        title: "Entscheidungsumgebung",
        subtitle: "Externe Verzerrung prüfen",
        desc: "Wird man durch externes Tempo, Narrative oder sozialen Druck getrieben?",
        color: "#a78bfa",
      },
      {
        id: "IRM-03",
        href: "/mirror/irm-03",
        symbol: "●",
        title: "Kognitive Stabilität",
        subtitle: "Kernstabilität prüfen",
        desc: "Besteht aktuell die Kapazität, Unsicherheit zu tragen und innezuhalten?",
        color: "#34d399",
      },
      {
        id: "IRM-04",
        href: "/mirror/irm-04",
        symbol: "⊗",
        title: "Irreversibilitätsradar",
        subtitle: "Commitment-Lock-in-Risiko prüfen",
        desc: "Vor dem Commitment — nächsten Schritt, Ausstiegsbedingungen und nächsten Check-Termin definieren.",
        color: "#fbbf24",
      },
    ],
    flow_label: "Empfohlene Reihenfolge",
    flow_desc: "In Reihenfolge abschließen: IRM-01 → IRM-02 → IRM-03 → IRM-04. Jedes Modul ist unabhängig und kann auch einzeln verwendet werden.",
    irm05_badge: "IRM-05",
    irm05_title: "Entscheidungsrisiko-Scan",
    irm05_subtitle: "Nicht wer Sie als Entscheidungsträger sind — was diese Entscheidung strukturell ist",
    irm05_desc: "IRM-05 scannt Kopplungsstruktur, akkumulierte Trägheit, Reversibilitätsqualität und aktive kognitive Verzerrungen. Vor einer Verpflichtung verwenden.",
    irm05_cta: "Scan starten →",
    irm09_label: "Entscheidungsstruktur-Analyse",
    irm09_desc: "Nach dem Mirror mit IRM-09 die objektive Struktur der Entscheidung analysieren.",
    irm09_link: "IRM-09 betreten →",
    irm09_href: "/gen-invest/irm/irm-09",
    progress_label: "Aktueller Fortschritt",
  },
} as const;

export default function MirrorHomepage() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <div className="gs-page" style={{ background: 'var(--gs-paper)', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{ background: 'var(--gs-navy-deep)', paddingTop: '80px', paddingBottom: '64px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px' }}>
          <div style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
            letterSpacing: '0.16em', textTransform: 'uppercase' as const,
            color: 'var(--gs-accent)', marginBottom: '20px',
          }}>
            {t.tag}
          </div>
          <h1 style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(48px, 6vw, 80px)',
            fontWeight: 300, letterSpacing: '0.04em', color: 'var(--gs-warm-white)',
            marginBottom: '16px', lineHeight: 1.1,
          }}>
            {t.title}
          </h1>
          <div style={{
            fontFamily: 'var(--gs-font-display)', fontSize: 'clamp(18px, 2vw, 24px)',
            fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '20px',
          }}>
            {t.subtitle}
          </div>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 500,
            color: 'var(--gs-accent)', marginBottom: '16px', letterSpacing: '0.04em',
          }}>
            {t.tagline}
          </p>
          <p style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '15px', fontWeight: 300,
            lineHeight: 1.8, color: 'rgba(196, 213, 222, 0.7)', maxWidth: '640px',
          }}>
            {t.description}
          </p>
        </div>
      </div>

      {/* ── Accent ── */}
      <div style={{
        height: '4px',
        background: 'linear-gradient(90deg, #60a5fa, #a78bfa, #34d399, #fbbf24, transparent)',
        maxWidth: '1320px', margin: '0 auto',
      }} />

      {/* ── Progress ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '32px 32px 0' }}>
        <div style={{
          background: 'var(--gs-warm-white)', padding: '20px 28px',
          display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' as const,
        }}>
          <span style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
            letterSpacing: '0.14em', textTransform: 'uppercase' as const,
            color: 'var(--gs-fog)',
          }}>
            {t.progress_label}
          </span>
          <CockpitMini />
        </div>
      </div>

      {/* ── Four Modules ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 0' }}>
        <div style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '11px', fontWeight: 600,
          letterSpacing: '0.16em', textTransform: 'uppercase' as const,
          color: 'var(--gs-fog)', marginBottom: '12px',
        }}>
          {t.modules_label}
        </div>
        <p style={{
          fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
          color: 'var(--gs-slate)', marginBottom: '32px', lineHeight: 1.7, maxWidth: '600px',
        }}>
          {t.flow_desc}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px' }}>
          {t.modules.map((m, i) => (
            <Link key={m.id} href={m.href} style={{
              display: 'block', padding: '36px 32px',
              background: 'var(--gs-warm-white)',
              borderTop: `4px solid ${m.color}`,
              textDecoration: 'none',
              transition: 'background 0.2s, transform 0.2s',
              position: 'relative' as const,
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
              {/* Step number */}
              <div style={{
                position: 'absolute' as const, top: '16px', right: '20px',
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                color: m.color, opacity: 0.5, letterSpacing: '0.1em',
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Symbol */}
              <div style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '40px',
                fontWeight: 300, color: m.color, lineHeight: 1,
                marginBottom: '20px', letterSpacing: '-0.02em',
              }}>
                {m.symbol}
              </div>

              {/* ID */}
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
                letterSpacing: '0.12em', color: m.color,
                background: `${m.color}12`, padding: '2px 8px', borderRadius: '3px',
                display: 'inline-block', marginBottom: '12px',
              }}>
                {m.id}
              </div>

              <h2 style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '22px',
                fontWeight: 400, color: 'var(--gs-navy-deep)',
                marginBottom: '6px', lineHeight: 1.2,
              }}>
                {m.title}
              </h2>
              <p style={{
                fontFamily: 'var(--gs-font-display)', fontSize: '13px',
                fontStyle: 'italic', color: 'var(--gs-fog)', marginBottom: '14px',
              }}>
                {m.subtitle}
              </p>
              <p style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
                lineHeight: 1.7, color: 'var(--gs-slate)', marginBottom: '20px',
              }}>
                {m.desc}
              </p>
              <div style={{
                fontFamily: 'var(--gs-font-ui)', fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.06em', color: m.color,
              }}>
                {lang === 'zh' ? '开始检测 →' : lang === 'de' ? 'Prüfung starten →' : 'Start check →'}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── IRM-05 Bridge ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 32px 24px' }}>
        <div style={{
          background: 'rgba(184,134,11,.04)',
          border: '1px solid rgba(184,134,11,.2)',
          borderRadius: '14px',
          padding: '28px 32px',
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between', gap: '24px',
          flexWrap: 'wrap' as const,
        }}>
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 700,
              letterSpacing: '.14em', textTransform: 'uppercase' as const,
              color: '#c8a96e', marginBottom: '6px',
            }}>
              {t.irm05_badge} · {t.irm05_title}
            </div>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 600,
              color: '#f0ede8', marginBottom: '8px', lineHeight: 1.4,
            }}>
              {t.irm05_subtitle}
            </p>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 300,
              color: 'rgba(196,213,222,0.6)', lineHeight: 1.7,
            }}>
              {t.irm05_desc}
            </p>
          </div>
          <Link href="/mirror/irm-05" style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 700,
            letterSpacing: '.06em', textDecoration: 'none',
            background: '#c8a96e', color: '#09090f',
            padding: '12px 28px', flexShrink: 0, borderRadius: '8px',
            transition: 'opacity 0.2s', whiteSpace: 'nowrap' as const,
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            {t.irm05_cta}
          </Link>
        </div>
      </div>

      {/* ── IRM-09 Bridge ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 32px 80px' }}>
        <div style={{
          background: 'var(--gs-navy-deep)',
          border: '1px solid rgba(200,169,110,0.15)',
          padding: '36px 40px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '24px',
          flexWrap: 'wrap' as const,
          position: 'relative' as const, overflow: 'hidden' as const,
        }}>
          <div style={{
            position: 'absolute' as const, top: 0, left: 0, right: 0, height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(200,169,110,0.3), transparent)',
          }} />
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '10px', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase' as const,
              color: 'var(--gs-accent)', marginBottom: '10px',
            }}>
              {t.irm09_label}
            </div>
            <p style={{
              fontFamily: 'var(--gs-font-ui)', fontSize: '14px', fontWeight: 300,
              color: 'rgba(196,213,222,0.7)', lineHeight: 1.7,
            }}>
              {t.irm09_desc}
            </p>
          </div>
          <Link href={t.irm09_href} style={{
            fontFamily: 'var(--gs-font-ui)', fontSize: '13px', fontWeight: 600,
            letterSpacing: '0.08em', textDecoration: 'none',
            background: 'var(--gs-accent)', color: 'var(--gs-navy-deep)',
            padding: '12px 28px', flexShrink: 0,
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            {t.irm09_link}
          </Link>
        </div>
      </div>

    </div>
  );
}
