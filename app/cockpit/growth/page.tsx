// app/cockpit/growth/page.tsx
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
      .select("gensiyo_id, display_name")
      .eq("id", user.id)
      .single();
    return { id: user.id, gensiyoId: profile?.gensiyo_id || "", displayName: profile?.display_name || "" };
  } catch { return null; }
}

function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { month: "short", day: "numeric" }
  );
}

function weeksBetween(a: Date, b: Date) {
  return Math.round((b.getTime() - a.getTime()) / (7 * 24 * 60 * 60 * 1000));
}

const CAP_NAMES: Record<string, Record<Lang, string>> = {
  execution:             { zh: "执行力",   en: "Execution",    de: "Ausführung" },
  decisionLogic:         { zh: "决策逻辑", en: "Decision",     de: "Entscheidung" },
  strategicForesight:    { zh: "战略预见", en: "Foresight",    de: "Voraussicht" },
  structuredThinking:    { zh: "结构思维", en: "Structure",    de: "Struktur" },
  problemDecomposition:  { zh: "问题分解", en: "Decomp.",      de: "Zerlegung" },
  counterfactualThinking:{ zh: "反事实",   en: "Counterfact.", de: "Kontrafakt." },
  evidenceInterpretation:{ zh: "证据解读", en: "Evidence",     de: "Beweise" },
  philosophicalReasoning:{ zh: "哲学推理", en: "Philosophy",   de: "Philosophie" },
  collaboration:         { zh: "协作",     en: "Collab.",      de: "Kollaboration" },
};

const MODULE_NAMES: Record<string, Record<Lang, string>> = {
  "irm-01": { zh: "认知驱动力", en: "Drive", de: "Antrieb" },
  "irm-02": { zh: "知识边界",   en: "Knowledge", de: "Wissen" },
  "irm-03": { zh: "信息处理",   en: "Processing", de: "Verarbeitung" },
  "irm-04": { zh: "判断模式",   en: "Judgment", de: "Urteil" },
  "irm-05": { zh: "耦合风险",   en: "Coupling Risk", de: "Kopplungsrisiko" },
  "replay-delta": { zh: "Replay Delta", en: "Replay Delta", de: "Replay Delta" },
};

const RISK_COLORS: Record<string, string> = {
  low: "#34d399", medium: "#fbbf24", high: "#f87171"
};

