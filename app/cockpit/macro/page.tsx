// app/cockpit/macro/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Lang = "zh" | "en" | "de";

async function getLang(): Promise<Lang> {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v as Lang;
  } catch {}
  return "zh";
}

async function getCurrentUser() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("gensiyo_id, display_name, org_name, preferred_lang")
      .eq("id", user.id)
      .single();
    return {
      id: user.id,
      email: user.email || "",
      gensiyoId: profile?.gensiyo_id || "",
      displayName: profile?.display_name || "",
      role: user.user_metadata?.role || "individual",
    };
  } catch { return null; }
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
  );
}

const DOMAIN_NAMES: Record<string, Record<Lang, string>> = {
  institutional: { zh: "制度耦合", en: "Institutional", de: "Institutionell" },
  talent:        { zh: "人才教育", en: "Talent & Education", de: "Talent & Bildung" },
  narrative:     { zh: "叙事结构", en: "Narrative", de: "Narrativ" },
  cognitive:     { zh: "认知资本", en: "Cognitive Capital", de: "Kognitives Kapital" },
};

const WINDOW_COLORS: Record<string, string> = {
  open: "#34d399", narrowing: "#fbbf24", critical: "#f97316", closed: "#f87171"
};

const WINDOW_LABELS: Record<string, Record<Lang, string>> = {
  open:      { zh: "开放", en: "Open", de: "Offen" },
  narrowing: { zh: "收窄中", en: "Narrowing", de: "Verengernd" },
  critical:  { zh: "临界", en: "Critical", de: "Kritisch" },
  closed:    { zh: "关闭", en: "Closed", de: "Geschlossen" },
};

const T = {
  zh: {
    title: "MACRO COCKPIT",
    subtitle: "宏观认知演化轨迹",
    new_analysis: "新建分析 →",
    no_analyses: "暂无宏观分析记录",
    no_analyses_desc: "每一次分析都是理解世界的新坐标。随着探索积累，你会看见系统如何运作。",
    start: "开始第一次分析 →",
    map_title: "探索地图",
    map_desc: "你分析过的系统与情境",
    evolution_title: "认知演化",
    evolution_desc: "你对复杂系统的理解如何随时间深化",
    insight_title: "核心洞察",
    leverage_title: "杠杆点",
    window_title: "调整窗口",
    domains_title: "分析维度",
    view: "查看详情 →",
    micro_link: "← Micro Cockpit",
    meso_link: "← Meso Cockpit",
    total: "次分析",
    domains_covered: "个耦合域",
    latest: "最新分析",
  },
  en: {
    title: "MACRO COCKPIT",
    subtitle: "Macro Cognitive Evolution Trajectory",
    new_analysis: "New Analysis →",
    no_analyses: "No macro analysis records yet",
    no_analyses_desc: "Every analysis is a new coordinate in understanding the world. As exploration accumulates, you begin to see how systems actually work.",
    start: "Start your first analysis →",
    map_title: "Exploration Map",
    map_desc: "The systems and situations you have analyzed",
    evolution_title: "Cognitive Evolution",
    evolution_desc: "How your understanding of complex systems deepens over time",
    insight_title: "Core Insight",
    leverage_title: "Leverage Points",
    window_title: "Adjustment Window",
    domains_title: "Analysis Dimensions",
    view: "View Details →",
    micro_link: "← Micro Cockpit",
    meso_link: "← Meso Cockpit",
    total: "analyses",
    domains_covered: "domains covered",
    latest: "Latest Analysis",
  },
  de: {
    title: "MAKRO COCKPIT",
    subtitle: "Makro-Kognitive Evolutionslaufbahn",
    new_analysis: "Neue Analyse →",
    no_analyses: "Noch keine Makro-Analyseaufzeichnungen",
    no_analyses_desc: "Jede Analyse ist eine neue Koordinate im Verständnis der Welt.",
    start: "Erste Analyse starten →",
    map_title: "Erkundungskarte",
    map_desc: "Die Systeme und Situationen, die Sie analysiert haben",
    evolution_title: "Kognitive Evolution",
    evolution_desc: "Wie sich Ihr Verständnis komplexer Systeme mit der Zeit vertieft",
    insight_title: "Kernerkenntnisse",
    leverage_title: "Hebelpunkte",
    window_title: "Anpassungsfenster",
    domains_title: "Analysedimensionen",
    view: "Details →",
    micro_link: "← Mikro Cockpit",
    meso_link: "← Meso Cockpit",
    total: "Analysen",
    domains_covered: "Domänen abgedeckt",
    latest: "Neueste Analyse",
  },
};

