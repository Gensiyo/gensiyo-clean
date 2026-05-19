// app/learn/becoming-yourself/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Learn",
    badge: "学习中心 · 成为你自己",
    title: "成为你自己",
    tagline: "自主有前提条件。",
    tagline2: "稳定优先。然后是边界。然后是能力。在不可逆之前：检查条件，而非评判他人。",
    // Identity
    identity_label: "身份",
    identity_body: "身份不是口号。它是压力升高时，你仍然愿意守住的约束。",
    identity_questions: [
      "什么不该被交换？",
      "什么必须保持可逆？",
      "在压力下，你选择成为什么样的人？",
    ],
    // Boundary
    boundary_label: "边界",
    boundary_tagline: "边界不是攻击。边界是自我保护。",
    boundary_warning_title: "危险信号",
    boundary_warnings: [
      "不进入就被道德化",
      "退出被视为不忠",
      "拒绝被视为软弱",
    ],
    boundary_warning_close: "这些不是合作环境，而是吞噬结构。",
    boundary_rational_title: "理性原则",
    boundary_rationals: [
      "不是每个系统都值得进入",
      "不是每个机会都需要回应",
      "不参与，是一种判断",
    ],
    boundary_method: "没有边界，Method 只会告诉你如何更高效地服从。",
    // Capability
    capability_label: "能力",
    capability_tagline: "真正的能力，不是做到，而是承受不做的后果。",
    capability_cost_title: "现实代价",
    capability_costs: ["被误解", "被排除", "被贴标签"],
    capability_cost_close: "这些代价无法被消除，只能被承担。",
    capability_mature_title: "成熟标志",
    capability_matures: [
      "不急于证明",
      "不追求立即回报",
      "不用牺牲边界换安全感",
    ],
    capability_mirror: "Mirror 只显示状态。Capability 决定你是否敢直视它。",
    // Metrics
    metrics_label: "指标",
    metrics_title: "如何测量内核稳定性与洞察水平？",
    metrics_intro: "认知经济引入三项核心指标：",
    metrics: [
      { key: "CSI", name: "Core Stability Index", name_zh: "内核稳定指数", color: "#a78bfa", desc: "当系统压力增大时，你的内在节律是否依然稳定？" },
      { key: "II",  name: "Insight Index",        name_zh: "洞察力指数",   color: "#60a5fa", desc: "你看到的是事件，还是结构？" },
      { key: "DFL", name: "Decision Freedom Level",name_zh: "决策自由度",  color: "#34d399", desc: "在现实约束下，你还剩多少真实可选路径？" },
    ],
    metrics_chain: "CSI ↑ → II ↑ → DFL ↑",
    metrics_chain_desc: "内核越稳定，洞察越深，选择越自由。",
    metrics_note: "这些指标不是评判，不是贴标签，不是等级体系。而是一面认知镜子：帮助你看见位置、风险与恢复路径。",
    // Nav
    pages_title: "导航",
    pages: [
      { href: "/learn/becoming-yourself/identity",   label: "身份",  num: "01", desc: "压力下你仍愿守住的约束" },
      { href: "/learn/becoming-yourself/boundary",   label: "边界",  num: "02", desc: "自我保护，而非攻击" },
      { href: "/learn/becoming-yourself/capability", label: "能力",  num: "03", desc: "承受不做的后果" },
      { href: "/learn/becoming-yourself/metrics",    label: "指标",  num: "04", desc: "CSI · II · DFL" },
    ],
    next: "进入 Mirror →",
    next_href: "/mirror",
  },

  en: {
    back: "← Learn",
    badge: "Learning Center · Becoming Yourself",
    title: "Becoming Yourself",
    tagline: "Autonomy has prerequisites.",
    tagline2: "Stability first. Then boundaries. Then capability. Before irreversibility: check conditions, not judge others.",
    identity_label: "Identity",
    identity_body: "Identity is not a slogan. It is the constraint you are still willing to hold when pressure rises.",
    identity_questions: [
      "What should not be exchanged?",
      "What must remain reversible?",
      "Under pressure, who do you choose to be?",
    ],
    boundary_label: "Boundary",
    boundary_tagline: "Boundaries are not attacks. Boundaries are self-protection.",
    boundary_warning_title: "Warning Signs",
    boundary_warnings: [
      "Moralised for not entering",
      "Exit treated as betrayal",
      "Refusal treated as weakness",
    ],
    boundary_warning_close: "These are not cooperative environments — they are absorbing structures.",
    boundary_rational_title: "Rational Principles",
    boundary_rationals: [
      "Not every system is worth entering",
      "Not every opportunity requires a response",
      "Non-participation is a form of judgment",
    ],
    boundary_method: "Without boundaries, Method only tells you how to comply more efficiently.",
    capability_label: "Capability",
    capability_tagline: "Real capability is not 'getting it done' — it is bearing the consequences of not doing it.",
    capability_cost_title: "Real Costs",
    capability_costs: ["Being misunderstood", "Being excluded", "Being labelled"],
    capability_cost_close: "These costs cannot be eliminated — only carried.",
    capability_mature_title: "Signs of Maturity",
    capability_matures: [
      "No rush to prove",
      "No pursuit of immediate return",
      "No sacrificing boundaries for safety",
    ],
    capability_mirror: "Mirror only shows status. Capability determines whether you dare to look at it.",
    metrics_label: "Metrics",
    metrics_title: "How to measure core stability and insight level?",
    metrics_intro: "Cognitive Economy introduces three core indicators:",
    metrics: [
      { key: "CSI", name: "Core Stability Index", name_zh: "Core Stability Index", color: "#a78bfa", desc: "When system pressure increases, does your inner rhythm remain stable?" },
      { key: "II",  name: "Insight Index",        name_zh: "Insight Index",        color: "#60a5fa", desc: "Are you seeing events, or structures?" },
      { key: "DFL", name: "Decision Freedom Level",name_zh: "Decision Freedom Level", color: "#34d399", desc: "Under real constraints, how many genuine paths do you still have?" },
    ],
    metrics_chain: "CSI ↑ → II ↑ → DFL ↑",
    metrics_chain_desc: "The more stable the core, the deeper the insight, the freer the choices.",
    metrics_note: "These indicators are not judgment, not labels, not a ranking system. They are a cognitive mirror: helping you see your position, risks, and recovery path.",
    pages_title: "Navigate",
    pages: [
      { href: "/learn/becoming-yourself/identity",   label: "Identity",   num: "01", desc: "The constraint you still hold under pressure" },
      { href: "/learn/becoming-yourself/boundary",   label: "Boundary",   num: "02", desc: "Self-protection, not attack" },
      { href: "/learn/becoming-yourself/capability", label: "Capability", num: "03", desc: "Bearing the consequences of not doing" },
      { href: "/learn/becoming-yourself/metrics",    label: "Metrics",    num: "04", desc: "CSI · II · DFL" },
    ],
    next: "Enter Mirror →",
    next_href: "/mirror",
  },

  de: {
    back: "← Lernen",
    badge: "Lernzentrum · Werde du selbst",
    title: "Werde du selbst",
    tagline: "Autonomie hat Voraussetzungen.",
    tagline2: "Stabilität zuerst. Dann Grenzen. Dann Fähigkeit. Vor der Unumkehrbarkeit: Bedingungen prüfen, nicht andere beurteilen.",
    identity_label: "Identität",
    identity_body: "Identität ist kein Slogan. Sie ist die Einschränkung, die du bereit bist zu halten, wenn der Druck steigt.",
    identity_questions: [
      "Was sollte nicht ausgetauscht werden?",
      "Was muss umkehrbar bleiben?",
      "Unter Druck — wer wählst du zu sein?",
    ],
    boundary_label: "Grenze",
    boundary_tagline: "Grenzen sind keine Angriffe. Grenzen sind Selbstschutz.",
    boundary_warning_title: "Warnsignale",
    boundary_warnings: [
      "Moralisiert für Nichteintreten",
      "Austritt wird als Verrat behandelt",
      "Ablehnung wird als Schwäche behandelt",
    ],
    boundary_warning_close: "Das sind keine kooperativen Umgebungen — das sind absorbierende Strukturen.",
    boundary_rational_title: "Rationale Prinzipien",
    boundary_rationals: [
      "Nicht jedes System ist es wert, einzutreten",
      "Nicht jede Gelegenheit erfordert eine Antwort",
      "Nicht-Teilnahme ist eine Form des Urteils",
    ],
    boundary_method: "Ohne Grenzen sagt Method dir nur, wie du effizienter gehorchst.",
    capability_label: "Fähigkeit",
    capability_tagline: "Echte Fähigkeit ist nicht 'es schaffen' — es ist die Konsequenzen des Nicht-Tuns zu tragen.",
    capability_cost_title: "Reale Kosten",
    capability_costs: ["Missverstanden werden", "Ausgeschlossen werden", "Etikettiert werden"],
    capability_cost_close: "Diese Kosten können nicht beseitigt werden — nur getragen.",
    capability_mature_title: "Zeichen der Reife",
    capability_matures: [
      "Kein Eilen zum Beweisen",
      "Kein Streben nach sofortiger Rendite",
      "Keine Grenzen für Sicherheit opfern",
    ],
    capability_mirror: "Mirror zeigt nur den Status. Fähigkeit bestimmt, ob du es wagst, hinzuschauen.",
    metrics_label: "Indikatoren",
    metrics_title: "Wie misst man Kernstabilität und Einsichtsniveau?",
    metrics_intro: "Kognitive Ökonomie führt drei Kernindikatoren ein:",
    metrics: [
      { key: "CSI", name: "Core Stability Index",  name_zh: "Kernstabilitätsindex", color: "#a78bfa", desc: "Bleibt dein innerer Rhythmus stabil, wenn der Systemdruck steigt?" },
      { key: "II",  name: "Insight Index",         name_zh: "Einsichtsindex",       color: "#60a5fa", desc: "Siehst du Ereignisse oder Strukturen?" },
      { key: "DFL", name: "Decision Freedom Level",name_zh: "Entscheidungsfreiheit",color: "#34d399", desc: "Wie viele echte Pfade hast du unter realen Einschränkungen noch?" },
    ],
    metrics_chain: "CSI ↑ → II ↑ → DFL ↑",
    metrics_chain_desc: "Je stabiler der Kern, desto tiefer die Einsicht, desto freier die Wahl.",
    metrics_note: "Diese Indikatoren sind kein Urteil, keine Etiketten, kein Rangsystem. Sie sind ein kognitiver Spiegel: helfen dir, Position, Risiken und Erholungspfad zu sehen.",
    pages_title: "Navigation",
    pages: [
      { href: "/learn/becoming-yourself/identity",   label: "Identität",  num: "01", desc: "Die Einschränkung, die du unter Druck hältst" },
      { href: "/learn/becoming-yourself/boundary",   label: "Grenze",     num: "02", desc: "Selbstschutz, nicht Angriff" },
      { href: "/learn/becoming-yourself/capability", label: "Fähigkeit",  num: "03", desc: "Die Konsequenzen des Nicht-Tuns tragen" },
      { href: "/learn/becoming-yourself/metrics",    label: "Indikatoren",num: "04", desc: "CSI · II · DFL" },
    ],
    next: "Mirror betreten →",
    next_href: "/mirror",
  },
};

