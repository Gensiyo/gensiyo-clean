// app/gen-invest/irm/irm-09/result/[id]/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function getLang() {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v;
  } catch {}
  return "zh";
}

type Lang = "zh" | "en" | "de";

const TEMPLATE_NAMES: Record<Lang, Record<string, string>> = {
  zh: {
    career: "职业转型", house: "房产决策", investment: "资产配置",
    relocation: "地理迁移", education: "教育决策", startup: "创业决策",
    org_strategy: "组织战略", market_entry: "市场进入",
    tech_decision: "技术决策", custom: "自定义",
  },
  en: {
    career: "Career Transition", house: "House Purchase", investment: "Strategic Investment",
    relocation: "Geographic Relocation", education: "Education Decision", startup: "Startup Decision",
    org_strategy: "Organisational Strategy", market_entry: "Market Entry",
    tech_decision: "Technology Decision", custom: "Custom",
  },
  de: {
    career: "Karrieretransition", house: "Immobilienentscheidung", investment: "Strategische Investition",
    relocation: "Geografischer Umzug", education: "Bildungsentscheidung", startup: "Startup-Entscheidung",
    org_strategy: "Organisationsstrategie", market_entry: "Markteintritt",
    tech_decision: "Technologieentscheidung", custom: "Benutzerdefiniert",
  },
};

const T = {
  zh: {
    back: "← IRM-09", badge: "决策记录",
    template_label: "决策类型", date_label: "分析时间",
    scenario_label: "方案", context_label: "决策背景",
    scores_title: "决策结构",
    ff_label: "Future Freedom", ff_desc: "未来选择空间",
    lr_label: "Lock-in Risk", lr_desc: "路径锁定程度",
    fg_label: "Fragility", fg_desc: "对冲击的脆弱性",
    insight_title: "结构洞察",
    adjust_title: "调整建议",
    context_summary_title: "AI 情境分析",
    comparison_title: "对比方案",
    cockpit_btn: "导入 Cockpit",
    cockpit_href: "/cockpit",
    reanalyze: "重新分析 →",
    reanalyze_href: "/gen-invest/irm/irm-09",
    not_found: "记录不存在",
    not_found_desc: "此决策记录可能已被删除或链接无效。",
    above_range: "高于典型范围",
    in_range: "处于典型范围",
    below_range: "低于典型范围",
  },
  en: {
    back: "← IRM-09", badge: "Decision Record",
    template_label: "Decision type", date_label: "Analysed",
    scenario_label: "Scenario", context_label: "Decision context",
    scores_title: "Decision Structure",
    ff_label: "Future Freedom", ff_desc: "Future option space",
    lr_label: "Lock-in Risk", lr_desc: "Path lock-in level",
    fg_label: "Fragility", fg_desc: "Vulnerability to shocks",
    insight_title: "Structural Insight",
    adjust_title: "Adjustment Recommendations",
    context_summary_title: "AI Context Analysis",
    comparison_title: "Comparison Scenario",
    cockpit_btn: "Add to Cockpit",
    cockpit_href: "/cockpit",
    reanalyze: "Re-analyse →",
    reanalyze_href: "/gen-invest/irm/irm-09",
    not_found: "Record not found",
    not_found_desc: "This decision record may have been deleted or the link is invalid.",
    above_range: "Above typical range",
    in_range: "Within typical range",
    below_range: "Below typical range",
  },
  de: {
    back: "← IRM-09", badge: "Entscheidungsprotokoll",
    template_label: "Entscheidungstyp", date_label: "Analysiert",
    scenario_label: "Szenario", context_label: "Entscheidungskontext",
    scores_title: "Entscheidungsstruktur",
    ff_label: "Future Freedom", ff_desc: "Zukünftiger Optionsraum",
    lr_label: "Lock-in Risk", lr_desc: "Pfadfestigung",
    fg_label: "Fragility", fg_desc: "Anfälligkeit für Schocks",
    insight_title: "Strukturelle Erkenntnis",
    adjust_title: "Anpassungsempfehlungen",
    context_summary_title: "KI-Kontextanalyse",
    comparison_title: "Vergleichsszenario",
    cockpit_btn: "In Cockpit aufnehmen",
    cockpit_href: "/cockpit",
    reanalyze: "Neu analysieren →",
    reanalyze_href: "/gen-invest/irm/irm-09",
    not_found: "Datensatz nicht gefunden",
    not_found_desc: "Dieser Entscheidungsdatensatz wurde möglicherweise gelöscht oder der Link ist ungültig.",
    above_range: "Über typischem Bereich",
    in_range: "Im typischen Bereich",
    below_range: "Unter typischem Bereich",
  },
};