export default async function MacroCockpitPage() {
  const lang = await getLang();
  const t = T[lang];
  const currentUser = await getCurrentUser();
  const userId = currentUser?.id ?? null;

  // Fetch macro analyses
  let analyses: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("macro_analyses")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    analyses = data ?? [];
  } catch { analyses = []; }

  // Compute stats
  const totalAnalyses = analyses.length;
  const allDomains = new Set<string>();
  analyses.forEach((a: any) => (a.domains ?? []).forEach((d: string) => allDomains.add(d)));
  const latestAnalysis = analyses[0];

  // Window phase distribution
  const windowCounts: Record<string, number> = {};
  analyses.forEach((a: any) => {
    const wp = a.analysis_json?.window_assessment?.current_phase ?? a.window_phase ?? "unknown";
    windowCounts[wp] = (windowCounts[wp] ?? 0) + 1;
  });

  const gold = "#c8a96e";
  const purple = "#a78bfa";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=Syne:wght@500;700;800&family=DM+Mono:wght@300;400&display=swap');
        .mc-card { transition: border-color .18s; }
        .mc-card:hover { border-color: rgba(167,139,250,.2) !important; }
        .mc-link { color: #6b7280; text-decoration: none; transition: color .15s; }
        .mc-link:hover { color: #f0f0f8; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: "'DM Mono', monospace" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            {currentUser && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "rgba(167,139,250,.06)", border: "1px solid rgba(167,139,250,.15)", borderRadius: 10, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 15, fontWeight: 700, color: "#c4b5fd", letterSpacing: ".04em" }}>{currentUser.gensiyoId}</span>
                  <span style={{ fontSize: 13, color: "#f0f0f8" }}>{currentUser.displayName}</span>
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: purple, textTransform: "uppercase" }}>
                  {lang === "zh" ? "宏观分析者" : lang === "de" ? "Makro-Analyst" : "Macro Analyst"}
                </span>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: ".12em", color: "#f0f0f8" }}>{t.title}</h1>
                <p style={{ fontSize: 12, color: "#4b5563", marginTop: 4 }}>{t.subtitle}</p>
              </div>
              <Link href="/gen-invest/macro/decision" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: purple, textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", background: "rgba(167,139,250,.08)", padding: "8px 16px", borderRadius: 8 }}>
                {t.new_analysis}
              </Link>
            </div>

            {/* Navigation */}
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <Link href="/cockpit" className="mc-link" style={{ fontFamily: "'DM Mono', monospace", fontSize: 11 }}>{t.micro_link}</Link>
              <span style={{ color: "#1f2937" }}>·</span>
              <Link href="/cockpit/org" className="mc-link" style={{ fontFamily: "'DM Mono', monospace", fontSize: 11 }}>{t.meso_link}</Link>
              <span style={{ color: "#1f2937" }}>·</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: purple }}>Macro</span>
            </div>
          </div>

          {/* Empty state */}
          {totalAnalyses === 0 ? (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "48px 32px", textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 48, fontWeight: 200, color: "#1f2937", marginBottom: 16 }}>◎</div>
              <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 8 }}>{t.no_analyses}</p>
              <p style={{ fontSize: 12, color: "#4b5563", lineHeight: 1.8, maxWidth: 480, margin: "0 auto 24px" }}>{t.no_analyses_desc}</p>
              <Link href="/gen-invest/macro/decision" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: purple, textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", background: "rgba(167,139,250,.08)", padding: "10px 24px", borderRadius: 8 }}>
                {t.start}
              </Link>
            </div>
          ) : (
            <>
              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
                {[
                  { label: t.total, value: totalAnalyses, color: purple },
                  { label: t.domains_covered, value: allDomains.size, color: "#60a5fa" },
                  { label: lang === "zh" ? "最常见窗口" : "Most common window",
                    value: Object.entries(windowCounts).sort(([,a],[,b]) => b-a)[0]?.[0] ?? "—",
                    color: WINDOW_COLORS[Object.entries(windowCounts).sort(([,a],[,b]) => b-a)[0]?.[0]] ?? gold,
                    isText: true },
                ].map((stat, i) => (
                  <div key={i} style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: stat.isText ? 14 : 28, fontWeight: stat.isText ? 600 : 800, color: stat.color, lineHeight: 1 }}>
                      {stat.isText ? WINDOW_LABELS[stat.value as string]?.[lang] ?? stat.value : stat.value}
                    </div>
                    <div style={{ fontSize: 10, color: "#4b5563", marginTop: 4, letterSpacing: ".08em" }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Exploration map — domain coverage */}
              <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: purple, marginBottom: 4 }}>
                  {t.map_title}
                </div>
                <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.map_desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {Object.entries(DOMAIN_NAMES).map(([id, names]) => {
                    const count = analyses.filter((a: any) => (a.domains ?? []).includes(id)).length;
                    const pct = totalAnalyses > 0 ? Math.round(count / totalAnalyses * 100) : 0;
                    const active = count > 0;
                    return (
                      <div key={id} style={{ background: "#0d0d14", borderRadius: 8, padding: "10px 14px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                          <span style={{ fontSize: 11, color: active ? purple : "#374151", fontFamily: "'DM Mono', monospace" }}>{names[lang]}</span>
                          <span style={{ fontSize: 10, color: active ? purple : "#374151" }}>{count}次</span>
                        </div>
                        <div style={{ height: 3, background: "rgba(255,255,255,.04)", borderRadius: 2 }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: active ? purple : "#1f2937", borderRadius: 2, transition: "width .4s" }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Analysis timeline */}
              <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#60a5fa", marginBottom: 4 }}>
                  {t.evolution_title}
                </div>
                <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.evolution_desc}</p>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {analyses.map((a: any, idx: number) => {
                    const analysis = a.analysis_json;
                    const windowPhase = analysis?.window_assessment?.current_phase ?? a.window_phase ?? "unknown";
                    const windowColor = WINDOW_COLORS[windowPhase] ?? "#6b7280";
                    const domains = a.domains ?? [];
                    const title = a.context_title || (a.context?.slice(0, 40) + "...");
                    const isLatest = idx === 0;

                    return (
                      <div key={a.id} className="mc-card" style={{ background: "#0d0d14", border: `1px solid ${isLatest ? "rgba(167,139,250,.2)" : "rgba(255,255,255,.06)"}`, borderRadius: 10, padding: "14px 18px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                          <div style={{ flex: 1 }}>
                            {isLatest && (
                              <span style={{ fontSize: 9, letterSpacing: ".15em", color: purple, textTransform: "uppercase", marginBottom: 4, display: "block" }}>{t.latest}</span>
                            )}
                            <p style={{ fontFamily: "'Fraunces', serif", fontSize: 14, fontWeight: 300, color: "#f0ede6", lineHeight: 1.4 }}>
                              {title}
                            </p>
                            <p style={{ fontSize: 10, color: "#4b5563", marginTop: 4 }}>
                              {formatDate(new Date(a.created_at), lang)}
                            </p>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: windowColor }} />
                            <span style={{ fontSize: 10, color: windowColor, letterSpacing: ".08em" }}>
                              {WINDOW_LABELS[windowPhase]?.[lang] ?? windowPhase}
                            </span>
                          </div>
                        </div>

                        {/* Domains */}
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                          {domains.map((d: string) => (
                            <span key={d} style={{ fontSize: 9, letterSpacing: ".08em", color: purple, background: "rgba(167,139,250,.1)", border: "1px solid rgba(167,139,250,.2)", padding: "2px 8px", borderRadius: 4 }}>
                              {DOMAIN_NAMES[d]?.[lang] ?? d}
                            </span>
                          ))}
                        </div>

                        {/* Core insight preview */}
                        {analysis?.structural_insight && (
                          <p style={{ fontSize: 11, color: "#6b7280", lineHeight: 1.7, fontStyle: "italic", borderLeft: "2px solid rgba(167,139,250,.2)", paddingLeft: 10 }}>
                            {analysis.structural_insight.slice(0, 120)}...
                          </p>
                        )}

                        {/* Leverage points preview */}
                        {analysis?.leverage_points?.length > 0 && (
                          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                            {analysis.leverage_points.slice(0, 2).map((lp: any, i: number) => (
                              <div key={i} style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                                <span style={{ color: purple, fontSize: 10, flexShrink: 0 }}>→</span>
                                <span style={{ fontSize: 10, color: "#4b5563", lineHeight: 1.5 }}>{lp.intervention?.slice(0, 80)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Window phase distribution */}
              {Object.keys(windowCounts).length > 0 && (
                <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: gold, marginBottom: 16 }}>
                    {t.window_title}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {Object.entries(windowCounts).map(([phase, count]) => {
                      const color = WINDOW_COLORS[phase] ?? "#6b7280";
                      return (
                        <div key={phase} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: `${color}10`, border: `1px solid ${color}33`, borderRadius: 8 }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
                          <span style={{ fontSize: 11, color: color }}>{WINDOW_LABELS[phase]?.[lang] ?? phase}</span>
                          <span style={{ fontSize: 10, color: "#4b5563" }}>× {count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <Link href="/gen-invest/macro/decision" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: purple, textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", background: "rgba(167,139,250,.08)", padding: "10px 28px", borderRadius: 8, display: "inline-block" }}>
                  {lang === "zh" ? "继续探索新的系统 →" : lang === "de" ? "Neues System erkunden →" : "Explore a new system →"}
                </Link>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
}


