// app/sandbox/page.tsx
import Link from "next/link";
import { cookies } from "next/headers";
import { SANDBOX_CHALLENGES } from "@/lib/sandbox/challengeCatalog";

async function getLang() {
  try {
    const c = await cookies();
    const v = c.get("lang")?.value;
    if (v === "en" || v === "de" || v === "zh") return v;
  } catch {}
  return "zh";
}

type Lang = "zh" | "en" | "de";

const T = {
  zh: {
    badge: "Sandbox · 认知能力训练系统",
    title: "训练你的决策能力",
    subtitle: "100个结构化挑战，覆盖思维基础、战略分析与未来系统探索。",
    levels: [
      { stage: "explorer", level: "L1", name: "Explorer", desc: "基础认知训练：第一性原理、假设审计、反事实思考", time: "10–15 分钟", color: "#34d399", border: "rgba(52,211,153,.25)", bg: "rgba(52,211,153,.06)" },
      { stage: "analyst", level: "L2", name: "Analyst", desc: "复杂系统分析：战略分解、证据解读、决策逻辑", time: "20–30 分钟", color: "#60a5fa", border: "rgba(96,165,250,.25)", bg: "rgba(96,165,250,.06)" },
      { stage: "strategist", level: "L3", name: "Strategist", desc: "战略设计：长期规划、系统思维、场景推演", time: "40–60 分钟", color: "#c8a96e", border: "rgba(200,169,110,.25)", bg: "rgba(200,169,110,.06)" },
      { stage: "systemArchitect", level: "L4", name: "System Architect", desc: "系统架构：综合能力、宏观战略、文明尺度思考", time: "60–90 分钟", color: "#a78bfa", border: "rgba(167,139,250,.25)", bg: "rgba(167,139,250,.06)" },
    ],
    caps: { philosophicalReasoning:"哲学推理", structuredThinking:"结构思维", decisionLogic:"决策逻辑", evidenceInterpretation:"证据解读", problemDecomposition:"问题分解", strategicForesight:"战略预见", counterfactualThinking:"反事实思考", collaboration:"协作反馈", execution:"执行力" },
    featured: "精选",
    start: "开始挑战",
    cockpit: "查看 Cockpit →",
    status: "能力状态 →",
    challenges_count: "个挑战",
  },
  en: {
    badge: "Sandbox · Cognitive Training System",
    title: "Train your decision capabilities",
    subtitle: "100 structured challenges across thinking fundamentals, strategic analysis, and future systems.",
    levels: [
      { stage: "explorer", level: "L1", name: "Explorer", desc: "Cognitive fundamentals: first principles, assumption audits, counterfactual thinking", time: "10–15 min", color: "#34d399", border: "rgba(52,211,153,.25)", bg: "rgba(52,211,153,.06)" },
      { stage: "analyst", level: "L2", name: "Analyst", desc: "Complex systems analysis: strategic decomposition, evidence interpretation, decision logic", time: "20–30 min", color: "#60a5fa", border: "rgba(96,165,250,.25)", bg: "rgba(96,165,250,.06)" },
      { stage: "strategist", level: "L3", name: "Strategist", desc: "Strategic design: long-term planning, systems thinking, scenario reasoning", time: "40–60 min", color: "#c8a96e", border: "rgba(200,169,110,.25)", bg: "rgba(200,169,110,.06)" },
      { stage: "systemArchitect", level: "L4", name: "System Architect", desc: "Systems architecture: integrated capabilities, macro strategy, civilisation-scale thinking", time: "60–90 min", color: "#a78bfa", border: "rgba(167,139,250,.25)", bg: "rgba(167,139,250,.06)" },
    ],
    caps: { philosophicalReasoning:"Philosophical Reasoning", structuredThinking:"Structured Thinking", decisionLogic:"Decision Logic", evidenceInterpretation:"Evidence Interpretation", problemDecomposition:"Problem Decomposition", strategicForesight:"Strategic Foresight", counterfactualThinking:"Counterfactual Thinking", collaboration:"Collaboration", execution:"Execution" },
    featured: "Featured",
    start: "Start challenge",
    cockpit: "View Cockpit →",
    status: "Capability Status →",
    challenges_count: "challenges",
  },
  de: {
    badge: "Sandbox · Kognitives Trainingssystem",
    title: "Trainiere deine Entscheidungsfähigkeiten",
    subtitle: "100 strukturierte Herausforderungen in Denkgrundlagen, strategischer Analyse und Zukunftssystemen.",
    levels: [
      { stage: "explorer", level: "L1", name: "Explorer", desc: "Kognitive Grundlagen: erste Prinzipien, Annahmeprüfung, kontrafaktisches Denken", time: "10–15 Min", color: "#34d399", border: "rgba(52,211,153,.25)", bg: "rgba(52,211,153,.06)" },
      { stage: "analyst", level: "L2", name: "Analyst", desc: "Komplexe Systemanalyse: strategische Zerlegung, Beweiswürdigung, Entscheidungslogik", time: "20–30 Min", color: "#60a5fa", border: "rgba(96,165,250,.25)", bg: "rgba(96,165,250,.06)" },
      { stage: "strategist", level: "L3", name: "Strategist", desc: "Strategisches Design: Langzeitplanung, Systemdenken, Szenarioüberlegungen", time: "40–60 Min", color: "#c8a96e", border: "rgba(200,169,110,.25)", bg: "rgba(200,169,110,.06)" },
      { stage: "systemArchitect", level: "L4", name: "System Architect", desc: "Systemarchitektur: integrierte Fähigkeiten, Makrostrategie, Zivilisationsdenken", time: "60–90 Min", color: "#a78bfa", border: "rgba(167,139,250,.25)", bg: "rgba(167,139,250,.06)" },
    ],
    caps: { philosophicalReasoning:"Philosophisches Denken", structuredThinking:"Strukturiertes Denken", decisionLogic:"Entscheidungslogik", evidenceInterpretation:"Beweisinterpretation", problemDecomposition:"Problemzerlegung", strategicForesight:"Strategische Voraussicht", counterfactualThinking:"Kontrafaktisches Denken", collaboration:"Zusammenarbeit", execution:"Ausführung" },
    featured: "Empfohlen",
    start: "Starten",
    cockpit: "Cockpit ansehen →",
    status: "Fähigkeitsstatus →",
    challenges_count: "Herausforderungen",
  },
};

