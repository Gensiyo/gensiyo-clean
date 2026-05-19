// app/sandbox/status/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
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

const CAP_KEYS = [
  "philosophicalReasoning","structuredThinking","decisionLogic",
  "evidenceInterpretation","problemDecomposition","strategicForesight",
  "counterfactualThinking","collaboration","execution"
] as const;

type CapKey = typeof CAP_KEYS[number];

const CAP_NAMES: Record<Lang, Record<CapKey, string>> = {
  zh: { philosophicalReasoning:"哲学推理", structuredThinking:"结构思维", decisionLogic:"决策逻辑", evidenceInterpretation:"证据解读", problemDecomposition:"问题分解", strategicForesight:"战略预见", counterfactualThinking:"反事实思考", collaboration:"协作反馈", execution:"执行力" },
  en: { philosophicalReasoning:"Philosophical Reasoning", structuredThinking:"Structured Thinking", decisionLogic:"Decision Logic", evidenceInterpretation:"Evidence Interpretation", problemDecomposition:"Problem Decomposition", strategicForesight:"Strategic Foresight", counterfactualThinking:"Counterfactual Thinking", collaboration:"Collaboration", execution:"Execution" },
  de: { philosophicalReasoning:"Philosophisches Denken", structuredThinking:"Strukturiertes Denken", decisionLogic:"Entscheidungslogik", evidenceInterpretation:"Beweisinterpretation", problemDecomposition:"Problemzerlegung", strategicForesight:"Strategische Voraussicht", counterfactualThinking:"Kontrafaktisches Denken", collaboration:"Zusammenarbeit", execution:"Ausführung" },
};

const CAP_COLORS: Record<CapKey, string> = {
  philosophicalReasoning:"#a78bfa", structuredThinking:"#c8a96e", decisionLogic:"#34d399",
  evidenceInterpretation:"#818cf8", problemDecomposition:"#60a5fa", strategicForesight:"#fbbf24",
  counterfactualThinking:"#f87171", collaboration:"#fb923c", execution:"#4ade80",
};

const LEARNING_PATH: Record<CapKey, { challenge: string; learn?: string; learnLabel?: Record<Lang, string> }> = {
  philosophicalReasoning: {
    challenge: "first-principles-urban-congestion",
    learn: "/thinking",
    learnLabel: { zh:"思维方法 →", en:"Cognitive Fundamentals →", de:"Kognitive Grundlagen →" },
  },
  structuredThinking: {
    challenge: "assumption-audit-remote-work",
    learn: "/thinking",
    learnLabel: { zh:"思维方法 →", en:"Thinking Methods →", de:"Denkmethoden →" },
  },
  decisionLogic: {
    challenge: "startup-vs-corporate-path",
    learn: "/gen-invest/irm/irm-09",
    learnLabel: { zh:"决策结构分析 →", en:"Decision Structure →", de:"Entscheidungsstruktur →" },
  },
  evidenceInterpretation: {
    challenge: "semiconductor-supply-chain",
    learn: "/thinking",
    learnLabel: { zh:"证据解读 →", en:"Learning Centre →", de:"Lernzentrum →" },
  },
  problemDecomposition: {
    challenge: "european-supply-chain-resilience",
    learn: "/thinking",
    learnLabel: { zh:"思维方法 →", en:"Thinking Methods →", de:"Denkmethoden →" },
  },
  strategicForesight: {
    challenge: "second-order-ai-productivity",
    learn: "/method",
    learnLabel: { zh:"决策方法论 →", en:"Decision Method →", de:"Entscheidungsmethode →" },
  },
  counterfactualThinking: {
    challenge: "inversion-strategy-failure",
    learn: "/thinking",
    learnLabel: { zh:"反事实思考 →", en:"Cognitive Bias →", de:"Kognitive Verzerrung →" },
  },
  collaboration: {
    challenge: "ai-governance-models",
    learn: "/method",
    learnLabel: { zh:"决策方法论 →", en:"Decision Method →", de:"Entscheidungsmethode →" },
  },
  execution: {
    challenge: "first-principles-urban-congestion",
    learn: "/mirror/irm-04/check",
    learnLabel: { zh:"执行力评估 →", en:"Execution Assessment →", de:"Ausführungsbewertung →" },
  },
};