const BENCHMARKS: Record<string, { ff: [number,number]; lr: [number,number]; fg: [number,number] }> = {
  career:       { ff: [45,65], lr: [35,55], fg: [30,55] },
  house:        { ff: [30,50], lr: [55,75], fg: [25,50] },
  investment:   { ff: [40,60], lr: [30,55], fg: [35,60] },
  relocation:   { ff: [35,55], lr: [45,65], fg: [25,50] },
  education:    { ff: [50,70], lr: [25,45], fg: [20,40] },
  startup:      { ff: [35,60], lr: [60,80], fg: [45,70] },
  org_strategy: { ff: [35,55], lr: [55,75], fg: [40,65] },
  market_entry: { ff: [40,65], lr: [45,70], fg: [45,70] },
  tech_decision:{ ff: [30,50], lr: [60,80], fg: [50,75] },
  custom:       { ff: [40,60], lr: [40,60], fg: [35,60] },
};

function fragColor(v: number) {
  return v < 40 ? "#34d399" : v < 65 ? "#fbbf24" : "#fca5a5";
}

function getBenchmarkStatus(value: number, range: [number,number]) {
  return value > range[1] ? "above" : value < range[0] ? "below" : "in";
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }
  );
}

export default async function IRM09ResultPage({
  params,
}: {
  params: { id: string };
}) {
  const lang = (await getLang()) as Lang;
  const t = T[lang];

  // Fetch decision record
  let decision;
  try {
    const { id } = await params;
    const supabase = await createClient();
    const { data } = await supabase
      .from("irm_decisions")
      .select("*")
      .eq("id", id)
      .single();
    if (data) {
      decision = {
        id: data.id,
        templateSlug: data.template_slug,
        title: data.title,
        scoringJson: data.scoring_json,
        combinedInsightJson: data.combined_insight_json,
        scenarioJson: data.scenario_json,
        createdAt: data.created_at,
      };
    }
  } catch {
    decision = null;
  }

  if (!decision) {
    return (
      <>
        <style>{CSS}</style>
        <div className="ir-root">
          <div className="ir-inner">
            <Link href="/gen-invest/irm/irm-09" className="ir-back">{t.back}</Link>
            <div className="ir-not-found">
              <h1 className="ir-nf-title">{t.not_found}</h1>
              <p className="ir-nf-desc">{t.not_found_desc}</p>
              <Link href="/gen-invest/irm/irm-09" className="ir-reanalyze-btn">{t.reanalyze}</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const scoring = decision.scoringJson as any;
  const combined = decision.combinedInsightJson as any;
  const scenario = decision.scenarioJson as any;
  const bm = BENCHMARKS[decision.templateSlug] ?? BENCHMARKS.custom;

  const ff = scoring.futureFreedom ?? 0;
  const lr = scoring.lockIn ?? 0;
  const fg = scoring.fragility ?? 0;
  const fc = fragColor(fg);

  const ffStatus = getBenchmarkStatus(ff, bm.ff);
  const lrStatus = getBenchmarkStatus(lr, bm.lr);
  const fgStatus = getBenchmarkStatus(fg, bm.fg);

  const getBLabel = (status: string) =>
    status === "above" ? t.above_range : status === "in" ? t.in_range : t.below_range;

  const getBColor = (status: string, metric: "ff" | "lr" | "fg") => {
    if (metric === "ff")
      return status === "above" ? "#34d399" : status === "in" ? "#fbbf24" : "#fca5a5";
    return status === "below" ? "#34d399" : status === "in" ? "#fbbf24" : "#fca5a5";
  };

  const templateName =
    TEMPLATE_NAMES[lang][decision.templateSlug] ?? decision.templateSlug;

  const adjustments: any[] = combined?.adjustments ?? [];
  const insight: string = combined?.insight ?? "";
  const contextSummary: string = combined?.contextSummary ?? "";
  const scenarioName: string = combined?.scenarioName ?? "";
  const scenarioDescription: string = combined?.scenarioDescription ?? "";

  // Scenario B
  const hasB = !!scenario;
  const ffB = scenario?.scoring?.futureFreedom ?? 0;
  const lrB = scenario?.scoring?.lockIn ?? 0;
  const fgB = scenario?.scoring?.fragility ?? 0;
  const fcB = fragColor(fgB);
  const nameBRaw: string = scenario?.name ?? "";

  return (
    <>
      <style>{CSS}</style>
      <div className="ir-root">
        <div className="ir-inner">

          <Link href="/gen-invest/irm/irm-09" className="ir-back">{t.back}</Link>

          {/* Header */}
          <div className="ir-header">
            <div className="ir-header-top">
              <span className="ir-badge">{t.badge}</span>
              <span className="ir-id-chip">#{decision.id.slice(-6)}</span>
            </div>
            <h1 className="ir-title">
              {decision.title || scenarioName || templateName}
            </h1>
            <div className="ir-meta-row">
              <span className="ir-meta-item">
                <span className="ir-meta-label">{t.template_label}</span>
                <span className="ir-meta-value">{templateName}</span>
              </span>
              <span className="ir-meta-sep">·</span>
              <span className="ir-meta-item">
                <span className="ir-meta-label">{t.date_label}</span>
                <span className="ir-meta-value">{formatDate(new Date(decision.createdAt), lang)}</span>
              </span>
            </div>
            {scenarioDescription && (
              <p className="ir-scenario-desc">{scenarioDescription}</p>
            )}
          </div>

          {/* AI Context Summary */}
          {contextSummary && (
            <div className="ir-context-block">
              <div className="ir-section-label">{t.context_summary_title}</div>
              <p className="ir-context-body">{contextSummary}</p>
            </div>
          )}

          {/* Scenario A header */}
          {(scenarioName || hasB) && (
            <div className="ir-scenario-header" style={{ borderColor: "#c8a96e" }}>
              <span className="ir-scenario-name" style={{ color: "#c8a96e" }}>
                {scenarioName || (lang === "zh" ? "方案 A" : lang === "de" ? "Szenario A" : "Scenario A")}
              </span>
            </div>
          )}

          {/* Scores */}
          <div className="ir-section-label" style={{ marginBottom: "10px" }}>{t.scores_title}</div>
          <div className="ir-indicators">
            {/* Future Freedom */}
            <div className="ir-ind" style={{ borderColor: "rgba(96,165,250,.2)" }}>
              <div className="ir-ind-top">
                <span className="ir-ind-label" style={{ color: "#60a5fa" }}>{t.ff_label}</span>
                <span className="ir-ind-val" style={{ color: "#60a5fa" }}>{ff}</span>
              </div>
              <p className="ir-ind-desc">{t.ff_desc}</p>
              <div className="ir-bar-wrap">
                <div className="ir-bar" style={{ width: `${ff}%`, background: "#60a5fa" }} />
              </div>
              <div className="ir-ind-bottom">
                <span className="ir-bench-range">{bm.ff[0]}–{bm.ff[1]}</span>
                <span className="ir-bench-label" style={{ color: getBColor(ffStatus, "ff") }}>
                  {getBLabel(ffStatus)}
                </span>
              </div>
            </div>

            {/* Lock-in Risk */}
            <div className="ir-ind" style={{ borderColor: "rgba(252,165,165,.2)" }}>
              <div className="ir-ind-top">
                <span className="ir-ind-label" style={{ color: "#fca5a5" }}>{t.lr_label}</span>
                <span className="ir-ind-val" style={{ color: "#fca5a5" }}>{lr}</span>
              </div>
              <p className="ir-ind-desc">{t.lr_desc}</p>
              <div className="ir-bar-wrap">
                <div className="ir-bar" style={{ width: `${lr}%`, background: "#fca5a5" }} />
              </div>
              <div className="ir-ind-bottom">
                <span className="ir-bench-range">{bm.lr[0]}–{bm.lr[1]}</span>
                <span className="ir-bench-label" style={{ color: getBColor(lrStatus, "lr") }}>
                  {getBLabel(lrStatus)}
                </span>
              </div>
            </div>

            {/* Fragility */}
            <div className="ir-ind" style={{ borderColor: `${fc}33` }}>
              <div className="ir-ind-top">
                <span className="ir-ind-label" style={{ color: fc }}>{t.fg_label}</span>
                <span className="ir-ind-val" style={{ color: fc }}>{fg}</span>
              </div>
              <p className="ir-ind-desc">{t.fg_desc}</p>
              <div className="ir-bar-wrap">
                <div className="ir-bar" style={{ width: `${fg}%`, background: fc }} />
              </div>
              <div className="ir-ind-bottom">
                <span className="ir-bench-range">{bm.fg[0]}–{bm.fg[1]}</span>
                <span className="ir-bench-label" style={{ color: getBColor(fgStatus, "fg") }}>
                  {getBLabel(fgStatus)}
                </span>
              </div>
            </div>
          </div>

          {/* Scenario B */}
          {hasB && (
            <>
              <div className="ir-scenario-header" style={{ borderColor: "#a78bfa", marginTop: "20px" }}>
                <span className="ir-scenario-name" style={{ color: "#a78bfa" }}>
                  {nameBRaw || (lang === "zh" ? "方案 B" : lang === "de" ? "Szenario B" : "Scenario B")}
                </span>
              </div>
              <div className="ir-indicators">
                <div className="ir-ind" style={{ borderColor: "rgba(96,165,250,.2)" }}>
                  <div className="ir-ind-top">
                    <span className="ir-ind-label" style={{ color: "#60a5fa" }}>{t.ff_label}</span>
                    <span className="ir-ind-val" style={{ color: "#60a5fa" }}>{ffB}</span>
                  </div>
                  <p className="ir-ind-desc">{t.ff_desc}</p>
                  <div className="ir-bar-wrap"><div className="ir-bar" style={{ width: `${ffB}%`, background: "#60a5fa" }}/></div>
                </div>
                <div className="ir-ind" style={{ borderColor: "rgba(252,165,165,.2)" }}>
                  <div className="ir-ind-top">
                    <span className="ir-ind-label" style={{ color: "#fca5a5" }}>{t.lr_label}</span>
                    <span className="ir-ind-val" style={{ color: "#fca5a5" }}>{lrB}</span>
                  </div>
                  <p className="ir-ind-desc">{t.lr_desc}</p>
                  <div className="ir-bar-wrap"><div className="ir-bar" style={{ width: `${lrB}%`, background: "#fca5a5" }}/></div>
                </div>
                <div className="ir-ind" style={{ borderColor: `${fcB}33` }}>
                  <div className="ir-ind-top">
                    <span className="ir-ind-label" style={{ color: fcB }}>{t.fg_label}</span>
                    <span className="ir-ind-val" style={{ color: fcB }}>{fgB}</span>
                  </div>
                  <p className="ir-ind-desc">{t.fg_desc}</p>
                  <div className="ir-bar-wrap"><div className="ir-bar" style={{ width: `${fgB}%`, background: fcB }}/></div>
                </div>
              </div>
            </>
          )}

          {/* Structural Insight */}
          {insight && (
            <div className="ir-insight-block">
              <div className="ir-section-label">{t.insight_title}</div>
              <p className="ir-insight-body">{insight}</p>
            </div>
          )}

          {/* Adjustment recommendations */}
          {adjustments.length > 0 && (
            <div className="ir-adjust-block">
              <div className="ir-section-label">{t.adjust_title}</div>
              <div className="ir-adjust-list">
                {adjustments.map((adj: any, i: number) => (
                  <div key={i} className="ir-adjust-item" style={{ borderColor: `${adj.color}22` }}>
                    <div className="ir-adjust-header">
                      <div className="ir-adjust-dot" style={{ background: adj.color }} />
                      <span className="ir-adjust-title">{adj.title}</span>
                    </div>
                    <ul className="ir-adjust-items">
                      {adj.items?.map((item: string, j: number) => (
                        <li key={j} className="ir-adjust-item-row">
                          <span style={{ color: adj.color }}>→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Strategic Space Map */}
          <div className="ir-map-block">
            <div className="ir-section-label" style={{ marginBottom: "10px" }}>
              {lang === "zh" ? "Strategic Space Map" : "Strategic Space Map"}
            </div>
            <div className="ir-map-wrap">
              <svg viewBox="0 0 260 210" style={{ width: "100%", display: "block" }}>
                <defs>
                  <radialGradient id="rg-free" cx="25%" cy="20%" r="55%">
                    <stop offset="0%" stopColor="rgba(52,211,153,.07)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  <radialGradient id="rg-trap" cx="75%" cy="85%" r="55%">
                    <stop offset="0%" stopColor="rgba(252,165,165,.05)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
                <rect x="40" y="20" width="175" height="165" fill="url(#rg-free)" />
                <rect x="40" y="20" width="175" height="165" fill="url(#rg-trap)" />
                <line x1="40" y1="20" x2="40" y2="185" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
                <line x1="40" y1="185" x2="215" y2="185" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
                <line x1="127" y1="20" x2="127" y2="185" stroke="rgba(255,255,255,.04)" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="40" y1="102" x2="215" y2="102" stroke="rgba(255,255,255,.04)" strokeWidth="1" strokeDasharray="3,3" />
                <text x="44" y="36" fontSize="7.5" fill="rgba(52,211,153,.5)" fontFamily="sans-serif">
                  {lang === "zh" ? "战略自由区" : lang === "de" ? "Strategische Freiheit" : "Strategic Freedom"}
                </text>
                <text x="138" y="178" fontSize="7.5" fill="rgba(252,165,165,.4)" fontFamily="sans-serif">
                  {lang === "zh" ? "战略陷阱区" : lang === "de" ? "Strategische Falle" : "Strategic Trap"}
                </text>
                <text x="42" y="16" fontSize="6.5" fill="rgba(255,255,255,.25)" fontFamily="sans-serif">↑ Future Freedom</text>
                <text x="168" y="200" fontSize="6.5" fill="rgba(255,255,255,.25)" fontFamily="sans-serif">Lock-in Risk →</text>

                {/* Scenario A dot */}
                {(() => {
                  const dx = 40 + (lr / 100) * 175;
                  const dy = 185 - (ff / 100) * 165;
                  const name = scenarioName || (lang === "zh" ? "方案 A" : "A");
                  return (
                    <g>
                      <circle cx={dx} cy={dy} r="10" fill="#c8a96e" opacity=".12" />
                      <circle cx={dx} cy={dy} r="4" fill="#c8a96e" opacity=".4" />
                      <circle cx={dx} cy={dy} r="3" fill="#c8a96e" />
                      <text x={dx + 6} y={dy - 5} fontSize="7" fill="#c8a96e" fontFamily="sans-serif" fontWeight="600">
                        {name.length > 8 ? name.slice(0, 8) + "…" : name}
                      </text>
                    </g>
                  );
                })()}

                {/* Scenario B dot */}
                {hasB && (() => {
                  const dx = 40 + (lrB / 100) * 175;
                  const dy = 185 - (ffB / 100) * 165;
                  const name = nameBRaw || (lang === "zh" ? "方案 B" : "B");
                  return (
                    <g>
                      <circle cx={dx} cy={dy} r="10" fill="#a78bfa" opacity=".12" />
                      <circle cx={dx} cy={dy} r="4" fill="#a78bfa" opacity=".4" />
                      <circle cx={dx} cy={dy} r="3" fill="#a78bfa" />
                      <text x={dx + 6} y={dy - 5} fontSize="7" fill="#a78bfa" fontFamily="sans-serif" fontWeight="600">
                        {name.length > 8 ? name.slice(0, 8) + "…" : name}
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Actions */}
          <div className="ir-actions">
            <Link href={t.cockpit_href} className="ir-cockpit-btn">
              {t.cockpit_btn}
            </Link>
            <Link href={t.reanalyze_href} className="ir-reanalyze-btn">
              {t.reanalyze}
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.ir-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ir-inner{max-width:680px;margin:0 auto}

.ir-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.ir-back:hover{color:#f0f0f8}

.ir-header{margin-bottom:32px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.07)}
.ir-header-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ir-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.ir-id-chip{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#4b5563;background:#111118;border:1px solid rgba(255,255,255,.07);padding:2px 8px;border-radius:4px}
.ir-title{font-family:'Syne',sans-serif;font-size:clamp(22px,4vw,36px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:10px;line-height:1.2}
.ir-meta-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.ir-meta-item{display:flex;align-items:center;gap:6px}
.ir-meta-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280}
.ir-meta-value{font-size:12px;color:#9ca3af}
.ir-meta-sep{color:#374151}
.ir-scenario-desc{font-size:13px;color:#6b7280;line-height:1.7;font-style:italic;border-left:2px solid rgba(200,169,110,.25);padding-left:12px;margin-top:8px}

.ir-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}

.ir-context-block{background:#0d0d1a;border:1px solid rgba(167,139,250,.15);border-radius:12px;padding:16px;margin-bottom:16px}
.ir-context-body{font-size:13px;color:#d1d5db;line-height:1.85;font-style:italic}

.ir-scenario-header{display:flex;align-items:center;gap:10px;padding:8px 14px;border-left:3px solid;border-radius:0 8px 8px 0;background:rgba(255,255,255,.03);margin-bottom:10px}
.ir-scenario-name{font-family:'Syne',sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em}

.ir-indicators{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px}
@media(max-width:540px){.ir-indicators{grid-template-columns:1fr}}
.ir-ind{background:#111118;border:1px solid;border-radius:12px;padding:14px}
.ir-ind-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:3px}
.ir-ind-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:800;letter-spacing:.04em}
.ir-ind-val{font-family:'Syne',sans-serif;font-size:26px;font-weight:800;line-height:1}
.ir-ind-desc{font-size:11px;color:#6b7280;margin-bottom:9px}
.ir-bar-wrap{height:5px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden;margin-bottom:7px}
.ir-bar{height:100%;border-radius:3px;transition:width .6s}
.ir-ind-bottom{display:flex;justify-content:space-between;align-items:center}
.ir-bench-range{font-size:10px;color:#4b5563}
.ir-bench-label{font-size:10px;font-weight:600}

.ir-insight-block{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:12px;padding:16px;margin-bottom:14px}
.ir-insight-body{font-size:13px;color:#d1d5db;line-height:1.85;font-style:italic;margin-top:8px}

.ir-adjust-block{margin-bottom:14px}
.ir-adjust-list{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.ir-adjust-item{background:#111118;border:1px solid;border-radius:12px;padding:14px}
.ir-adjust-header{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.ir-adjust-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.ir-adjust-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8}
.ir-adjust-items{list-style:none;display:flex;flex-direction:column;gap:8px}
.ir-adjust-item-row{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:#d1d5db;line-height:1.7}
.ir-adjust-item-row span:first-child{flex-shrink:0;font-size:13px;margin-top:1px}

.ir-map-block{margin-bottom:20px}
.ir-map-wrap{background:#0a0a12;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:12px}

.ir-actions{display:flex;gap:10px;flex-wrap:wrap}
.ir-cockpit-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:11px 24px;border-radius:10px;transition:all .18s;flex:1;text-align:center}
.ir-cockpit-btn:hover{background:rgba(200,169,110,.16);border-color:rgba(200,169,110,.5)}
.ir-reanalyze-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);background:transparent;padding:11px 20px;border-radius:10px;transition:all .18s;text-align:center}
.ir-reanalyze-btn:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}

.ir-not-found{text-align:center;padding:60px 20px}
.ir-nf-title{font-family:'Syne',sans-serif;font-size:24px;font-weight:800;color:#f0f0f8;margin-bottom:10px}
.ir-nf-desc{font-size:14px;color:#6b7280;margin-bottom:24px;line-height:1.7}
`;