export default async function SandboxPage() {
  const lang = (await getLang()) as Lang;
  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="sb-root">
        <div className="sb-inner">

          {/* Header */}
          <div className="sb-header">
            <div className="sb-badge">{t.badge}</div>
            <h1 className="sb-title">{t.title}</h1>
            <p className="sb-subtitle">{t.subtitle}</p>
          </div>

          {/* Levels */}
          <div className="sb-levels">
            {t.levels.map((lv) => {
              const challenges = SANDBOX_CHALLENGES.filter(c => c.stage === lv.stage);
              return (
                <div key={lv.stage} className="sb-level-card" style={{ borderColor: lv.border }}>
                  <div className="sb-level-topbar" style={{ background: `linear-gradient(90deg,transparent,${lv.color}33,transparent)` }} />

                  {/* Level header */}
                  <div className="sb-level-head">
                    <div className="sb-level-left">
                      <span className="sb-level-badge" style={{ color: lv.color, background: lv.bg, borderColor: lv.border }}>{lv.level}</span>
                      <h2 className="sb-level-name">{lv.name}</h2>
                    </div>
                    <span className="sb-level-meta">{challenges.length} {t.challenges_count} · {lv.time}</span>
                  </div>
                  <p className="sb-level-desc">{lv.desc}</p>

                  {/* Challenge list */}
                  <div className="sb-challenge-list">
                    {challenges.map(c => (
                      <Link key={c.id} href={`/sandbox/homework/${c.slug}`} className="sb-challenge-row">
                        <div className="sb-challenge-info">
                          {c.isFeatured && <span className="sb-featured" style={{ color: lv.color }}>★ {t.featured}</span>}
                          <div className="sb-challenge-title">{lang === "zh" ? c.titleZh : c.title}</div>
                          <div className="sb-challenge-summary">{lang === "zh" ? c.summaryZh : c.summary}</div>
                          <div className="sb-caps">
                            {c.capabilityProfile.primary.slice(0, 2).map(cap => (
                              <span key={cap} className="sb-cap-tag" style={{ color: lv.color, background: lv.bg, borderColor: lv.border }}>
                                {t.caps[cap as keyof typeof t.caps] ?? cap}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="sb-arrow" style={{ color: lv.color }}>→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cockpit link */}
          <div className="sb-footer-actions">
            <Link href="/cockpit" className="sb-cockpit-btn">{t.cockpit}</Link>
            <Link href="/sandbox/status" className="sb-cockpit-btn" style={{background:"rgba(167,139,250,.08)",borderColor:"rgba(167,139,250,.3)",color:"#a78bfa"}}>{t.status}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sb-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sb-inner{max-width:900px;margin:0 auto}
.sb-header{margin-bottom:48px}
.sb-badge{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8a96e;margin-bottom:16px}
.sb-title{font-family:'Syne',sans-serif;font-size:clamp(28px,4vw,44px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:12px;line-height:1.1}
.sb-subtitle{font-size:15px;color:#6b7280;line-height:1.75;max-width:560px}
.sb-levels{display:flex;flex-direction:column;gap:20px;margin-bottom:40px}
.sb-level-card{background:#111118;border:1px solid;border-radius:16px;padding:24px;position:relative;overflow:hidden}
.sb-level-topbar{position:absolute;top:0;left:0;right:0;height:2px}
.sb-level-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px}
.sb-level-left{display:flex;align-items:center;gap:10px}
.sb-level-badge{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;border:1px solid;padding:3px 10px;border-radius:6px;letter-spacing:.08em}
.sb-level-name{font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:#f0f0f8}
.sb-level-meta{font-size:12px;color:#6b7280}
.sb-level-desc{font-size:13px;color:#9ca3af;line-height:1.7;margin-bottom:16px;max-width:560px}
.sb-challenge-list{display:flex;flex-direction:column;gap:8px}
.sb-challenge-row{display:flex;align-items:center;gap:12px;background:#0a0a12;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:14px 16px;text-decoration:none;transition:border-color .15s}
.sb-challenge-row:hover{border-color:rgba(255,255,255,.15)}
.sb-challenge-info{flex:1}
.sb-featured{font-family:'Syne',sans-serif;font-size:9px;font-weight:800;letter-spacing:.1em;display:block;margin-bottom:4px}
.sb-challenge-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:3px;line-height:1.3}
.sb-challenge-summary{font-size:11.5px;color:#6b7280;line-height:1.5;margin-bottom:7px}
.sb-caps{display:flex;gap:5px;flex-wrap:wrap}
.sb-cap-tag{font-size:10px;font-family:'Syne',sans-serif;font-weight:600;border:1px solid;padding:2px 7px;border-radius:4px}
.sb-arrow{font-size:16px;flex-shrink:0}
.sb-footer-actions{display:flex;gap:10px;margin-top:8px}
.sb-cockpit-btn{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:11px 24px;border-radius:10px}
.sb-cockpit-btn:hover{background:rgba(200,169,110,.16)}
`;
