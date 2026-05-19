// app/cockpit/page.tsx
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
      .select("gensiyo_id, preferred_lang")
      .eq("id", user.id)
      .single();
    return {
      id: user.id,
      email: user.email || "",
      gensiyoId: profile?.gensiyo_id || "",
      role: user.user_metadata?.role || "individual",
    };
  } catch {
    return null;
  }
}

function fragColor(v: number) {
  return v < 40 ? "#34d399" : v < 65 ? "#fbbf24" : "#fca5a5";
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
  );
}

const MODULE_NAMES: Record<string, Record<Lang, string>> = {
  "irm-01": { zh: "认知驱动力", en: "Cognitive Drive", de: "Kognitiver Antrieb" },
  "irm-02": { zh: "知识框架边界", en: "Knowledge Boundaries", de: "Wissensrahmen" },
  "irm-03": { zh: "信息处理盲区", en: "Processing Blind Spots", de: "Verarbeitungsblindspots" },
  "irm-04": { zh: "判断决策模式", en: "Decision Pattern", de: "Entscheidungsmuster" },
  "irm-05": { zh: "决策风险架构", en: "Decision Risk", de: "Entscheidungsrisiko" },
};

const MODULE_DESC: Record<string, Record<Lang, string>> = {
  "irm-01": { zh: "识别决策驱动力类型", en: "Identify decision driver type", de: "Entscheidungstreiber identifizieren" },
  "irm-02": { zh: "识别知识框架边界", en: "Identify knowledge framework boundaries", de: "Wissensrahmen identifizieren" },
  "irm-03": { zh: "识别信息处理盲区", en: "Identify information processing blind spots", de: "Verarbeitungsblindspots identifizieren" },
  "irm-04": { zh: "识别判断决策模式", en: "Identify judgment and decision patterns", de: "Entscheidungsmuster identifizieren" },
  "irm-05": { zh: "分析决策耦合性·惯性·可逆性·偏误激活", en: "Analyse coupling·inertia·reversibility·bias activation", de: "Kopplung·Trägheit·Reversibilität analysieren" },
};

const MODULE_HREF: Record<string, string> = {
  "irm-01": "/mirror/irm-01/result",
  "irm-02": "/mirror/irm-02/result",
  "irm-03": "/mirror/irm-03/result",
  "irm-04": "/mirror/irm-04/result",
  "irm-05": "/mirror/irm-05/result",
};

const T = {
  zh: {
    title: "COCKPIT",
    new_analysis: "+ 新建分析",
    trajectory: "决策轨迹",
    trajectory_desc: "追踪你的决策结构如何随时间变化",
    empty_title: "暂无决策记录",
    empty_desc: "完成一次 IRM-09 分析并保存，记录将显示在这里。",
    empty_cta: "前往 IRM-09 →",
    cognitive_state: "认知状态记录",
    replay_title: "Replay 双轨记录",
    sandbox_title: "训练记录",
    view: "查看结果 →",
    view_delta: "查看 Delta →",
    pending_track_a: "等待 Track A 评估",
    irm_trend: "认知发展轨迹",
    irm_trend_desc: "IRM 框架弹性与风险偏误随时间变化",
    bias_trend: "偏误激活趋势",
    delta_trend: "验证偏误系数趋势",
    delta_trend_desc: "Delta 收敛 = 自我认知在校准中",
    converging: "↓ 收敛中——校准在改善",
    diverging: "↑ 偏离中——需要关注",
  },
  en: {
    title: "COCKPIT",
    new_analysis: "+ New Analysis",
    trajectory: "Decision Trajectory",
    trajectory_desc: "Track how your decision structure changes over time",
    empty_title: "No decision records yet",
    empty_desc: "Complete an IRM-09 analysis and save it. Records will appear here.",
    empty_cta: "Go to IRM-09 →",
    cognitive_state: "Cognitive State Records",
    replay_title: "Replay Dual-Track Records",
    sandbox_title: "Training Records",
    view: "View Result →",
    view_delta: "View Delta →",
    pending_track_a: "Awaiting Track A evaluation",
    irm_trend: "Cognitive Development",
    irm_trend_desc: "IRM framework elasticity and bias activation over time",
    bias_trend: "Bias Activation Trend",
    delta_trend: "Validation Bias Δ Trend",
    delta_trend_desc: "Delta convergence = self-perception calibrating",
    converging: "↓ Converging — calibration improving",
    diverging: "↑ Diverging — attention needed",
  },
  de: {
    title: "COCKPIT",
    new_analysis: "+ Neue Analyse",
    trajectory: "Entscheidungstrajektorie",
    trajectory_desc: "Verfolgen Sie wie sich Ihre Entscheidungsstruktur verändert",
    empty_title: "Noch keine Entscheidungsaufzeichnungen",
    empty_desc: "Schließen Sie eine IRM-09-Analyse ab und speichern Sie sie.",
    empty_cta: "Zu IRM-09 →",
    cognitive_state: "Kognitive Zustandsaufzeichnungen",
    replay_title: "Replay Zweispurige Aufzeichnungen",
    sandbox_title: "Trainingsaufzeichnungen",
    view: "Ergebnis ansehen →",
    view_delta: "Delta ansehen →",
    pending_track_a: "Wartet auf Spur-A-Bewertung",
    irm_trend: "Kognitive Entwicklung",
    irm_trend_desc: "IRM-Rahmenelastizität und Verzerrungsaktivierung",
    bias_trend: "Verzerrungsaktivierungstrend",
    delta_trend: "Bestätigungsverzerrung Δ Trend",
    delta_trend_desc: "Delta-Konvergenz = Kalibrierung verbessert sich",
    converging: "↓ Konvergierend — Kalibrierung verbessert sich",
    diverging: "↑ Divergierend — Aufmerksamkeit erforderlich",
  },
};

