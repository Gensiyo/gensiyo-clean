'use client'
// app/gen-invest/irm/page.tsx

import Link from 'next/link'
import { useLang } from '@/lib/lang/clientLang'

const C = {
  zh: {
    back: '← Gen-Invest',
    badge: 'Gen-Invest · IRM',
    title: 'IRM 决策模块',
    subtitle: '投资级可逆性管理',
    description: '在不可逆承诺之前，使用结构化分析看清决策代价。每个模块聚焦一个具体问题，可单独使用，也可组合使用。',
    core_label: '核心工具',
    core_note: '从 IRM-09 开始——这是最完整的决策结构分析工具。',
    modules_label: '专项模块',
    modules_note: 'IRM-04 到 IRM-08 聚焦决策过程中的具体机制。',
    items_core: [
      {
        id: 'IRM-09',
        href: '/gen-invest/irm/irm-09',
        title: '决策结构分析',
        desc: '分析决策如何改变未来选择空间。输出：Future Freedom · Lock-in Risk · Fragility',
        badge: 'LIVE',
        color: '#c8a96e',
      },
    ],
    items: [
      {
        id: 'IRM-08',
        href: '/gen-invest/irm/irm-08',
        title: 'Strategic Optionality Engine',
        desc: '可计算的选项空间分析：Ω / 锁定风险 / 自由衰减 / 行动模式',
        badge: 'LIVE',
        color: '#a78bfa',
      },
      {
        id: 'IRM-07',
        href: '/gen-invest/irm/irm-07',
        title: 'Strategic Freedom Check',
        desc: '虚假紧迫感探测 + 冷静窗口生成：为微调创造空间',
        badge: null,
        color: '#60a5fa',
      },
      {
        id: 'IRM-06',
        href: '/gen-invest/irm/irm-06',
        title: 'Success Lock-In',
        desc: '识别静默锁定曲线：稳定 ≠ 安全，安静 ≠ 可修正',
        badge: null,
        color: '#34d399',
      },
      {
        id: 'IRM-05',
        href: '/gen-invest/irm/irm-05',
        title: 'Inertia Forecast',
        desc: '今天的决定会让未来惯性增加多少？退出成本与路径依赖',
        badge: null,
        color: '#fbbf24',
      },
      {
        id: 'IRM-04',
        href: '/gen-invest/irm/irm-04',
        title: 'Deliberation Gate',
        desc: '先问：是否真的需要现在承诺？是否存在第二方案？',
        badge: null,
        color: '#fca5a5',
      },
    ],
    axiom: '决策不仅产生结果，还改变未来路径。',
    start_label: '从这里开始',
    start_btn: '进入 IRM-09 →',
    start_href: '/gen-invest/irm/irm-09',
  },

  en: {
    back: '← Gen-Invest',
    badge: 'Gen-Invest · IRM',
    title: 'IRM Decision Modules',
    subtitle: 'Investment-grade reversibility management',
    description: 'Before making irreversible commitments, use structured analysis to see the true cost of a decision. Each module focuses on a specific question and can be used independently or in combination.',
    core_label: 'Core Tool',
    core_note: 'Start with IRM-09 — the most complete decision structure analysis tool.',
    modules_label: 'Specialist Modules',
    modules_note: 'IRM-04 to IRM-08 focus on specific mechanisms in the decision process.',
    items_core: [
      {
        id: 'IRM-09',
        href: '/gen-invest/irm/irm-09',
        title: 'Decision Structure Analysis',
        desc: 'Analyse how a decision reshapes future option space. Output: Future Freedom · Lock-in Risk · Fragility',
        badge: 'LIVE',
        color: '#c8a96e',
      },
    ],
    items: [
      {
        id: 'IRM-08',
        href: '/gen-invest/irm/irm-08',
        title: 'Strategic Optionality Engine',
        desc: 'Computable option space: Ω / lock-in risk / freedom decay / action mode',
        badge: 'LIVE',
        color: '#a78bfa',
      },
      {
        id: 'IRM-07',
        href: '/gen-invest/irm/irm-07',
        title: 'Strategic Freedom Check',
        desc: 'False urgency detection + calm window generator: create space for adjustment',
        badge: null,
        color: '#60a5fa',
      },
      {
        id: 'IRM-06',
        href: '/gen-invest/irm/irm-06',
        title: 'Success Lock-In',
        desc: 'Detect the silent lock-in curve: stable ≠ safe, quiet ≠ correctable',
        badge: null,
        color: '#34d399',
      },
      {
        id: 'IRM-05',
        href: '/gen-invest/irm/irm-05',
        title: 'Inertia Forecast',
        desc: 'How much inertia does today\'s decision add? Exit costs and path dependency',
        badge: null,
        color: '#fbbf24',
      },
      {
        id: 'IRM-04',
        href: '/gen-invest/irm/irm-04',
        title: 'Deliberation Gate',
        desc: 'Ask first: does a decision need to be made now? Is there a Plan B?',
        badge: null,
        color: '#fca5a5',
      },
    ],
    axiom: 'Decisions do not only produce outcomes — they reshape future paths.',
    start_label: 'Start here',
    start_btn: 'Enter IRM-09 →',
    start_href: '/gen-invest/irm/irm-09',
  },

  de: {
    back: '← Gen-Invest',
    badge: 'Gen-Invest · IRM',
    title: 'IRM-Entscheidungsmodule',
    subtitle: 'Investmentgrades Reversibilitätsmanagement',
    description: 'Vor irreversiblen Commitments: strukturierte Analyse, um die wahren Kosten einer Entscheidung zu sehen. Jedes Modul fokussiert eine spezifische Frage.',
    core_label: 'Kernwerkzeug',
    core_note: 'Mit IRM-09 beginnen — das vollständigste Entscheidungsstruktur-Analysetool.',
    modules_label: 'Spezialmodule',
    modules_note: 'IRM-04 bis IRM-08 fokussieren spezifische Mechanismen im Entscheidungsprozess.',
    items_core: [
      {
        id: 'IRM-09',
        href: '/gen-invest/irm/irm-09',
        title: 'Entscheidungsstruktur-Analyse',
        desc: 'Analysiere, wie eine Entscheidung den zukünftigen Optionsraum verändert. Output: Future Freedom · Lock-in Risk · Fragility',
        badge: 'LIVE',
        color: '#c8a96e',
      },
    ],
    items: [
      {
        id: 'IRM-08',
        href: '/gen-invest/irm/irm-08',
        title: 'Strategic Optionality Engine',
        desc: 'Berechenbarer Optionsraum: Ω / Lock-in-Risiko / Freiheitsabnahme / Aktionsmodus',
        badge: 'LIVE',
        color: '#a78bfa',
      },
      {
        id: 'IRM-07',
        href: '/gen-invest/irm/irm-07',
        title: 'Strategic Freedom Check',
        desc: 'Falsche-Dringlichkeit-Erkennung + ruhiges Fenster: Raum für Anpassung schaffen',
        badge: null,
        color: '#60a5fa',
      },
      {
        id: 'IRM-06',
        href: '/gen-invest/irm/irm-06',
        title: 'Success Lock-In',
        desc: 'Stille Festigungskurve erkennen: stabil ≠ sicher, ruhig ≠ korrigierbar',
        badge: null,
        color: '#34d399',
      },
      {
        id: 'IRM-05',
        href: '/gen-invest/irm/irm-05',
        title: 'Inertia Forecast',
        desc: 'Wie viel Trägheit fügt die heutige Entscheidung hinzu? Ausstiegskosten und Pfadabhängigkeit',
        badge: null,
        color: '#fbbf24',
      },
      {
        id: 'IRM-04',
        href: '/gen-invest/irm/irm-04',
        title: 'Deliberation Gate',
        desc: 'Zuerst fragen: Muss jetzt entschieden werden? Gibt es einen Plan B?',
        badge: null,
        color: '#fca5a5',
      },
    ],
    axiom: 'Entscheidungen erzeugen nicht nur Ergebnisse — sie formen zukünftige Pfade.',
    start_label: 'Hier beginnen',
    start_btn: 'IRM-09 betreten →',
    start_href: '/gen-invest/irm/irm-09',
  },
}