const T = {
  zh: {
    badge: "Sandbox · 能力状态",
    title: "你的认知能力向量",
    subtitle: "基于你完成的挑战，系统追踪你9个核心维度的成长。",
    attempts: "次挑战",
    strongest: "最强维度",
    weakest: "待提升维度",
    recommend: "推荐下一个挑战",
    history: "训练历史",
    back: "← 返回 Sandbox",
    cockpit: "查看 Cockpit →",
    no_data: "还没有训练记录。",
    start: "开始第一个挑战 →",
    score_hint: (s: number) => s >= 7 ? "优秀" : s >= 5 ? "良好" : "待提升",
    date_label: "完成时间",
  },
  en: {
    badge: "Sandbox · Capability Status",
    title: "Your Cognitive Capability Vector",
    subtitle: "The system tracks your growth across 9 core dimensions based on completed challenges.",
    attempts: "challenges completed",
    strongest: "Strongest dimension",
    weakest: "Area to develop",
    recommend: "Recommended next challenge",
    history: "Training history",
    back: "← Back to Sandbox",
    cockpit: "View Cockpit →",
    no_data: "No training records yet.",
    start: "Start your first challenge →",
    score_hint: (s: number) => s >= 7 ? "Strong" : s >= 5 ? "Good" : "Developing",
    date_label: "Completed",
  },
  de: {
    badge: "Sandbox · Fähigkeitsstatus",
    title: "Dein kognitiver Fähigkeitsvektor",
    subtitle: "Das System verfolgt dein Wachstum in 9 Kerndimensionen basierend auf abgeschlossenen Herausforderungen.",
    attempts: "Herausforderungen abgeschlossen",
    strongest: "Stärkste Dimension",
    weakest: "Zu entwickelnder Bereich",
    recommend: "Empfohlene nächste Herausforderung",
    history: "Trainingshistorie",
    back: "← Zurück zu Sandbox",
    cockpit: "Cockpit ansehen →",
    no_data: "Noch keine Trainingsaufzeichnungen.",
    start: "Erste Herausforderung starten →",
    score_hint: (s: number) => s >= 7 ? "Stark" : s >= 5 ? "Gut" : "In Entwicklung",
    date_label: "Abgeschlossen",
  },
};

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(
    lang === "zh" ? "zh-CN" : lang === "de" ? "de-DE" : "en-GB",
    { year:"numeric", month:"short", day:"numeric" }
  );
}

// Simple SVG radar chart
function RadarChart({ scores }: { scores: Record<string, number> }) {
  const keys = CAP_KEYS;
  const n = keys.length;
  const cx = 160, cy = 160, r = 120;
  const max = 10;

  const angle = (i: number) => (i * 2 * Math.PI / n) - Math.PI / 2;
  const point = (i: number, val: number) => {
    const a = angle(i);
    const rv = (val / max) * r;
    return { x: cx + rv * Math.cos(a), y: cy + rv * Math.sin(a) };
  };

  // Grid circles
  const gridLevels = [2, 4, 6, 8, 10];
  const gridPaths = gridLevels.map(lv => {
    const pts = keys.map((_, i) => point(i, lv));
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ") + "Z";
  });

  // Data polygon
  const dataPts = keys.map((k, i) => point(i, scores[k] ?? 0));
  const dataPath = dataPts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ") + "Z";

  // Axis lines
  const axes = keys.map((_, i) => {
    const end = point(i, max);
    return { x1: cx, y1: cy, x2: end.x, y2: end.y };
  });

  return (
    <svg viewBox="0 0 320 320" style={{ width:"100%", maxWidth:"320px", margin:"0 auto", display:"block" }}>
      {gridPaths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
      ))}
      {axes.map((ax, i) => (
        <line key={i} x1={ax.x1} y1={ax.y1} x2={ax.x2} y2={ax.y2} stroke="rgba(255,255,255,.1)" strokeWidth="1" />
      ))}
      <path d={dataPath} fill="rgba(200,169,110,.15)" stroke="#c8a96e" strokeWidth="2" />
      {dataPts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#c8a96e" />
      ))}
    </svg>
  );
}