export default async function BecomingYourselfPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="by-root">
        <div className="by-inner">

          <Link href="/learn" className="by-back">{t.back}</Link>

          <span className="by-badge">{t.badge}</span>
          <h1 className="by-title">{t.title}</h1>

          <div className="by-tagline-block">
            <p className="by-tagline1">{t.tagline}</p>
            <p className="by-tagline2">{t.tagline2}</p>
          </div>

          {/* ── Identity ── */}
          <div className="by-section-card by-identity">
            <div className="by-section-label">{t.identity_label}</div>
            <p className="by-section-body">{t.identity_body}</p>
            <ul className="by-question-list">
              {t.identity_questions.map((q, i) => (
                <li key={i} className="by-question-item">
                  <span className="by-question-dot">◦</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Boundary ── */}
          <div className="by-section-card by-boundary">
            <div className="by-section-label">{t.boundary_label}</div>
            <p className="by-section-tagline">{t.boundary_tagline}</p>

            <div className="by-sub-block">
              <div className="by-sub-title by-warn-title">{t.boundary_warning_title}</div>
              <ul className="by-item-list">
                {t.boundary_warnings.map((w, i) => (
                  <li key={i} className="by-warn-item">
                    <span className="by-warn-dot">—</span>{w}
                  </li>
                ))}
              </ul>
              <p className="by-sub-close">{t.boundary_warning_close}</p>
            </div>

            <div className="by-sub-block">
              <div className="by-sub-title">{t.boundary_rational_title}</div>
              <ul className="by-item-list">
                {t.boundary_rationals.map((r, i) => (
                  <li key={i} className="by-rational-item">
                    <span className="by-rational-dot">·</span>{r}
                  </li>
                ))}
              </ul>
            </div>

            <p className="by-method-note">{t.boundary_method}</p>
          </div>

          {/* ── Capability ── */}
          <div className="by-section-card by-capability">
            <div className="by-section-label">{t.capability_label}</div>
            <p className="by-section-tagline">{t.capability_tagline}</p>

            <div className="by-sub-block">
              <div className="by-sub-title by-warn-title">{t.capability_cost_title}</div>
              <ul className="by-item-list">
                {t.capability_costs.map((c, i) => (
                  <li key={i} className="by-warn-item">
                    <span className="by-warn-dot">—</span>{c}
                  </li>
                ))}
              </ul>
              <p className="by-sub-close">{t.capability_cost_close}</p>
            </div>

            <div className="by-sub-block">
              <div className="by-sub-title">{t.capability_mature_title}</div>
              <ul className="by-item-list">
                {t.capability_matures.map((m, i) => (
                  <li key={i} className="by-rational-item">
                    <span className="by-rational-dot">·</span>{m}
                  </li>
                ))}
              </ul>
            </div>

            <p className="by-method-note">{t.capability_mirror}</p>
          </div>

          {/* ── Metrics ── */}
          <div className="by-section-card by-metrics">
            <div className="by-section-label">{t.metrics_label}</div>
            <h2 className="by-metrics-title">{t.metrics_title}</h2>
            <p className="by-metrics-intro">{t.metrics_intro}</p>

            <div className="by-metrics-grid">
              {t.metrics.map(m => (
                <div key={m.key} className="by-metric-card">
                  <div className="by-metric-key" style={{ color: m.color }}>{m.key}</div>
                  <div className="by-metric-name">{m.name}</div>
                  <div className="by-metric-name-zh">{m.name_zh}</div>
                  <p className="by-metric-desc">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="by-chain-block">
              <span className="by-chain-formula">{t.metrics_chain}</span>
              <p className="by-chain-desc">{t.metrics_chain_desc}</p>
            </div>

            <p className="by-metrics-note">{t.metrics_note}</p>
          </div>

          {/* ── Navigation ── */}
          <div className="by-nav-section">
            <div className="by-nav-title">{t.pages_title}</div>
            <div className="by-pages">
              {t.pages.map(p => (
                <Link key={p.href} href={p.href} className="by-page-card">
                  <div className="by-page-num">{p.num}</div>
                  <div className="by-page-body">
                    <div className="by-page-label">{p.label}</div>
                    <div className="by-page-desc">{p.desc}</div>
                  </div>
                  <div className="by-page-cta">→</div>
                </Link>
              ))}
            </div>
          </div>

          <Link href={t.next_href} className="by-next-btn">{t.next}</Link>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.by-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.by-inner{max-width:720px;margin:0 auto}

.by-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.by-back:hover{color:#86efac}

.by-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#86efac;background:rgba(134,239,172,.08);border:1px solid rgba(134,239,172,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}

.by-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}

.by-tagline-block{border-left:2px solid rgba(134,239,172,.3);padding-left:18px;margin-bottom:40px}
.by-tagline1{font-size:16px;font-weight:500;color:#f0f0f8;margin-bottom:8px;line-height:1.6}
.by-tagline2{font-size:14px;color:#9ca3af;line-height:1.7}

/* Section cards */
.by-section-card{border-radius:16px;padding:28px;margin-bottom:20px}
.by-identity{background:#0f0f1a;border:1px solid rgba(167,139,250,.15)}
.by-boundary{background:#0f1410;border:1px solid rgba(134,239,172,.12)}
.by-capability{background:#100f14;border:1px solid rgba(96,165,250,.12)}
.by-metrics{background:#111118;border:1px solid rgba(255,255,255,.07)}

.by-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.by-section-body{font-size:15px;color:#d1d5db;line-height:1.75;margin-bottom:18px}
.by-section-tagline{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.65;margin-bottom:20px;border-left:2px solid rgba(134,239,172,.4);padding-left:14px}

/* Questions */
.by-question-list{list-style:none;display:flex;flex-direction:column;gap:10px}
.by-question-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#9ca3af;line-height:1.6}
.by-question-dot{color:#a78bfa;font-size:16px;flex-shrink:0;margin-top:1px}

/* Sub blocks */
.by-sub-block{margin-bottom:20px}
.by-sub-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.by-warn-title{color:#fca5a5}
.by-item-list{list-style:none;display:flex;flex-direction:column;gap:8px}
.by-warn-item{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:#9ca3af;line-height:1.6}
.by-warn-dot{color:#fca5a5;font-weight:700;flex-shrink:0}
.by-rational-item{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:#9ca3af;line-height:1.6}
.by-rational-dot{color:#86efac;font-size:18px;flex-shrink:0;line-height:1.2}
.by-sub-close{font-size:13px;color:#6b7280;line-height:1.7;margin-top:10px;font-style:italic}
.by-method-note{font-size:13px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:16px;margin-top:8px}

/* Metrics */
.by-metrics-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:#f0f0f8;margin-bottom:10px;line-height:1.4}
.by-metrics-intro{font-size:13.5px;color:#9ca3af;margin-bottom:20px}
.by-metrics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}
@media(max-width:560px){.by-metrics-grid{grid-template-columns:1fr}}
.by-metric-card{background:#0a0a12;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:16px}
.by-metric-key{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;letter-spacing:-.01em;margin-bottom:6px}
.by-metric-name{font-size:11px;color:#6b7280;line-height:1.4;margin-bottom:2px}
.by-metric-name-zh{font-size:11px;color:#4b5563;line-height:1.4;margin-bottom:10px}
.by-metric-desc{font-size:12px;color:#9ca3af;line-height:1.6}

.by-chain-block{background:#0a0a12;border:1px solid rgba(255,255,255,.05);border-radius:10px;padding:16px 20px;margin-bottom:16px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.by-chain-formula{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#86efac;white-space:nowrap}
.by-chain-desc{font-size:13px;color:#6b7280;line-height:1.6}
.by-metrics-note{font-size:13px;color:#6b7280;line-height:1.8;border-top:1px solid rgba(255,255,255,.05);padding-top:14px}

/* Navigation */
.by-nav-section{margin-bottom:36px}
.by-nav-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.by-pages{display:flex;flex-direction:column;gap:10px}
.by-page-card{display:flex;align-items:center;gap:16px;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:18px 20px;text-decoration:none;color:inherit;transition:all .2s}
.by-page-card:hover{border-color:rgba(134,239,172,.35);background:#0f1410;transform:translateX(4px)}
.by-page-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:24px}
.by-page-body{flex:1}
.by-page-label{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.by-page-desc{font-size:12.5px;color:#6b7280}
.by-page-cta{font-family:'Syne',sans-serif;font-size:14px;color:#86efac;opacity:.6;transition:opacity .18s}
.by-page-card:hover .by-page-cta{opacity:1}

/* CTA */
.by-next-btn{display:inline-block;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#60a5fa;text-decoration:none;padding:11px 22px;border:1px solid rgba(96,165,250,.3);border-radius:10px;background:rgba(96,165,250,.07);transition:all .18s}
.by-next-btn:hover{background:rgba(96,165,250,.14);border-color:rgba(96,165,250,.5);color:#93c5fd}

@media(max-width:480px){.by-section-card{padding:20px 16px}.by-page-card{padding:14px 16px}}
`;