export default function IRMHubPage() {
  const { lang: rawLang } = useLang()
  const lang = (rawLang === 'zh' || rawLang === 'de') ? rawLang : 'en'
  const t = C[lang]

  return (
    <>
      <style>{CSS}</style>
      <div className="irm-root">
        <div className="irm-inner">

          <Link href="/gen-invest" className="irm-back">{t.back}</Link>

          {/* Header */}
          <div className="irm-header">
            <span className="irm-badge">{t.badge}</span>
            <h1 className="irm-title">{t.title}</h1>
            <p className="irm-subtitle">{t.subtitle}</p>
            <p className="irm-desc">{t.description}</p>
          </div>

          {/* Axiom */}
          <div className="irm-axiom">
            <span className="irm-axiom-mark">公理 1</span>
            <p className="irm-axiom-text">{t.axiom}</p>
          </div>

          {/* Core tool: IRM-09 */}
          <div className="irm-section-label">{t.core_label}</div>
          <p className="irm-section-note">{t.core_note}</p>
          {t.items_core.map(item => (
            <Link key={item.id} href={item.href} className="irm-core-card">
              <div className="irm-core-top">
                <div className="irm-core-left">
                  <span className="irm-core-id" style={{ color: item.color }}>{item.id}</span>
                  {item.badge && <span className="irm-live-badge">{item.badge}</span>}
                </div>
                <span className="irm-core-arrow" style={{ color: item.color }}>→</span>
              </div>
              <h2 className="irm-core-title" style={{ color: item.color }}>{item.title}</h2>
              <p className="irm-core-desc">{item.desc}</p>
              <div className="irm-core-outputs">
                {['Future Freedom', 'Lock-in Risk', 'Fragility'].map((o, i) => (
                  <span key={i} className="irm-core-output" style={{
                    color: ['#60a5fa', '#fca5a5', '#34d399'][i],
                    borderColor: `${['#60a5fa', '#fca5a5', '#34d399'][i]}33`,
                  }}>{o}</span>
                ))}
              </div>
            </Link>
          ))}

          {/* Specialist modules */}
          <div className="irm-section-label" style={{ marginTop: '32px' }}>{t.modules_label}</div>
          <p className="irm-section-note">{t.modules_note}</p>
          <div className="irm-modules-grid">
            {t.items.map(item => (
              <Link key={item.id} href={item.href} className="irm-module-card">
                <div className="irm-module-top">
                  <span className="irm-module-id" style={{ color: item.color }}>{item.id}</span>
                  {item.badge && <span className="irm-live-badge">{item.badge}</span>}
                </div>
                <h3 className="irm-module-title">{item.title}</h3>
                <p className="irm-module-desc">{item.desc}</p>
              </Link>
            ))}
          </div>

          {/* Start CTA */}
          <div className="irm-start-block">
            <div className="irm-start-label">{t.start_label}</div>
            <Link href={t.start_href} className="irm-start-btn">{t.start_btn}</Link>
          </div>

        </div>
      </div>
    </>
  )
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.irm-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.irm-inner{max-width:720px;margin:0 auto}

.irm-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.irm-back:hover{color:#f0f0f8}

.irm-header{margin-bottom:32px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.07)}
.irm-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;display:block;margin-bottom:14px}
.irm-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,44px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px;line-height:1.1}
.irm-subtitle{font-size:14px;color:#9ca3af;margin-bottom:10px}
.irm-desc{font-size:13px;color:#6b7280;line-height:1.8}

.irm-axiom{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:12px;padding:16px 20px;margin-bottom:28px;display:flex;gap:14px;align-items:flex-start}
.irm-axiom-mark{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#c8a96e;flex-shrink:0;margin-top:2px;min-width:44px}
.irm-axiom-text{font-size:13px;color:#9ca3af;line-height:1.7;font-style:italic}

.irm-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:6px}
.irm-section-note{font-size:12.5px;color:#4b5563;margin-bottom:14px;line-height:1.6}

/* Core card */
.irm-core-card{display:block;background:#111110;border:1px solid rgba(200,169,110,.2);border-radius:14px;padding:24px;text-decoration:none;transition:all .18s;margin-bottom:28px;position:relative;overflow:hidden}
.irm-core-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(200,169,110,.3),transparent)}
.irm-core-card:hover{border-color:rgba(200,169,110,.4);background:#141410}
.irm-core-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.irm-core-left{display:flex;align-items:center;gap:10px}
.irm-core-id{font-family:'Syne',sans-serif;font-size:12px;font-weight:800;letter-spacing:.08em}
.irm-core-arrow{font-size:16px;transition:transform .18s}
.irm-core-card:hover .irm-core-arrow{transform:translateX(4px)}
.irm-core-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;margin-bottom:8px;letter-spacing:-.01em}
.irm-core-desc{font-size:13px;color:#9ca3af;line-height:1.7;margin-bottom:14px}
.irm-core-outputs{display:flex;flex-wrap:wrap;gap:6px}
.irm-core-output{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.06em;padding:4px 10px;border-radius:6px;border:1px solid}

.irm-live-badge{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.12em;background:rgba(52,211,153,.12);color:#34d399;border:1px solid rgba(52,211,153,.25);padding:2px 8px;border-radius:4px}

/* Module grid */
.irm-modules-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:32px}
@media(max-width:480px){.irm-modules-grid{grid-template-columns:1fr}}
.irm-module-card{display:block;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:18px;text-decoration:none;transition:all .18s}
.irm-module-card:hover{border-color:rgba(255,255,255,.18);background:#161620;transform:translateY(-1px)}
.irm-module-top{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.irm-module-id{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.06em}
.irm-module-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#d1d5db;margin-bottom:6px}
.irm-module-desc{font-size:12px;color:#6b7280;line-height:1.65}

/* Start */
.irm-start-block{background:#0a0a08;border:1px solid rgba(200,169,110,.12);border-radius:14px;padding:22px;text-align:center}
.irm-start-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.irm-start-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);padding:12px 32px;border-radius:10px;display:inline-block;transition:all .18s;background:rgba(200,169,110,.06)}
.irm-start-btn:hover{background:rgba(200,169,110,.14);border-color:rgba(200,169,110,.5)}
`