export default async function SandboxStatusPage() {
  const lang = (await getLang()) as Lang;
  const t = T[lang];
  const capNames = CAP_NAMES[lang];

  let attempts: any[] = [];
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    let q = supabase
      .from("sandbox_results")
      .select("id, challenge_slug, scores_json, created_at")
      .order("created_at", { ascending: false })
      .limit(20);
    if (user?.id) q = q.eq("user_id", user.id) as any;
    const { data } = await q;
    // Also get Prisma data as fallback
    let prismaAttempts: any[] = [];
    try {
      const { prisma } = await import("@/lib/prisma");
      prismaAttempts = await prisma.sandboxAttempt.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
        select: { id:true, challengeSlug:true, stepScoresJson:true, createdAt:true },
      });
    } catch {}
    const supabaseAttempts = (data ?? []).map((a: any) => ({
      id: a.id,
      challengeSlug: a.challenge_slug,
      stepScoresJson: a.scores_json,
      createdAt: a.created_at,
    }));
    attempts = [...supabaseAttempts, ...prismaAttempts];
  } catch {}

  // Calculate average scores
  const sums: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (const a of attempts) {
    const s = a.stepScoresJson as Record<string, number>;
    for (const k of CAP_KEYS) {
      if (s[k] != null) {
        sums[k] = (sums[k] ?? 0) + s[k];
        counts[k] = (counts[k] ?? 0) + 1;
      }
    }
  }
  const avg: Record<string, number> = {};
  for (const k of CAP_KEYS) {
    avg[k] = counts[k] ? Math.round((sums[k] / counts[k]) * 10) / 10 : 0;
  }

  // Find strongest and weakest
  const sorted = CAP_KEYS.filter(k => avg[k] > 0).sort((a, b) => avg[b] - avg[a]);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1] ?? CAP_KEYS[0];

  return (
    <>
      <style>{CSS}</style>
      <div className="ss-root">
        <div className="ss-inner">
          <Link href="/sandbox" className="ss-back">{t.back}</Link>

          <div className="ss-header">
            <div className="ss-badge">{t.badge}</div>
            <h1 className="ss-title">{t.title}</h1>
            <p className="ss-subtitle">{t.subtitle}</p>
            {attempts.length > 0 && (
              <div className="ss-count">{attempts.length} {t.attempts}</div>
            )}
          </div>

          {attempts.length === 0 ? (
            <div className="ss-empty">
              <p className="ss-empty-text">{t.no_data}</p>
              <Link href="/sandbox" className="ss-start-btn">{t.start}</Link>
            </div>
          ) : (
            <>
              {/* Radar + Stats */}
              <div className="ss-main-grid">
                <div className="ss-radar-wrap">
                  <RadarChart scores={avg} />
                </div>
                <div className="ss-stats">
                  {CAP_KEYS.map(k => (
                    <div key={k} className="ss-stat-row">
                      <div className="ss-stat-left">
                        <div className="ss-stat-dot" style={{ background: CAP_COLORS[k] }} />
                        <span className="ss-stat-name">{capNames[k]}</span>
                      </div>
                      <div className="ss-stat-right">
                        <div className="ss-bar-wrap">
                          <div className="ss-bar" style={{ width:`${(avg[k]/10)*100}%`, background: CAP_COLORS[k] }} />
                        </div>
                        <span className="ss-stat-val" style={{ color: CAP_COLORS[k] }}>{avg[k] || "—"}</span>
                        <span className="ss-stat-hint">{avg[k] ? t.score_hint(avg[k]) : ""}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="ss-insights">
                {strongest && (
                  <div className="ss-insight-card" style={{ borderColor: CAP_COLORS[strongest] + "44" }}>
                    <div className="ss-insight-label" style={{ color: CAP_COLORS[strongest] }}>{t.strongest}</div>
                    <div className="ss-insight-val">{capNames[strongest]}</div>
                    <div className="ss-insight-score">{avg[strongest]} / 10</div>
                  </div>
                )}
                {weakest && weakest !== strongest && (
                  <div className="ss-insight-card" style={{ borderColor: CAP_COLORS[weakest] + "44" }}>
                    <div className="ss-insight-label" style={{ color: CAP_COLORS[weakest] }}>{t.weakest}</div>
                    <div className="ss-insight-val">{capNames[weakest]}</div>
                    <div className="ss-insight-score">{avg[weakest] || "0"} / 10</div>
                  </div>
                )}
                {weakest && LEARNING_PATH[weakest] && (
                  <div className="ss-insight-card ss-recommend">
                    <div className="ss-insight-label" style={{ color:"#c8a96e" }}>{t.recommend}</div>
                    <Link href={`/sandbox/homework/${LEARNING_PATH[weakest].challenge}`} className="ss-recommend-link">
                      {lang==="zh"?"挑战训练":lang==="de"?"Challenge starten":"Practice challenge"} →
                    </Link>
                    {LEARNING_PATH[weakest].learn && (
                      <Link href={LEARNING_PATH[weakest].learn!} className="ss-learn-link">
                        {LEARNING_PATH[weakest].learnLabel?.[lang] ?? "Learn →"}
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* History */}
              <div className="ss-section-label">{t.history}</div>
              <div className="ss-history">
                {attempts.map(a => {
                  const s = a.stepScoresJson as Record<string, number>;
                  const execScore = s.execution ?? 0;
                  return (
                    <Link key={a.id} href={`/sandbox/result/${a.id}`} className="ss-history-row">
                      <div>
                        <div className="ss-history-title">{a.challengeSlug.split("-").map((w: string) => w.charAt(0).toUpperCase()+w.slice(1)).join(" ")}</div>
                        <div className="ss-history-date">{formatDate(new Date(a.createdAt), lang)}</div>
                      </div>
                      <div className="ss-history-right">
                        <div className="ss-exec-label">{lang==="zh"?"执行力":lang==="de"?"Ausführung":"Execution"}</div>
                        <div className="ss-exec-val">{execScore}</div>
                        <span className="ss-view-link">→</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}

          <div className="ss-actions">
            <Link href="/cockpit" className="ss-cockpit-btn">{t.cockpit}</Link>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.ss-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ss-inner{max-width:800px;margin:0 auto}
.ss-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.ss-back:hover{color:#f0f0f8}
.ss-header{margin-bottom:32px}
.ss-badge{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8a96e;margin-bottom:12px}
.ss-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,38px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:10px;line-height:1.15}
.ss-subtitle{font-size:14px;color:#6b7280;line-height:1.75;max-width:520px;margin-bottom:8px}
.ss-count{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#4b5563;letter-spacing:.08em}
.ss-empty{text-align:center;padding:60px 0}
.ss-empty-text{color:#6b7280;margin-bottom:20px;font-size:14px}
.ss-start-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);padding:10px 20px;border-radius:10px}
.ss-main-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px;align-items:start}
@media(max-width:600px){.ss-main-grid{grid-template-columns:1fr}}
.ss-radar-wrap{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:20px}
.ss-stats{display:flex;flex-direction:column;gap:8px}
.ss-stat-row{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:10px 14px}
.ss-stat-left{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.ss-stat-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.ss-stat-name{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#f0f0f8}
.ss-stat-right{display:flex;align-items:center;gap:8px}
.ss-bar-wrap{flex:1;height:4px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden}
.ss-bar{height:100%;border-radius:2px;transition:width .6s}
.ss-stat-val{font-family:'Syne',sans-serif;font-size:14px;font-weight:800;width:24px;text-align:right;flex-shrink:0}
.ss-stat-hint{font-size:10px;color:#4b5563;width:50px;flex-shrink:0}
.ss-insights{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin-bottom:28px}
.ss-insight-card{background:#111118;border:1px solid;border-radius:12px;padding:14px 16px}
.ss-insight-label{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}
.ss-insight-val{font-family:'Syne',sans-serif;font-size:15px;font-weight:800;color:#f0f0f8;margin-bottom:3px}
.ss-insight-score{font-size:11px;color:#6b7280}
.ss-recommend{border-color:rgba(200,169,110,.25) !important}
.ss-recommend-link{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;line-height:1.4;display:block;margin-top:4px}
.ss-learn-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#a78bfa;text-decoration:none;line-height:1.4;display:block;margin-top:6px;border:1px solid rgba(167,139,250,.25);background:rgba(167,139,250,.06);padding:5px 10px;border-radius:7px;text-align:center}
.ss-learn-link:hover{background:rgba(167,139,250,.12)}
.ss-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:10px}
.ss-history{display:flex;flex-direction:column;gap:8px;margin-bottom:28px}
.ss-history-row{display:flex;justify-content:space-between;align-items:center;background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:12px 16px;text-decoration:none;gap:12px}
.ss-history-row:hover{border-color:rgba(255,255,255,.15)}
.ss-history-title{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.ss-history-date{font-size:11px;color:#6b7280}
.ss-history-right{display:flex;align-items:center;gap:10px;flex-shrink:0}
.ss-exec-label{font-family:'Syne',sans-serif;font-size:9px;font-weight:700;color:#34d399;letter-spacing:.1em}
.ss-exec-val{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:#34d399}
.ss-view-link{font-size:14px;color:#6b7280}
.ss-actions{display:flex;gap:10px}
.ss-cockpit-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:11px 24px;border-radius:10px}
.ss-cockpit-btn:hover{background:rgba(200,169,110,.16)}
`;