export default async function GrowthTimelinePage() {
  const lang = await getLang();
  const currentUser = await getCurrentUser();
  const userId = currentUser?.id ?? null;
  const supabase = await createClient();

  let mirrorData: any[] = [];
  let sandboxData: any[] = [];
  let decisionData: any[] = [];
  let macroData: any[] = [];

  try {
    let q = supabase.from("mirror_assessments").select("module, risk_level, created_at, vector_json").order("created_at", { ascending: true });
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    mirrorData = data ?? [];
  } catch {}

  try {
    let q = supabase.from("sandbox_results").select("challenge_slug, scores_json, created_at").order("created_at", { ascending: true });
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    sandboxData = data ?? [];
  } catch {}

  try {
    let q = supabase.from("irm_decisions").select("title, scoring_json, created_at").order("created_at", { ascending: true });
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    decisionData = data ?? [];
  } catch {}

  try {
    let q = supabase.from("macro_analyses").select("context_title, window_phase, created_at").order("created_at", { ascending: true });
    if (userId) q = q.eq("user_id", userId) as any;
    const { data } = await q;
    macroData = data ?? [];
  } catch {}

  const currentCap: Record<string, number> = {};
  sandboxData.forEach((a: any) => {
    const scores = a.scores_json as Record<string, number> ?? {};
    Object.entries(scores).forEach(([dim, score]) => {
      currentCap[dim] = Math.max(currentCap[dim] ?? 0, score as number);
    });
  });

  const completedModules = new Set(mirrorData.map((m: any) => m.module));
  const allModules = ["irm-01", "irm-02", "irm-03", "irm-04", "irm-05"];
  const irmProgress = allModules.filter(m => completedModules.has(m)).length;

  const ffValues = decisionData.map((d: any) => (d.scoring_json as any)?.futureFreedom ?? 0).filter((v: number) => v > 0);
  const ffTrend = ffValues.length >= 2 ? ffValues[ffValues.length - 1] - ffValues[0] : 0;

  type Event = { date: string; type: "mirror"|"sandbox"|"decision"|"macro"; label: string; detail: string; color: string; };
  const events: Event[] = [];

  mirrorData.forEach((m: any) => events.push({ date: m.created_at?.slice(0,10), type: "mirror", label: MODULE_NAMES[m.module]?.[lang] ?? m.module, detail: m.risk_level, color: RISK_COLORS[m.risk_level] ?? "#6b7280" }));
  sandboxData.forEach((a: any) => {
    const vals = Object.values(a.scores_json as Record<string,number> ?? {}) as number[];
    const avg = vals.length > 0 ? Math.round(vals.reduce((s,v)=>s+v,0)/vals.length) : 0;
    events.push({ date: a.created_at?.slice(0,10), type: "sandbox", label: (a.challenge_slug ?? "").replace(/-/g," "), detail: `avg ${avg}`, color: avg>=7?"#34d399":avg>=5?"#fbbf24":"#a78bfa" });
  });
  decisionData.forEach((d: any) => {
    const ff = (d.scoring_json as any)?.futureFreedom ?? 0;
    events.push({ date: d.created_at?.slice(0,10), type: "decision", label: d.title ?? "IRM-09", detail: `FF ${ff}`, color: ff>=60?"#34d399":ff>=40?"#fbbf24":"#f87171" });
  });
  macroData.forEach((m: any) => events.push({ date: m.created_at?.slice(0,10), type: "macro", label: m.context_title ?? "MacroIRM", detail: m.window_phase ?? "", color: "#a78bfa" }));

  events.sort((a,b) => a.date.localeCompare(b.date));
  const firstDate = events.length > 0 ? new Date(events[0].date) : new Date();
  const eventsByWeek: Record<number, Event[]> = {};
  events.forEach(e => {
    const week = weeksBetween(firstDate, new Date(e.date));
    if (!eventsByWeek[week]) eventsByWeek[week] = [];
    eventsByWeek[week].push(e);
  });

  const gold = "#c8a96e";
  const purple = "#a78bfa";
  const totalEvents = events.length;
  const typeColors = { mirror: "#60a5fa", sandbox: "#34d399", decision: gold, macro: purple };
  const typeLabels: Record<string, string> = {
    mirror: lang==="zh"?"Mirror IRM":"Mirror IRM",
    sandbox: lang==="zh"?"Sandbox训练":"Sandbox",
    decision: "IRM-09",
    macro: "MacroIRM"
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=Syne:wght@500;700;800&family=DM+Mono:wght@300;400&display=swap');`}</style>
      <div style={{ background: "#09090f", minHeight: "100vh", color: "#f0f0f8", fontFamily: "'DM Mono', monospace" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/cockpit" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            ← {lang==="zh"?"Micro Cockpit":lang==="de"?"Mikro Cockpit":"Micro Cockpit"}
          </Link>

          {currentUser && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "rgba(200,169,110,.06)", border: "1px solid rgba(200,169,110,.15)", borderRadius: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: gold }}>{currentUser.gensiyoId}</span>
              <span style={{ fontSize: 12, color: "#f0f0f8" }}>{currentUser.displayName}</span>
            </div>
          )}

          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: ".5rem" }}>COCKPIT · GROWTH</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: ".1em", color: "#f0f0f8", marginBottom: 4 }}>
            {lang==="zh"?"成长时间轴":lang==="de"?"Wachstums-Timeline":"Growth Timeline"}
          </h1>
          <p style={{ fontSize: 12, color: "#4b5563", marginBottom: "2.5rem" }}>
            {lang==="zh"?"认知资本积累的完整轨迹":"Complete trajectory of cognitive capital accumulation"}
          </p>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginBottom: 24 }}>
            {[
              { v: totalEvents, l: lang==="zh"?"次认知活动":"activities", c: gold },
              { v: `${irmProgress}/5`, l: lang==="zh"?"IRM完成度":"IRM progress", c: "#60a5fa" },
              { v: sandboxData.length, l: lang==="zh"?"次训练":"training", c: "#34d399" },
              { v: decisionData.length, l: lang==="zh"?"次决策分析":"decisions", c: gold },
              { v: macroData.length, l: "MacroIRM", c: purple },
            ].map((s,i) => (
              <div key={i} style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ fontFamily: "'Syne'", fontSize: 22, fontWeight: 800, color: s.c, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 9, color: "#4b5563", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* FF Trend */}
          {ffValues.length >= 2 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 10, letterSpacing: ".12em", color: "#6b7280", textTransform: "uppercase" as const }}>
                  Future Freedom {lang==="zh"?"趋势":"Trend"}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: ffTrend>0?"#34d399":ffTrend<0?"#f87171":"#fbbf24", fontFamily: "'Syne'" }}>
                  {ffTrend>0?`↑ +${ffTrend}`:ffTrend<0?`↓ ${ffTrend}`:`→ 0`}
                </span>
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 40 }}>
                {ffValues.map((v: number, i: number) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 3 }}>
                    <span style={{ fontSize: 9, color: "#4b5563" }}>{v}</span>
                    <div style={{ width: "100%", height: Math.max(4, v*0.5), background: v>=60?"#34d399":v>=40?"#fbbf24":"#f87171", borderRadius: 2 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Capability vector */}
          {Object.keys(currentCap).length > 0 && (
            <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "16px 20px", marginBottom: 24 }}>
              <p style={{ fontSize: 10, letterSpacing: ".12em", color: purple, textTransform: "uppercase" as const, marginBottom: 12 }}>
                {lang==="zh"?"当前能力向量":"Current Capability Vector"}
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: 6 }}>
                {Object.entries(CAP_NAMES).map(([key, names]) => {
                  const val = currentCap[key] ?? 0;
                  const color = val>=7?"#34d399":val>=5?"#fbbf24":val>0?purple:"#1f2937";
                  return (
                    <div key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 60, fontSize: 9, color: val>0?"#6b7280":"#1f2937", flexShrink: 0 }}>{names[lang]}</span>
                      <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.04)", borderRadius: 2 }}>
                        <div style={{ height: "100%", width: `${val*10}%`, background: color, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 10, color, fontWeight: 700, width: 20, textAlign: "right" as const }}>{val>0?val:"—"}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "20px 24px" }}>
            <p style={{ fontSize: 10, letterSpacing: ".14em", color: gold, textTransform: "uppercase" as const, marginBottom: 16 }}>
              {lang==="zh"?"活动时间线":"Activity Timeline"}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" as const, marginBottom: 16 }}>
              {(["mirror","sandbox","decision","macro"] as const).map(type => (
                <div key={type} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: typeColors[type] }} />
                  <span style={{ fontSize: 9, color: "#4b5563" }}>{typeLabels[type]}</span>
                </div>
              ))}
            </div>

            {Object.keys(eventsByWeek).length === 0 ? (
              <p style={{ fontSize: 12, color: "#374151", textAlign: "center" as const, padding: "24px 0" }}>
                {lang==="zh"?"暂无活动记录":"No activity records yet"}
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" as const, gap: 0 }}>
                {Object.entries(eventsByWeek).sort(([a],[b])=>Number(a)-Number(b)).map(([week, weekEvents]) => {
                  const weekStart = new Date(firstDate.getTime() + Number(week)*7*24*60*60*1000);
                  return (
                    <div key={week} style={{ display: "flex", gap: 16, paddingBottom: 20 }}>
                      <div style={{ width: 56, flexShrink: 0, paddingTop: 4 }}>
                        <div style={{ fontSize: 9, color: "#374151" }}>{lang==="zh"?`第${Number(week)+1}周`:`W${Number(week)+1}`}</div>
                        <div style={{ fontSize: 9, color: "#1f2937", marginTop: 2 }}>{formatDate(weekStart, lang)}</div>
                      </div>
                      <div style={{ flex: 1, display: "flex", flexDirection: "column" as const, gap: 6, borderLeft: "1px solid #1a1a22", paddingLeft: 16 }}>
                        {weekEvents.map((e, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: "#0d0d14", border: "1px solid rgba(255,255,255,.05)", borderRadius: 6 }}>
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: typeColors[e.type], flexShrink: 0 }} />
                            <span style={{ fontSize: 10, color: typeColors[e.type], letterSpacing: ".06em", flexShrink: 0 }}>{typeLabels[e.type]}</span>
                            <span style={{ fontSize: 11, color: "#9ca3af", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{e.label}</span>
                            <span style={{ fontSize: 10, color: e.color, flexShrink: 0 }}>{e.detail}</span>
                          </div>
                        ))}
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
