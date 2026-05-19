// app/cockpit/org/page.tsx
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

async function getCurrentOrg() {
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
      orgName: profile?.org_name || "",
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

const T = {
  zh: {
    title: "MESO COCKPIT",
    subtitle: "组织认知基础设施工作台",
    new_scan: "新建扫描 →",
    new_decision: "+ 新建决策分析",
    org_health: "组织认知健康",
    org_health_desc: "基于 OCE™ 三维评估",
    no_scan: "暂无扫描记录",
    no_scan_desc: "完成一次 OCE™ Quick Scan，组织认知健康状态将显示在这里。",
    run_scan: "运行 Quick Scan →",
    decisions: "组织决策记录",
    no_decisions: "暂无组织决策记录",
    no_decisions_desc: "使用 IRM-09 分析组织战略、市场进入或技术决策。",
    run_irm09: "前往 IRM-09 →",
    team_map: "团队认知图谱",
    team_map_desc: "团队成员完成 IRM 01-04 后，认知覆盖图谱将显示在这里",
    invite: "邀请团队成员 →",
    workshop: "Workshop 记录",
    no_workshop: "暂无 Workshop 记录",
    run_workshop: "创建 Workshop →",
    csi: "内核稳定",
    ii: "洞察指数",
    dfl: "决策自由度",
    view: "查看详情 →",
    micro_link: "← 个人 Cockpit",
    macro_link: "Macro Cockpit →",
    score_low: "高风险",
    score_mid: "需关注",
    score_high: "健康",
    ff: "Future Freedom",
    lr: "Lock-in Risk",
    fg: "Fragility",
    trend: "决策结构趋势",
  },
  en: {
    title: "MESO COCKPIT",
    subtitle: "Organizational Cognitive Infrastructure Workbench",
    new_scan: "New Scan →",
    new_decision: "+ New Decision Analysis",
    org_health: "Organizational Cognitive Health",
    org_health_desc: "Based on OCE™ three-dimensional assessment",
    no_scan: "No scan records yet",
    no_scan_desc: "Complete an OCE™ Quick Scan to see organizational cognitive health status.",
    run_scan: "Run Quick Scan →",
    decisions: "Organizational Decision Records",
    no_decisions: "No organizational decision records yet",
    no_decisions_desc: "Use IRM-09 to analyze organizational strategy, market entry, or technology decisions.",
    run_irm09: "Go to IRM-09 →",
    team_map: "Team Cognitive Map",
    team_map_desc: "After team members complete IRM 01-04, the cognitive coverage map will appear here",
    invite: "Invite Team Members →",
    workshop: "Workshop Records",
    no_workshop: "No Workshop records yet",
    run_workshop: "Create Workshop →",
    csi: "Core Stability",
    ii: "Insight Index",
    dfl: "Decision Freedom",
    view: "View Details →",
    micro_link: "← Individual Cockpit",
    macro_link: "Macro Cockpit →",
    score_low: "High Risk",
    score_mid: "Needs Attention",
    score_high: "Healthy",
    ff: "Future Freedom",
    lr: "Lock-in Risk",
    fg: "Fragility",
    trend: "Decision Structure Trend",
  },
  de: {
    title: "MESO COCKPIT",
    subtitle: "Organisationaler Kognitiver Infrastruktur-Arbeitsplatz",
    new_scan: "Neuer Scan →",
    new_decision: "+ Neue Entscheidungsanalyse",
    org_health: "Organisationale Kognitive Gesundheit",
    org_health_desc: "Basierend auf OCE™ dreidimensionaler Bewertung",
    no_scan: "Noch keine Scan-Aufzeichnungen",
    no_scan_desc: "Führen Sie einen OCE™ Quick Scan durch.",
    run_scan: "Quick Scan starten →",
    decisions: "Organisationale Entscheidungsaufzeichnungen",
    no_decisions: "Noch keine organisationalen Entscheidungsaufzeichnungen",
    no_decisions_desc: "Verwenden Sie IRM-09 für Organisationsstrategie, Markteintritt oder Technologieentscheidungen.",
    run_irm09: "Zu IRM-09 →",
    team_map: "Team Kognitive Karte",
    team_map_desc: "Nachdem Teammitglieder IRM 01-04 abgeschlossen haben, erscheint die Karte hier",
    invite: "Teammitglieder einladen →",
    workshop: "Workshop-Aufzeichnungen",
    no_workshop: "Noch keine Workshop-Aufzeichnungen",
    run_workshop: "Workshop erstellen →",
    csi: "Kernstabilität",
    ii: "Einblicksindex",
    dfl: "Entscheidungsfreiheit",
    view: "Details ansehen →",
    micro_link: "← Individuelles Cockpit",
    macro_link: "Makro Cockpit →",
    score_low: "Hohes Risiko",
    score_mid: "Aufmerksamkeit nötig",
    score_high: "Gesund",
    ff: "Future Freedom",
    lr: "Lock-in Risk",
    fg: "Fragility",
    trend: "Entscheidungsstrukturtrend",
  },
};

function scoreColor(s: number, max: number) {
  const pct = s / max;
  return pct >= 0.67 ? "#34d399" : pct >= 0.44 ? "#fbbf24" : "#fca5a5";
}

function fragColor(v: number) {
  return v < 40 ? "#34d399" : v < 65 ? "#fbbf24" : "#fca5a5";
}

export default async function MesoCockpitPage() {
  const lang = await getLang();
  const t = T[lang];
  const currentOrg = await getCurrentOrg();
  const userId = currentOrg?.id ?? null;

  // ── Fetch OCE Quick Scan results ──────────────────────────────────────────
  let orgAssessments: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("org_assessments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    orgAssessments = data ?? [];
  } catch { orgAssessments = []; }

  // ── Fetch workshop sessions ───────────────────────────────────────────────
  let workshopSessions: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("org_irm_sessions")
      .select("id, title, description, format, status, stage, created_at")
      .order("created_at", { ascending: false })
      .limit(5);
    if (userId) q = q.eq("created_by", userId) as any;
    const { data } = await q;
    workshopSessions = data ?? [];
  } catch { workshopSessions = []; }

  // ── Fetch org IRM-09 decisions ────────────────────────────────────────────
  let orgDecisions: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("irm_decisions")
      .select("id, template_slug, title, scoring_json, combined_insight_json, created_at")
      .in("template_slug", ["org-strategy", "market-entry", "tech-decision",
        "relocation", "startup", "investment", "custom"])
      .order("created_at", { ascending: false })
      .limit(10);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    orgDecisions = (data ?? []).map((d: any) => ({
      id: d.id,
      templateSlug: d.template_slug,
      title: d.title,
      scoringJson: d.scoring_json,
      combinedInsightJson: d.combined_insight_json,
      createdAt: d.created_at,
    }));
  } catch { orgDecisions = []; }

  // ── FF trend for org decisions ────────────────────────────────────────────
  const ffValues = orgDecisions
    .slice(0, 5).reverse()
    .map((d: any) => d.scoringJson?.futureFreedom ?? 0)
    .filter((v: number) => v > 0);

  const latestScan = orgAssessments[0];
  const csi = latestScan?.csi ?? 0;
  const ii  = latestScan?.ii  ?? 0;
  const dfl = latestScan?.dfl ?? 0;
  const totalScore = csi + ii + dfl;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@300;400&display=swap');
        .cp-card { transition: border-color .18s, background .18s; }
        .cp-card:hover { border-color: rgba(255,255,255,.14) !important; }
        .cp-link { color: #9ca3af; text-decoration: none; transition: color .15s; }
        .cp-link:hover { color: #f0f0f8; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            {/* Org ID banner */}
            {currentOrg && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "rgba(96,165,250,.06)", border: "1px solid rgba(96,165,250,.15)", borderRadius: 10, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 15, fontWeight: 700, color: "#93c5fd", letterSpacing: ".04em" }}>{currentOrg.gensiyoId}</span>
                  <span style={{ fontSize: 13, color: "#f0f0f8", fontWeight: 500 }}>{currentOrg.orgName || currentOrg.displayName}</span>
                  <span style={{ fontSize: 11, color: "#6b7280" }}>{currentOrg.email}</span>
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: "#60a5fa", textTransform: "uppercase" }}>
                  {lang === "zh" ? "组织" : lang === "de" ? "Organisation" : "Organization"}
                </span>
              </div>
            )}

            {/* Title row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: ".55rem", letterSpacing: ".25em", color: "#60a5fa", textTransform: "uppercase", marginBottom: ".4rem" }}>
                  {currentOrg?.orgName || "MESO LAYER"}
                </p>
                <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 36, fontWeight: 200, letterSpacing: "-.01em", color: "#f0ede6" }}>{t.title}</h1>
                <p style={{ fontSize: 12, color: "#4b5563", marginTop: 4, fontFamily: "'DM Mono', monospace", letterSpacing: ".06em" }}>{t.subtitle}</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", background: "rgba(200,169,110,.08)", padding: "8px 16px", borderRadius: 8 }}>
                  {t.new_decision}
                </Link>
              </div>
            </div>

            {/* Navigation between cockpit layers */}
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <Link href="/cockpit" style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#4b5563", textDecoration: "none" }}>{t.micro_link}</Link>
              <span style={{ color: "#1f2937" }}>·</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#60a5fa" }}>Meso</span>
              <span style={{ color: "#1f2937" }}>·</span>
              <Link href="/cockpit/macro" style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#4b5563", textDecoration: "none" }}>{t.macro_link}</Link>
            </div>
          </div>

          {/* ── OCE™ Health Status ──────────────────────────────────────────── */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#60a5fa", marginBottom: 4 }}>
                  OCE™ · {t.org_health}
                </div>
                <p style={{ fontSize: 12, color: "#4b5563" }}>{t.org_health_desc}</p>
              </div>
              <Link href="/organizations/quick-scan" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#60a5fa", textDecoration: "none", border: "1px solid rgba(96,165,250,.3)", padding: "6px 14px", borderRadius: 8 }}>
                {t.new_scan}
              </Link>
            </div>

            {orgAssessments.length === 0 ? (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div style={{ fontSize: 24, color: "#374151", marginBottom: 12 }}>◎</div>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 }}>{t.no_scan}</p>
                <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.no_scan_desc}</p>
                <Link href="/organizations/quick-scan" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#60a5fa", textDecoration: "none", border: "1px solid rgba(96,165,250,.3)", background: "rgba(96,165,250,.08)", padding: "8px 20px", borderRadius: 8 }}>
                  {t.run_scan}
                </Link>
              </div>
            ) : (
              <>
                {/* Overall score */}
                <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 18px", background: `${scoreColor(totalScore, 27)}10`, border: `1px solid ${scoreColor(totalScore, 27)}33`, borderRadius: 10, marginBottom: 16 }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: scoreColor(totalScore, 27), lineHeight: 1 }}>{totalScore}</div>
                    <div style={{ fontSize: 10, color: "#6b7280", marginTop: 2 }}>/ 27</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 4, background: "rgba(255,255,255,.06)", borderRadius: 2, marginBottom: 8 }}>
                      <div style={{ height: "100%", width: `${Math.round(totalScore/27*100)}%`, background: scoreColor(totalScore, 27), borderRadius: 2 }} />
                    </div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, color: scoreColor(totalScore, 27) }}>
                      {totalScore >= 18 ? t.score_high : totalScore >= 12 ? t.score_mid : t.score_low}
                    </div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>{formatDate(new Date(latestScan.created_at), lang)}</div>
                  </div>
                </div>

                {/* Three dimensions */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  {[
                    { label: t.csi, score: csi, color: "#60a5fa" },
                    { label: t.ii,  score: ii,  color: "#a78bfa" },
                    { label: t.dfl, score: dfl, color: "#c8a96e" },
                  ].map(dim => (
                    <div key={dim.label} style={{ background: "#0d0d14", borderRadius: 8, padding: "10px 12px" }}>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: dim.color, marginBottom: 4 }}>{dim.label}</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: scoreColor(dim.score, 9), lineHeight: 1 }}>{dim.score}</div>
                      <div style={{ marginTop: 6, height: 3, background: "rgba(255,255,255,.06)", borderRadius: 2 }}>
                        <div style={{ height: "100%", width: `${Math.round(dim.score/9*100)}%`, background: scoreColor(dim.score, 9), borderRadius: 2 }} />
                      </div>
                      <div style={{ fontSize: 9, color: "#4b5563", marginTop: 3 }}>/ 9</div>
                    </div>
                  ))}
                </div>

                {/* History */}
                {orgAssessments.length > 1 && (
                  <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {orgAssessments.slice(1, 4).map((a: any) => (
                      <div key={a.id} style={{ fontSize: 11, color: "#4b5563", background: "rgba(255,255,255,.03)", padding: "4px 10px", borderRadius: 6, border: "1px solid rgba(255,255,255,.06)" }}>
                        {a.csi + a.ii + a.dfl}/27 · {formatDate(new Date(a.created_at), lang)}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* ── Team Cognitive Map (placeholder) ───────────────────────────── */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#a78bfa", marginBottom: 4 }}>
                  {t.team_map}
                </div>
                <p style={{ fontSize: 12, color: "#4b5563" }}>{t.team_map_desc}</p>
              </div>
              <Link href="/organizations/workshop" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#a78bfa", textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", padding: "6px 14px", borderRadius: 8 }}>
                {t.invite}
              </Link>
            </div>

            {/* 9D coverage placeholder */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
              {[
                { zh:"认知驱动力", en:"Cognitive Drive", de:"Kognitiver Antrieb" },
                { zh:"知识边界", en:"Knowledge Boundaries", de:"Wissensrahmen" },
                { zh:"信息处理", en:"Information Processing", de:"Informationsverarbeitung" },
                { zh:"决策模式", en:"Decision Pattern", de:"Entscheidungsmuster" },
                { zh:"耦合风险", en:"Coupling Risk", de:"Kopplungsrisiko" },
                { zh:"战略预见", en:"Strategic Foresight", de:"Strategische Voraussicht" },
                { zh:"反事实思考", en:"Counterfactual", de:"Kontrafaktisch" },
                { zh:"证据解读", en:"Evidence", de:"Beweise" },
                { zh:"协调能力", en:"Coordination", de:"Koordination" },
              ].map((dim, i) => (
                <div key={i} style={{ background: "#0d0d14", borderRadius: 6, padding: "8px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1f2937", flexShrink: 0 }} />
                  <span style={{ fontSize: 10, color: "#4b5563", fontFamily: "'DM Mono', monospace" }}>{dim[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Org Decision Records ────────────────────────────────────────── */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#c8a96e" }}>
                {t.decisions}
              </div>
              <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", padding: "5px 12px", borderRadius: 7 }}>
                {t.new_decision}
              </Link>
            </div>

            {orgDecisions.length === 0 ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <p style={{ fontSize: 13, color: "#374151", marginBottom: 8 }}>{t.no_decisions}</p>
                <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.no_decisions_desc}</p>
                <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", background: "rgba(200,169,110,.08)", padding: "8px 20px", borderRadius: 8 }}>
                  {t.run_irm09}
                </Link>
              </div>
            ) : (
              <>
                {/* FF trend */}
                {ffValues.length >= 2 && (() => {
                  const W = 280, H = 50;
                  const min = Math.min(...ffValues), max = Math.max(...ffValues);
                  const range = max - min || 1;
                  const pts = ffValues.map((v, i) => `${(i/(ffValues.length-1))*W},${H-((v-min)/range)*(H-10)-5}`).join(" ");
                  return (
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 10, color: "#4b5563", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>{t.trend}</div>
                      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: 300, display: "block", overflow: "visible" }}>
                        <polyline points={pts} fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinejoin="round"/>
                        {ffValues.map((v, i) => {
                          const x = (i/(ffValues.length-1))*W;
                          const y = H-((v-min)/range)*(H-10)-5;
                          return <g key={i}><circle cx={x} cy={y} r="3" fill="#60a5fa"/><text x={x} y={y-7} fontSize="9" fill="#60a5fa" textAnchor="middle">{v}</text></g>;
                        })}
                      </svg>
                    </div>
                  );
                })()}

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {orgDecisions.slice(0, 5).map((d: any) => {
                    const s = d.scoringJson as any;
                    const ff = s?.futureFreedom ?? 0, lr = s?.lockIn ?? 0, fg = s?.fragility ?? 0;
                    return (
                      <div key={d.id} className="cp-card" style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "12px 16px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                          <div>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: "#f0f0f8", marginBottom: 2 }}>{d.title || d.templateSlug}</div>
                            <div style={{ fontSize: 11, color: "#6b7280" }}>{formatDate(new Date(d.createdAt), lang)}</div>
                          </div>
                          <Link href={`/gen-invest/irm/irm-09/result/${d.id}`} className="cp-link" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,.08)", padding: "4px 10px", borderRadius: 7 }}>
                            {t.view}
                          </Link>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                          {[{label:t.ff,v:ff,c:"#60a5fa"},{label:t.lr,v:lr,c:"#fca5a5"},{label:t.fg,v:fg,c:fragColor(fg)}].map(ind => (
                            <div key={ind.label} style={{ background: "#0a0a12", borderRadius: 6, padding: "6px 8px" }}>
                              <div style={{ fontSize: 8, fontWeight: 700, color: ind.c, marginBottom: 2, letterSpacing: ".08em" }}>{ind.label}</div>
                              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: ind.c }}>{ind.v}</div>
                              <div style={{ marginTop: 4, height: 2, background: "rgba(255,255,255,.06)", borderRadius: 1 }}>
                                <div style={{ height: "100%", width: `${ind.v}%`, background: ind.c, borderRadius: 1 }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* ── Workshop Records (placeholder) ─────────────────────────────── */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#34d399" }}>
                {t.workshop}
              </div>
              <Link href="/organizations/workshop" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#34d399", textDecoration: "none", border: "1px solid rgba(52,211,153,.3)", padding: "5px 12px", borderRadius: 7 }}>
                {t.run_workshop}
              </Link>
            </div>
            {workshopSessions.length === 0 ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <p style={{ fontSize: 12, color: "#374151", marginBottom: 4 }}>{t.no_workshop}</p>
                <p style={{ fontSize: 11, color: "#1f2937" }}>
                  {lang === "zh" ? "完成一次 Workshop 后，团队认知分析将显示在这里" :
                   lang === "de" ? "Nach einem Workshop erscheint die Team-Analyse hier" :
                   "Complete a Workshop to see team cognitive analysis here"}
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {workshopSessions.map((ws: any) => {
                  const stageColors = ["#60a5fa","#a78bfa","#c8a96e","#34d399","#f97316","#60a5fa"];
                  const stageColor = stageColors[(ws.stage ?? 1) - 1] ?? "#c8a96e";
                  const isComplete = ws.status === "completed";
                  return (
                    <div key={ws.id} style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "12px 16px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontFamily: "'Fraunces', serif", fontSize: 13, fontWeight: 300, color: "#f0ede6", marginBottom: 3 }}>{ws.title}</p>
                          <p style={{ fontSize: 10, color: "#4b5563" }}>
                            {formatDate(new Date(ws.created_at), lang)}
                            {ws.format && <span style={{ marginLeft: 6, color: "#374151" }}>· {ws.format}</span>}
                          </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: isComplete ? "#34d399" : stageColor }} />
                          <span style={{ fontSize: 9, color: isComplete ? "#34d399" : stageColor, letterSpacing: ".08em" }}>
                            {isComplete
                              ? (lang === "zh" ? "已完成" : "Complete")
                              : (lang === "zh" ? `阶段 ${ws.stage ?? 1}/6` : `Stage ${ws.stage ?? 1}/6`)}
                          </span>
                        </div>
                      </div>
                      {ws.description && (
                        <p style={{ fontSize: 11, color: "#4b5563", lineHeight: 1.5, marginBottom: 8 }}>
                          {ws.description.slice(0, 80)}{ws.description.length > 80 ? "..." : ""}
                        </p>
                      )}
                      <div style={{ display: "flex", gap: 6 }}>
                        <a href={`/organizations/workshop/session/${ws.id}${isComplete ? "/result" : ""}`}
                          style={{ fontSize: 10, color: "#a78bfa", fontFamily: "'DM Mono',monospace", textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", padding: "3px 8px", borderRadius: 4 }}>
                          {isComplete
                            ? (lang === "zh" ? "查看结果 →" : "View Result →")
                            : (lang === "zh" ? "继续 →" : "Continue →")}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}