export default async function CockpitPage() {
  const lang = await getLang();
  const t = T[lang];
  const currentUser = await getCurrentUser();
  const userId = currentUser?.id ?? null;

  // ── Fetch IRM-09 decisions (Supabase) ──────────────────────────────────────
  let decisions: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("irm_decisions")
      .select("id, template_slug, title, scoring_json, combined_insight_json, created_at")
      .order("created_at", { ascending: false })
      .limit(20);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    decisions = (data ?? []).map((d: any) => ({
      id: d.id,
      templateSlug: d.template_slug,
      title: d.title,
      scoringJson: d.scoring_json,
      combinedInsightJson: d.combined_insight_json,
      createdAt: d.created_at,
    }));
  } catch { decisions = []; }

  // ── Fetch mirror assessments (Supabase) ────────────────────────────────────
  let mirrorAssessments: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("mirror_assessments")
      .select("id, module, risk_level, created_at, vector_json, answers_json")
      .order("created_at", { ascending: false })
      .limit(50);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    const allAssessments = (data ?? []).map((a: any) => ({
      id: a.id,
      module: a.module,
      riskLevel: a.risk_level,
      createdAt: a.created_at,
      vectorJson: a.vector_json,
      answersJson: a.answers_json,
    }));
    // Keep only the latest record per module
    const seenModules = new Set<string>();
    mirrorAssessments = allAssessments.filter((a: any) => {
      if (a.module === "replay-delta") return false;  // exclude replay delta
      if (seenModules.has(a.module)) return false;
      seenModules.add(a.module);
      return true;
    });
  } catch { mirrorAssessments = []; }

  // ── Fetch replay entries (Supabase) ────────────────────────────────────────
  let replayEntries: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("replay_entries")
      .select("id, decision_title, status, track_b, delta, created_at")
      .order("created_at", { ascending: false })
      .limit(10);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    replayEntries = data ?? [];
  } catch { replayEntries = []; }

  // ── Fetch sandbox attempts (Prisma) ───────────────────────────────────────
  let sandboxAttempts: any[] = [];
  try {
    const sb = await createClient();
    let q = sb
      .from("sandbox_results")
      .select("id, challenge_slug, difficulty, created_at, scores_json")
      .order("created_at", { ascending: false })
      .limit(50);
    if (userId) q = q.eq("user_id", userId) as any;
    const { data: sbData } = await q;
    // Deduplicate — keep latest per challenge
    const seen = new Set<string>();
    sandboxAttempts = (sbData ?? []).filter((a: any) => {
      const slug = a.challenge_slug;
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    }).slice(0, 5).map((a: any) => ({
      id: a.id,
      challengeSlug: a.challenge_slug,
      difficulty: a.difficulty,
      createdAt: a.created_at,
      stepScoresJson: a.scores_json,
    }));
  } catch { sandboxAttempts = []; }

  // ── Capability vector (from sandbox) ─────────────────────────────────────
  const capVector: Record<string, number> = {
    execution: 0, decisionLogic: 0, strategicForesight: 0,
    structuredThinking: 0, problemDecomposition: 0,
    counterfactualThinking: 0, evidenceInterpretation: 0,
    philosophicalReasoning: 0, collaboration: 0,
  };
  sandboxAttempts.forEach((a: any) => {
    const scores = a.stepScoresJson as Record<string, number> ?? {};
    Object.entries(scores).forEach(([dim, score]) => {
      if (dim in capVector) {
        capVector[dim] = Math.max(capVector[dim], score as number);
      }
    });
  });
  const hasCapData = Object.values(capVector).some(v => v > 0);

  // ── IRM-09 trend data ──────────────────────────────────────────────────────
  const unique = decisions.filter((d, i, arr) =>
    arr.findIndex(x => x.id === d.id) === i
  );

  const ffValues = unique
    .slice(0, 5)
    .reverse()
    .map((d: any) => d.scoringJson?.futureFreedom ?? 0)
    .filter((v: number) => v > 0);

  // ── IRM cognitive trend ────────────────────────────────────────────────────
  const irm02Records = mirrorAssessments.filter(a => a.module === "irm-02").reverse();
  const irm05Records = mirrorAssessments.filter(a => a.module === "irm-05").reverse();

  const irm02Elastic = irm02Records.map((a: any) => {
    const v = a.vectorJson as any;
    if (typeof v?.elasticity === "number") return v.elasticity;
    if (v?.flexible === "high") return 80;
    if (v?.flexible === "medium") return 55;
    return 30;
  }).filter((v: number) => v > 0);

  const irm05Bias = irm05Records.map((a: any) => {
    const v = a.vectorJson as any;
    return typeof v?.bias === "number" ? v.bias : 0;
  }).filter((v: number) => v > 0);

  // ── Replay Delta trend ─────────────────────────────────────────────────────
  const completedReplays = replayEntries
    .filter(e => e.status === "complete" && e.delta)
    .reverse();
  const deltaValues = completedReplays.map((e: any) => {
    const d = e.delta as any;
    return d?.delta_score ?? d?.deltaScore ?? 0;
  }).filter((v: number) => v > 0);

  // ── SVG trend line helper ──────────────────────────────────────────────────
  function trendLine(vals: number[], color: string, W = 280, H = 60) {
    if (vals.length < 2) return null;
    const min = Math.min(...vals), max = Math.max(...vals);
    const range = max - min || 1;
    const pts = vals.map((v, i) =>
      `${(i / (vals.length - 1)) * W},${H - ((v - min) / range) * (H - 12) - 6}`
    ).join(" ");
    return { pts, vals, min, max, range, W, H, color };
  }

  const ffTrend = trendLine(ffValues, "#60a5fa");
  const elasticTrend = trendLine(irm02Elastic, "#a78bfa");
  const biasTrend = trendLine(irm05Bias, "#fbbf24");
  const deltaTrend = trendLine(deltaValues, "#34d399");
  const deltaDir = deltaValues.length >= 2
    ? deltaValues[deltaValues.length - 1] - deltaValues[0]
    : 0;

  // ── Missing IRM modules ────────────────────────────────────────────────────
  const completedModules = new Set(mirrorAssessments.map(a => a.module));
  const missingModules = ["irm-01", "irm-02", "irm-03", "irm-04"].filter(m => !completedModules.has(m));

  const riskColor = (level: string) =>
    level === "critical" ? "#f87171" : level === "high" ? "#fbbf24" :
    level === "medium" ? "#60a5fa" : "#34d399";

  const riskLabel: Record<string, Record<Lang, string>> = {
    critical: { zh: "极高风险 · 必须暂停", en: "Critical — must pause", de: "Kritisch — stopp erforderlich" },
    high:     { zh: "高风险 · 建议暂缓", en: "High risk — reconsider", de: "Hohes Risiko — überdenken" },
    medium:   { zh: "中等 · 谨慎推进", en: "Medium · proceed with care", de: "Mittel · mit Vorsicht" },
    low:      { zh: "低风险 · 可推进", en: "Low risk · proceed", de: "Niedrig · weiter" },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@300;400&display=swap');
        .cp-card { transition: border-color .18s, background .18s; }
        .cp-card:hover { border-color: rgba(255,255,255,.14) !important; background: rgba(255,255,255,.03) !important; }
        .cp-link { color: #9ca3af; text-decoration: none; transition: color .15s; }
        .cp-link:hover { color: #f0f0f8; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: "'DM Sans', sans-serif" }}>
        <div style={{ maxWidth: 880, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
            {currentUser && (
              <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 14px", background: "rgba(167,139,250,.06)", border: "1px solid rgba(167,139,250,.15)", borderRadius: 10, marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, fontWeight: 700, color: "#c4b5fd", letterSpacing: ".04em" }}>{currentUser.gensiyoId}</span>
                  <span style={{ fontSize: 12, color: "#6b7280" }}>{currentUser.email}</span>
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", color: "#a78bfa", textTransform: "uppercase" }}>
                  {currentUser.role === "org" ? "Org" : "Individual"}
                </span>
              </div>
            )}
            <div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: ".12em", color: "#f0f0f8" }}>{t.title}</h1>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Link href="/cockpit/growth" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#a78bfa", textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", background: "rgba(167,139,250,.08)", padding: "9px 14px", borderRadius: 9 }}>
                {lang === "zh" ? "成长轨迹 →" : lang === "de" ? "Wachstum →" : "Growth →"}
              </Link>
              <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", background: "rgba(200,169,110,.08)", padding: "9px 18px", borderRadius: 9 }}>
                {t.new_analysis}
              </Link>
            </div>
          </div>

          {/* Missing IRM modules warning */}
          {missingModules.length > 0 && (
            <div style={{ background: "rgba(251,191,36,.06)", border: "1px solid rgba(251,191,36,.2)", borderRadius: 12, padding: "12px 16px", marginBottom: 24 }}>
              {missingModules.map(m => (
                <Link key={m} href={`/mirror/${m}`} style={{ fontSize: 12, color: "#fbbf24", marginBottom: 4, display: "block", textDecoration: "none" }}>
                  → {lang === "zh" ? `建议完成 ${m} 以获得完整的认知操作系统图谱` : lang === "de" ? `${m} empfohlen für vollständige kognitive Karte` : `Complete ${m} for full cognitive system map`} ↗
                </Link>
              ))}
            </div>
          )}

          {/* ── Three Force Fields ──────────────────────────────────────── */}
          {mirrorAssessments.length > 0 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#c8a96e", marginBottom: 4 }}>
                {lang === "zh" ? "认知力场状态" : lang === "de" ? "Kognitive Kraftfelder" : "Cognitive Force Fields"}
              </div>
              <p style={{ fontSize: 11, color: "#4b5563", marginBottom: 16 }}>
                {lang === "zh" ? "内核稳定性 · 内部动力 · 外部压力 · 承载能力" : "Core Stability · Internal Drive · External Pressure · Capacity"}
              </p>
              {(() => {
                // Compute force field values from real IRM data
                const byModule: Record<string, any> = {};
                mirrorAssessments.forEach((a: any) => {
                  if (!byModule[a.module]) byModule[a.module] = a;
                });

                const irm01 = byModule["irm-01"]?.vectorJson as any ?? {};
                const irm02 = byModule["irm-02"]?.vectorJson as any ?? {};
                const irm03 = byModule["irm-03"]?.vectorJson as any ?? {};
                const irm04 = byModule["irm-04"]?.vectorJson as any ?? {};
                const irm05 = byModule["irm-05"]?.vectorJson as any ?? {};
                const delta = byModule["replay-delta"]?.vectorJson as any ?? {};

                // ∇Φ 内部动力 — IRM-01 primaryDriver
                const driverScore: Record<string, number> = {
                  structural: 80, intrinsic: 75, growth: 70,
                  relational: 55, loss_aversion: 45, external: 35
                };
                const internalDrive = driverScore[irm01.primaryDriver] ?? 60;

                // Σ 外部压力 — IRM-03 time_pressure + IRM-05 bias
                const timePressure = irm03.integration === "time_pressure" ? 70 : 40;
                const biasPressure = Math.min(100, Math.round((irm05.bias ?? 3) / 10 * 100));
                const externalPressure = Math.round((timePressure + biasPressure) / 2);

                // ● 承载能力 — IRM-02 update + IRM-05 revers
                const updateScore: Record<string, number> = { high: 80, medium: 60, low: 35 };
                const reversScore = Math.min(100, Math.round((irm05.revers ?? 3) / 10 * 100));
                const capacity = Math.round(((updateScore[irm02.update] ?? 60) + reversScore) / 2);

                // ◈ 内核稳定性 — IRM-05 coupling + delta
                const couplingRisk = irm05.coupling ?? 5;
                const deltaRisk = delta.structural_risk ?? 50;
                const coreStability = Math.max(20, Math.min(100,
                  100 - Math.round((couplingRisk / 15 * 40) + (deltaRisk / 100 * 30))
                ));

                const fields = [
                  { symbol: "◈", label: lang === "zh" ? "内核稳定性" : "Core Stability", value: coreStability || 60, color: "#c8a96e", desc: lang === "zh" ? "主体清醒，压力下仍认得出自己" : "Identity coherent under pressure" },
                  { symbol: "∇Φ", label: lang === "zh" ? "内部动力" : "Internal Drive", value: internalDrive || 65, color: "#a78bfa", desc: lang === "zh" ? "欲望/目标/动机的真实方向" : "Direction of desire and motivation" },
                  { symbol: "Σ", label: lang === "zh" ? "外部压力" : "External Pressure", value: externalPressure || 45, color: "#60a5fa", desc: lang === "zh" ? "情境/叙事/时间的压力强度" : "Pressure from context and narrative" },
                  { symbol: "●", label: lang === "zh" ? "承载能力" : "Capacity", value: capacity || 55, color: "#34d399", desc: lang === "zh" ? "知识与能力边界" : "Knowledge and capability boundary" },
                ];

                const overallBalance = fields.reduce((s, f) => s + f.value, 0) / fields.length;
                const balanceColor = overallBalance >= 65 ? "#34d399" : overallBalance >= 45 ? "#fbbf24" : "#f87171";
                const balanceLabel = lang === "zh"
                  ? overallBalance >= 65 ? "平衡" : overallBalance >= 45 ? "需要校准" : "触发冷却"
                  : overallBalance >= 65 ? "Balanced" : overallBalance >= 45 ? "Needs Calibration" : "Cooling Triggered";

                return (
                  <div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                      {fields.map(f => (
                        <div key={f.symbol} style={{ background: "#0d0d14", borderRadius: 8, padding: "10px 14px" }}>
                          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 12, color: f.color, fontWeight: 700 }}>{f.symbol}</span>
                            <span style={{ fontSize: 10, color: "#6b7280" }}>{f.label}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.04)", borderRadius: 2 }}>
                              <div style={{ height: "100%", width: `${f.value}%`, background: f.color, borderRadius: 2 }} />
                            </div>
                            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 800, color: f.color }}>{f.value}</span>
                          </div>
                          <p style={{ fontSize: 9, color: "#374151", marginTop: 4, lineHeight: 1.4 }}>{f.desc}</p>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: `${balanceColor}08`, border: `1px solid ${balanceColor}33`, borderRadius: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: balanceColor }} />
                      <span style={{ fontSize: 11, color: balanceColor, fontFamily: "'Syne',sans-serif", fontWeight: 700 }}>{balanceLabel}</span>
                      <span style={{ fontSize: 10, color: "#4b5563", marginLeft: "auto" }}>
                        {lang === "zh" ? "基于最新 IRM 记录" : "Based on latest IRM records"}
                      </span>
                    </div>

                    {/* Decision Gate */}
                    {overallBalance < 65 && (
                      <div style={{ marginTop: 12, padding: "14px 16px", background: overallBalance < 45 ? "rgba(248,113,113,.06)" : "rgba(251,191,36,.06)", border: `1px solid ${overallBalance < 45 ? "#f87171" : "#fbbf24"}33`, borderRadius: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <span style={{ fontSize: 14, color: overallBalance < 45 ? "#f87171" : "#fbbf24" }}>
                            {overallBalance < 45 ? "⚠" : "◎"}
                          </span>
                          <span style={{ fontSize: 11, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: overallBalance < 45 ? "#f87171" : "#fbbf24", letterSpacing: ".08em" }}>
                            {overallBalance < 45
                              ? (lang === "zh" ? "DECISION GATE · 冷却建议" : "DECISION GATE · Cooling Suggested")
                              : (lang === "zh" ? "DECISION GATE · 校准建议" : "DECISION GATE · Calibration Suggested")}
                          </span>
                        </div>
                        <p style={{ fontSize: 11, color: "#6b7280", lineHeight: 1.7, marginBottom: 12 }}>
                          {overallBalance < 45
                            ? (lang === "zh"
                                ? "内核稳定性或三力场失衡程度较高。在此状态下做出的重大决策可能受到认知偏误影响。建议先完成 Mirror IRM 更新，重新校准后再推进。"
                                : "Core stability or force field imbalance is significant. Major decisions made in this state may be affected by cognitive bias. Consider updating Mirror IRM first.")
                            : (lang === "zh"
                                ? "部分力场偏移。重大不可逆决策前，建议先校准偏移最高的维度。"
                                : "Some force fields are off-balance. Before major irreversible decisions, calibrate the highest-deviation dimension.")}
                        </p>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
                          {fields.filter(f => f.value < 50).map(f => (
                            <span key={f.symbol} style={{ fontSize: 10, color: f.color, background: `${f.color}10`, border: `1px solid ${f.color}33`, padding: "3px 10px", borderRadius: 4, fontFamily: "'DM Mono',monospace" }}>
                              {f.symbol} {f.label} · {f.value}
                            </span>
                          ))}
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" as const }}>
                          <a href="/mirror" style={{ fontSize: 10, color: "#c8a96e", background: "rgba(200,169,110,.08)", border: "1px solid rgba(200,169,110,.3)", padding: "5px 12px", borderRadius: 4, textDecoration: "none", fontFamily: "'DM Mono',monospace", letterSpacing: ".08em" }}>
                            {lang === "zh" ? "更新 Mirror IRM →" : "Update Mirror IRM →"}
                          </a>
                          <a href="/gen-invest/irm/irm-09" style={{ fontSize: 10, color: "#a78bfa", background: "rgba(167,139,250,.08)", border: "1px solid rgba(167,139,250,.3)", padding: "5px 12px", borderRadius: 4, textDecoration: "none", fontFamily: "'DM Mono',monospace", letterSpacing: ".08em" }}>
                            {lang === "zh" ? "重新分析决策 →" : "Re-analyze Decision →"}
                          </a>
                        </div>
                        <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,.05)" }}>
                          <p style={{ fontSize: 9, letterSpacing: ".12em", color: "#374151", textTransform: "uppercase" as const, marginBottom: 4 }}>
                            {lang === "zh" ? "Option B · 最小可逆承诺" : "Option B · Minimum Reversible Commitment"}
                          </p>
                          <p style={{ fontSize: 11, color: "#4b5563", lineHeight: 1.6 }}>
                            {lang === "zh"
                              ? "在推进之前，是否存在一个更小规模、更容易退出的初始行动？先用最小投入验证，保留重新评估的机会。"
                              : "Before proceeding, is there a smaller-scale, easier-to-exit initial action? Validate with minimum commitment, preserve the opportunity to reassess."}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* ── IRM-09 Decision trajectory ──────────────────────────────── */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#6b7280", marginBottom: 4 }}>{t.trajectory}</div>
            <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.trajectory_desc}</p>

            {unique.length === 0 ? (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div style={{ fontSize: 28, marginBottom: 12, color: "#374151" }}>◎</div>
                <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 }}>{t.empty_title}</p>
                <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.empty_desc}</p>
                <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", background: "rgba(200,169,110,.08)", padding: "8px 20px", borderRadius: 8 }}>{t.empty_cta}</Link>
              </div>
            ) : (
              <>
                {/* Trend chart */}
                {ffTrend && (
                  <>
                    <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 12 }}>Future Freedom — last {ffValues.length}</p>
                    <svg viewBox={`0 0 ${ffTrend.W} ${ffTrend.H}`} style={{ width: "100%", maxWidth: 320, display: "block", overflow: "visible", marginBottom: 20 }}>
                      <polyline points={ffTrend.pts} fill="none" stroke={ffTrend.color} strokeWidth="2" strokeLinejoin="round"/>
                      {ffTrend.vals.map((v, i) => {
                        const x = (i / (ffTrend.vals.length - 1)) * ffTrend.W;
                        const y = ffTrend.H - ((v - ffTrend.min) / ffTrend.range) * (ffTrend.H - 12) - 6;
                        return <g key={i}><circle cx={x} cy={y} r="4" fill={ffTrend.color}/><text x={x} y={y - 8} fontSize="9" fill={ffTrend.color} textAnchor="middle">{v}</text></g>;
                      })}
                    </svg>
                  </>
                )}

                {/* Decision records */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {unique.slice(0, 5).map((d: any) => {
                    const s = d.scoringJson as any;
                    const ff = s?.futureFreedom ?? 0, lr = s?.lockIn ?? 0, fg = s?.fragility ?? 0;
                    return (
                      <div key={d.id} className="cp-card" style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "14px 18px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
                          <div>
                            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "#f0f0f8", marginBottom: 3 }}>{d.title || d.templateSlug}</h3>
                            <span style={{ fontSize: 11, color: "#6b7280" }}>{formatDate(new Date(d.createdAt), lang)}</span>
                          </div>
                          <Link href={`/gen-invest/irm/irm-09/result/${d.id}`} className="cp-link" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,.08)", padding: "4px 10px", borderRadius: 7 }}>
                            {t.view}
                          </Link>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                          {[{ label: "Future Freedom", v: ff, c: "#60a5fa" }, { label: "Lock-in Risk", v: lr, c: "#fca5a5" }, { label: "Fragility", v: fg, c: fragColor(fg) }].map(ind => (
                            <div key={ind.label} style={{ background: "#0a0a12", borderRadius: 8, padding: "8px 10px" }}>
                              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", color: ind.c, marginBottom: 3 }}>{ind.label}</div>
                              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: ind.c, lineHeight: 1 }}>{ind.v}</div>
                              <div style={{ marginTop: 5, height: 3, background: "rgba(255,255,255,.06)", borderRadius: 2 }}>
                                <div style={{ height: "100%", width: `${ind.v}%`, background: ind.c, borderRadius: 2 }} />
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

          {/* ── Cognitive State Records (IRM 01-05) ─────────────────────── */}
          {mirrorAssessments.length > 0 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#60a5fa", marginBottom: 16 }}>
                {t.cognitive_state}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {mirrorAssessments.slice(0, 10).map((a: any) => {
                  const mName = MODULE_NAMES[a.module]?.[lang] ?? a.module;
                  const mDesc = MODULE_DESC[a.module]?.[lang] ?? "";
                  const mHref = MODULE_HREF[a.module] ?? "/mirror";
                  const rc = riskColor(a.riskLevel ?? "medium");
                  const rl = riskLabel[a.riskLevel ?? "medium"]?.[lang] ?? a.riskLevel;

                  // Build result link with params
                  let resultHref = mHref;
                  const v = a.vectorJson as any;
                  const ans = a.answersJson as any;
                  if (a.module === "irm-01") {
                    resultHref = `${mHref}?driver=${ans?.primaryDriver ?? v?.primaryDriver ?? "structural"}&stability=${ans?.stability ?? "medium"}&metacognition=${ans?.metacognition ?? "medium"}&growth=${ans?.growth ?? "growth"}`;
                  } else if (a.module === "irm-02") {
                    resultHref = `${mHref}?explicit=${ans?.explicit ?? 1}&implicit=${ans?.implicit ?? 1}&flexible=${ans?.flexible ?? 1}&defensive=${ans?.defensive ?? 0}&blindspot=${v?.blindspot ?? "human_factors"}&update=${v?.update ?? "medium"}`;
                  } else if (a.module === "irm-03") {
                    resultHref = `${mHref}?pref=${v?.pref ?? "logic"}&confirmation=${v?.confirmation ?? "balanced"}&integration=${v?.integration ?? "main_framework"}`;
                  } else if (a.module === "irm-04") {
                    resultHref = `${mHref}?trigger=${v?.trigger ?? "cost_aware"}&risk=uncertainty&attribution=${v?.attribution ?? "judgment"}&reversibility=${v?.reversibility ?? "medium"}`;
                  } else if (a.module === "irm-05") {
                    resultHref = `${mHref}?coupling=${ans?.coupling ?? v?.coupling ?? 12}&inertia=${ans?.inertia ?? v?.inertia ?? 12}&revers=${ans?.revers ?? v?.revers ?? 10}&bias=${ans?.bias ?? v?.bias ?? 10}&activeBiases=&q19=2`;
                  }

                  return (
                    <div key={a.id} className="cp-card" style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, color: rc }}>{mName}</span>
                          <span style={{ fontSize: 10, color: rc, background: `${rc}15`, padding: "1px 6px", borderRadius: 4 }}>{rl}</span>
                        </div>
                        <div style={{ fontSize: 11, color: "#6b7280" }}>{mDesc}</div>
                        <div style={{ fontSize: 10, color: "#4b5563", marginTop: 2 }}>{formatDate(new Date(a.createdAt), lang)}</div>
                      </div>
                      <Link href={resultHref} className="cp-link" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,.08)", padding: "4px 10px", borderRadius: 7, whiteSpace: "nowrap" }}>
                        {t.view}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── IRM Cognitive Trend ─────────────────────────────────────── */}
          {(elasticTrend || biasTrend) && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#a78bfa", marginBottom: 4 }}>{t.irm_trend}</div>
              <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 16 }}>{t.irm_trend_desc}</p>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {elasticTrend && (
                  <div>
                    <div style={{ fontSize: 10, color: "#a78bfa", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>
                      {lang === "zh" ? "框架弹性" : lang === "de" ? "Rahmenelastizität" : "Framework elasticity"}
                    </div>
                    <svg viewBox={`0 0 ${elasticTrend.W} ${elasticTrend.H}`} style={{ width: 220, display: "block", overflow: "visible" }}>
                      <polyline points={elasticTrend.pts} fill="none" stroke={elasticTrend.color} strokeWidth="2" strokeLinejoin="round"/>
                      {elasticTrend.vals.map((v, i) => {
                        const x = (i / (elasticTrend.vals.length - 1)) * elasticTrend.W;
                        const y = elasticTrend.H - ((v - elasticTrend.min) / elasticTrend.range) * (elasticTrend.H - 12) - 6;
                        return <g key={i}><circle cx={x} cy={y} r="3" fill={elasticTrend.color}/><text x={x} y={y - 7} fontSize="9" fill={elasticTrend.color} textAnchor="middle">{v}</text></g>;
                      })}
                    </svg>
                  </div>
                )}
                {biasTrend && (
                  <div>
                    <div style={{ fontSize: 10, color: "#fbbf24", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>{t.bias_trend}</div>
                    <svg viewBox={`0 0 ${biasTrend.W} ${biasTrend.H}`} style={{ width: 220, display: "block", overflow: "visible" }}>
                      <polyline points={biasTrend.pts} fill="none" stroke={biasTrend.color} strokeWidth="2" strokeLinejoin="round"/>
                      {biasTrend.vals.map((v, i) => {
                        const x = (i / (biasTrend.vals.length - 1)) * biasTrend.W;
                        const y = biasTrend.H - ((v - biasTrend.min) / biasTrend.range) * (biasTrend.H - 12) - 6;
                        return <g key={i}><circle cx={x} cy={y} r="3" fill={biasTrend.color}/><text x={x} y={y - 7} fontSize="9" fill={biasTrend.color} textAnchor="middle">{v}</text></g>;
                      })}
                    </svg>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Replay Delta Trend ──────────────────────────────────────── */}
          {deltaTrend && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#34d399", marginBottom: 4 }}>{t.delta_trend}</div>
              <p style={{ fontSize: 12, color: "#4b5563", marginBottom: 8 }}>{t.delta_trend_desc}</p>
              <div style={{ fontSize: 11, color: deltaDir < 0 ? "#34d399" : "#fca5a5", marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>
                {deltaDir < 0 ? t.converging : t.diverging}
              </div>
              <svg viewBox={`0 0 ${deltaTrend.W} ${deltaTrend.H}`} style={{ width: "100%", maxWidth: 320, display: "block", overflow: "visible" }}>
                <polyline points={deltaTrend.pts} fill="none" stroke={deltaTrend.color} strokeWidth="2" strokeLinejoin="round"/>
                {deltaTrend.vals.map((v, i) => {
                  const x = (i / (deltaTrend.vals.length - 1)) * deltaTrend.W;
                  const y = deltaTrend.H - ((v - deltaTrend.min) / deltaTrend.range) * (deltaTrend.H - 12) - 6;
                  return <g key={i}><circle cx={x} cy={y} r="3" fill={deltaTrend.color}/><text x={x} y={y - 7} fontSize="9" fill={deltaTrend.color} textAnchor="middle">{v}</text></g>;
                })}
              </svg>
            </div>
          )}

          {/* ── Replay Records ──────────────────────────────────────────── */}
          {replayEntries.length > 0 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#c8a96e", marginBottom: 16 }}>
                {t.replay_title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {replayEntries.map((e: any) => {
                  const tB = e.track_b as any;
                  const delta = e.delta as any;
                  const deltaScore = delta?.delta_score ?? delta?.deltaScore;
                  const isPending = e.status === "track_b_only";
                  return (
                    <div key={e.id} className="cp-card" style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, color: "#f0f0f8", marginBottom: 3 }}>
                          {e.decision_title || (lang === "zh" ? "未命名决策" : lang === "de" ? "Unbenannte Entscheidung" : "Unnamed decision")}
                        </div>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {tB?.coupling && <span style={{ fontSize: 10, color: "#6b7280" }}>Coupling: {tB.coupling}</span>}
                          {deltaScore != null && <span style={{ fontSize: 10, color: "#34d399" }}>Δ {deltaScore}</span>}
                          <span style={{ fontSize: 10, color: isPending ? "#6A5A8A" : "#4A7A6A" }}>
                            {isPending ? (lang === "zh" ? "等待 Track A" : "Awaiting Track A") : (lang === "zh" ? "完整" : "Complete")}
                          </span>
                        </div>
                        <div style={{ fontSize: 10, color: "#4b5563", marginTop: 2 }}>{formatDate(new Date(e.created_at), lang)}</div>
                      </div>
                      <Link href={isPending ? `/replay/evaluate/${e.id}` : `/replay/delta/${e.id}`} className="cp-link" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,.08)", padding: "4px 10px", borderRadius: 7, whiteSpace: "nowrap" }}>
                        {isPending ? (lang === "zh" ? "完成 Track A →" : "Complete Track A →") : t.view_delta}
                      </Link>
                    </div>
                  );
                })}
              </div>
              <Link href="/replay/records" style={{ display: "inline-block", marginTop: 12, fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#6b7280", textDecoration: "none" }}>
                {lang === "zh" ? "查看全部 Replay 记录 →" : lang === "de" ? "Alle Replay-Einträge →" : "View all Replay records →"}
              </Link>
            </div>
          )}

          {/* ── Sandbox Attempts ────────────────────────────────────────── */}
          {sandboxAttempts.length > 0 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#34d399", marginBottom: 16 }}>
                {t.sandbox_title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {sandboxAttempts.map((a: any) => {
                  const scores = a.stepScoresJson as Record<string, number> ?? {};
                  const vals = Object.values(scores) as number[];
                  const avg = vals.length > 0 ? Math.round(vals.reduce((s, v) => s + v, 0) / vals.length) : 0;
                  const topDims = Object.entries(scores).sort(([,a],[,b]) => (b as number)-(a as number)).slice(0, 3);
                  const capMap: Record<string, Record<string, string>> = {
                    execution: { zh:"执行力", en:"Execution", de:"Ausführung" },
                    decisionLogic: { zh:"决策逻辑", en:"Decision Logic", de:"Entscheidungslogik" },
                    strategicForesight: { zh:"战略预见", en:"Strategic Foresight", de:"Strategische Voraussicht" },
                    structuredThinking: { zh:"结构思维", en:"Structured Thinking", de:"Strukturiertes Denken" },
                    problemDecomposition: { zh:"问题分解", en:"Problem Decomposition", de:"Problemzerlegung" },
                    counterfactualThinking: { zh:"反事实思考", en:"Counterfactual", de:"Kontrafaktisch" },
                    evidenceInterpretation: { zh:"证据解读", en:"Evidence", de:"Beweise" },
                    philosophicalReasoning: { zh:"哲学推理", en:"Philosophy", de:"Philosophie" },
                  };
                  const avgColor = avg >= 7 ? "#34d399" : avg >= 5 ? "#fbbf24" : "#fca5a5";
                  return (
                    <div key={a.id} className="cp-card" style={{ background: "#0d0d14", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 12, fontWeight: 700, color: "#f0f0f8", marginBottom: 3 }}>
                          {(a.challengeSlug || "").replace(/-/g, ' ').replace(/\w/g, (c: string) => c.toUpperCase())}
                        </div>
                        <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 6 }}>
                          {a.difficulty} · {formatDate(new Date(a.createdAt), lang)}
                        </div>
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" as const }}>
                          {topDims.map(([dim, score]) => (
                            <span key={dim} style={{ fontSize: 10, color: (score as number) >= 7 ? "#34d399" : (score as number) >= 5 ? "#fbbf24" : "#9ca3af", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", padding: "1px 6px", borderRadius: 4, fontFamily: "'DM Mono', monospace" }}>
                              {capMap[dim]?.[lang] ?? dim} {score}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "flex-end", gap: 6 }}>
                        {avg > 0 && (
                          <div style={{ textAlign: "right" as const }}>
                            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: avgColor, lineHeight: 1 }}>{avg}</div>
                            <div style={{ fontSize: 9, color: "#6b7280", fontFamily: "'DM Mono', monospace" }}>{lang === "zh" ? "综合" : "avg"}</div>
                          </div>
                        )}
                        <Link href={`/sandbox/result/${a.id}`} className="cp-link" style={{ fontFamily: "'Syne', sans-serif", fontSize: 11, fontWeight: 700, border: "1px solid rgba(255,255,255,.08)", padding: "4px 10px", borderRadius: 7, whiteSpace: "nowrap" as const }}>
                          {lang === "zh" ? "查看结果 →" : lang === "de" ? "Ergebnis →" : "View →"}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── 9D Capability Radar ─────────────────────────────────── */}
          {hasCapData && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#a78bfa", marginBottom: 4 }}>
                {lang === "zh" ? "9维能力向量" : lang === "de" ? "9D Fähigkeitsvektor" : "9D Capability Vector"}
              </div>
              <p style={{ fontSize: 11, color: "#4b5563", marginBottom: 16 }}>
                {lang === "zh" ? "基于 Sandbox 训练记录" : lang === "de" ? "Basierend auf Sandbox-Training" : "Based on Sandbox training records"}
              </p>
              {(() => {
                const dims = [
                  { key: "execution",              zh:"执行力",   en:"Execution",    de:"Ausführung" },
                  { key: "decisionLogic",           zh:"决策逻辑", en:"Decision",     de:"Entscheidung" },
                  { key: "strategicForesight",      zh:"战略预见", en:"Foresight",    de:"Voraussicht" },
                  { key: "structuredThinking",      zh:"结构思维", en:"Structure",    de:"Struktur" },
                  { key: "problemDecomposition",    zh:"问题分解", en:"Decomp.",      de:"Zerlegung" },
                  { key: "counterfactualThinking",  zh:"反事实",   en:"Counterfact.", de:"Kontrafakt." },
                  { key: "evidenceInterpretation",  zh:"证据解读", en:"Evidence",     de:"Beweise" },
                  { key: "philosophicalReasoning",  zh:"哲学推理", en:"Philosophy",   de:"Philosophie" },
                  { key: "collaboration",           zh:"协作",     en:"Collaboration",de:"Kollaboration" },
                ];
                const cx = 140, cy = 140, r = 110;
                const n = dims.length;
                const angleStep = (2 * Math.PI) / n;
                const getPoint = (i: number, val: number, maxR: number) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const dist = (val / 10) * maxR;
                  return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
                };
                const getLabelPoint = (i: number) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const dist = r + 22;
                  return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
                };
                // Grid circles
                const gridLevels = [2, 4, 6, 8, 10];
                // Axes
                const axes = dims.map((_, i) => {
                  const p = getPoint(i, 10, r);
                  return `M ${cx} ${cy} L ${p.x} ${p.y}`;
                }).join(" ");
                // Data polygon
                const dataPoints = dims.map((d, i) => {
                  const val = (capVector[d.key] as number) || 0;
                  return getPoint(i, val, r);
                });
                const polygon = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";

                return (
                  <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
                    <svg viewBox="0 0 280 280" style={{ width: 240, height: 240, flexShrink: 0 }}>
                      {/* Grid */}
                      {gridLevels.map(level => {
                        const pts = dims.map((_, i) => getPoint(i, level, r));
                        const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";
                        return <path key={level} d={path} fill="none" stroke="#1f2937" strokeWidth="1" />;
                      })}
                      {/* Axes */}
                      <path d={axes} fill="none" stroke="#1f2937" strokeWidth="1" />
                      {/* Data */}
                      <path d={polygon} fill="rgba(167,139,250,.15)" stroke="#a78bfa" strokeWidth="1.5" />
                      {/* Data points */}
                      {dataPoints.map((p, i) => {
                        const val = (capVector[dims[i].key] as number) || 0;
                        const color = val >= 7 ? "#34d399" : val >= 5 ? "#fbbf24" : val > 0 ? "#a78bfa" : "#374151";
                        return val > 0 ? <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} /> : null;
                      })}
                      {/* Labels */}
                      {dims.map((d, i) => {
                        const lp = getLabelPoint(i);
                        const name = d[lang as keyof typeof d] as string;
                        return (
                          <text key={i} x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle"
                            fontSize="8" fill="#6b7280" fontFamily="DM Mono, monospace">
                            {name}
                          </text>
                        );
                      })}
                    </svg>
                    {/* Legend */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                      {dims.map(d => {
                        const val = (capVector[d.key] as number) || 0;
                        const color = val >= 7 ? "#34d399" : val >= 5 ? "#fbbf24" : val > 0 ? "#a78bfa" : "#374151";
                        const name = d[lang as keyof typeof d] as string;
                        return (
                          <div key={d.key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ width: 60, fontSize: 9, color: val > 0 ? "#9ca3af" : "#374151", fontFamily: "'DM Mono',monospace", flexShrink: 0 }}>{name}</div>
                            <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.04)", borderRadius: 2 }}>
                              <div style={{ height: "100%", width: `${val * 10}%`, background: color, borderRadius: 2 }} />
                            </div>
                            <div style={{ fontSize: 10, color, fontFamily: "'Syne',sans-serif", fontWeight: 700, width: 24, textAlign: "right" }}>
                              {val > 0 ? val : "—"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* ── Next Training Recommendation ────────────────────────── */}
          {hasCapData && sandboxAttempts.length > 0 && (
            <div style={{ background: "rgba(167,139,250,.06)", border: "1px solid rgba(167,139,250,.15)", borderRadius: 12, padding: "14px 18px", marginBottom: 24 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#a78bfa", marginBottom: 10 }}>
                {lang === "zh" ? "下一步训练建议" : lang === "de" ? "Nächste Trainingsempfehlung" : "Next Training Focus"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {Object.entries(capVector)
                  .filter(([,v]) => (v as number) > 0)
                  .sort(([,a],[,b]) => (a as number)-(b as number))
                  .slice(0, 2)
                  .map(([dim, score]) => {
                    const names: Record<string, Record<string, string>> = {
                      execution: {zh:"执行力",en:"Execution",de:"Ausführung"},
                      decisionLogic: {zh:"决策逻辑",en:"Decision Logic",de:"Entscheidungslogik"},
                      strategicForesight: {zh:"战略预见",en:"Strategic Foresight",de:"Strategische Voraussicht"},
                      structuredThinking: {zh:"结构思维",en:"Structured Thinking",de:"Strukturiertes Denken"},
                      problemDecomposition: {zh:"问题分解",en:"Problem Decomposition",de:"Problemzerlegung"},
                      counterfactualThinking: {zh:"反事实思考",en:"Counterfactual Thinking",de:"Kontrafaktisches Denken"},
                      evidenceInterpretation: {zh:"证据解读",en:"Evidence Interpretation",de:"Beweisinterpretation"},
                      philosophicalReasoning: {zh:"哲学推理",en:"Philosophical Reasoning",de:"Philosophisches Denken"},
                      collaboration: {zh:"协作反馈",en:"Collaborative Feedback",de:"Kollaboratives Feedback"},
                    };
                    return (
                      <div key={dim} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                        <span style={{ fontSize: 12, color: "#fbbf24", fontFamily: "'DM Mono', monospace" }}>
                          ↑ {names[dim]?.[lang] ?? dim} · {score}/10
                        </span>
                        <div style={{ display: "flex", gap: 6 }}>
                          <Link href="/learn" style={{ fontSize: 10, color: "#6b7280", fontFamily: "'DM Mono', monospace", textDecoration: "none", border: "1px solid rgba(255,255,255,.08)", padding: "2px 8px", borderRadius: 4 }}>
                            {lang === "zh" ? "学习 →" : lang === "de" ? "Lernen →" : "Learn →"}
                          </Link>
                          <Link href="/sandbox" style={{ fontSize: 10, color: "#a78bfa", fontFamily: "'DM Mono', monospace", textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", padding: "2px 8px", borderRadius: 4 }}>
                            {lang === "zh" ? "训练 →" : lang === "de" ? "Training →" : "Train →"}
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                {Object.entries(capVector)
                  .filter(([,v]) => (v as number) === 0)
                  .slice(0, 1)
                  .map(([dim]) => {
                    const names: Record<string, Record<string, string>> = {
                      execution: {zh:"执行力",en:"Execution",de:"Ausführung"},
                      decisionLogic: {zh:"决策逻辑",en:"Decision Logic",de:"Entscheidungslogik"},
                      strategicForesight: {zh:"战略预见",en:"Strategic Foresight",de:"Strategische Voraussicht"},
                      structuredThinking: {zh:"结构思维",en:"Structured Thinking",de:"Strukturiertes Denken"},
                      problemDecomposition: {zh:"问题分解",en:"Problem Decomposition",de:"Problemzerlegung"},
                      counterfactualThinking: {zh:"反事实思考",en:"Counterfactual Thinking",de:"Kontrafaktisches Denken"},
                      evidenceInterpretation: {zh:"证据解读",en:"Evidence Interpretation",de:"Beweisinterpretation"},
                      philosophicalReasoning: {zh:"哲学推理",en:"Philosophical Reasoning",de:"Philosophisches Denken"},
                      collaboration: {zh:"协作反馈",en:"Collaborative Feedback",de:"Kollaboratives Feedback"},
                    };
                    return (
                      <div key={dim} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0" }}>
                        <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "'DM Mono', monospace" }}>
                          ○ {names[dim]?.[lang] ?? dim} · {lang === "zh" ? "未训练" : "untrained"}
                        </span>
                        <div style={{ display: "flex", gap: 6 }}>
                          <Link href="/learn" style={{ fontSize: 10, color: "#6b7280", fontFamily: "'DM Mono', monospace", textDecoration: "none", border: "1px solid rgba(255,255,255,.08)", padding: "2px 8px", borderRadius: 4 }}>
                            {lang === "zh" ? "学习 →" : lang === "de" ? "Lernen →" : "Learn →"}
                          </Link>
                          <Link href="/sandbox" style={{ fontSize: 10, color: "#34d399", fontFamily: "'DM Mono', monospace", textDecoration: "none", border: "1px solid rgba(52,211,153,.3)", padding: "2px 8px", borderRadius: 4 }}>
                            {lang === "zh" ? "开始训练 →" : lang === "de" ? "Starten →" : "Start →"}
                          </Link>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
