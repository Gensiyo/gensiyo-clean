// app/thinking/counterfactual-thinking/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 决策架构", id:"T-09b",
    title:"反事实思考", subtitle:"如果当时做了不同的选择",
    tagline:"反事实思考不是后悔，而是一种认知工具：通过系统性地询问'如果当时不同'，来理解真实的因果结构。",
    what_title:"为什么反事实思考重要",
    what_body:"大多数人只分析'发生了什么'，而不问'为什么是这个，而不是另一个'。反事实思考迫使你识别真正的关键变量——那些如果改变就会导致不同结果的因素。",
    contrast_title:"描述性 vs 反事实",
    contrast:[
      { type:"描述性思维", q:"发生了什么？", problem:"只记录表面事件，不理解深层因果", color:"#6b7280" },
      { type:"反事实思考", q:"如果X不同，会发生什么？", problem:"识别关键变量，理解真实因果结构", color:"#f87171" },
    ],
    steps_title:"操作步骤",
    steps:[
      { n:"01", label:"识别关键决策点", body:"在这个事件或决策中，哪一刻是真正的转折点？如果那一刻不同，结果会改变吗？" },
      { n:"02", label:"构建反事实场景", body:"明确假设：'如果当时做了X而不是Y，会发生什么？'保持其他条件不变，只改变一个变量。" },
      { n:"03", label:"追踪因果链", body:"从那个改变点出发，一步步推演后续会如何不同。不是幻想，而是基于真实机制的推演。" },
      { n:"04", label:"识别关键变量", body:"哪些变量的改变会显著改变结果？这些才是真正重要的因素。把它们记下来用于未来决策。" },
    ],
    example_title:"示例",
    example_q:"场景：一个项目延误了三个月",
    example_lines:[
      "描述性分析：项目因为技术问题延误了。",
      "反事实分析：如果在第二周就识别出技术风险（而不是第八周），会发生什么？→ 可以早期重新设计，节省六周时间。",
      "关键变量发现：早期风险识别机制的缺失，才是真正的根本原因。",
    ],
    sandbox_title:"在 Sandbox 中练习",
    sandbox_body:"反事实思考在 Sandbox 挑战的反思步骤（Step 5）中直接应用——分析你的分析本身，看见你可能的盲点。",
    sandbox_link:"尝试挑战 →",
    sandbox_href:"/sandbox/homework/inversion-strategy-failure",
    irm_title:"与 IRM 的联系",
    irm_body:"IRM-09 的可逆性评分本质上是一个反事实问题：'如果我撤回这个决策，代价是什么？'",
    irm_link:"IRM-09 决策结构分析 →",
    irm_href:"/gen-invest/irm/irm-09",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Decision Architecture", id:"T-09b",
    title:"Counterfactual Thinking", subtitle:"What if the choice had been different",
    tagline:"Counterfactual thinking is not regret — it is a cognitive tool for understanding real causal structure.",
    what_title:"Why counterfactual thinking matters",
    what_body:"Most people only analyse what happened, not why this and not something else. Counterfactual thinking forces you to identify the truly critical variables.",
    contrast_title:"Descriptive vs Counterfactual",
    contrast:[
      { type:"Descriptive thinking", q:"What happened?", problem:"Records surface events only", color:"#6b7280" },
      { type:"Counterfactual thinking", q:"What if X were different?", problem:"Identifies critical variables and real causal structure", color:"#f87171" },
    ],
    steps_title:"Steps",
    steps:[
      { n:"01", label:"Identify the critical decision point", body:"Which moment was the real turning point? If that moment were different, would the outcome change?" },
      { n:"02", label:"Construct the counterfactual scenario", body:"State clearly: 'If X had been done instead of Y, what would have happened?' Change only one variable." },
      { n:"03", label:"Trace the causal chain", body:"From that changed point, infer step by step what would be different. Not fantasy — inference based on real mechanisms." },
      { n:"04", label:"Identify critical variables", body:"Which variables, if changed, would significantly alter outcomes? Record them for future decisions." },
    ],
    example_title:"Example",
    example_q:"Scenario: A project was delayed by three months",
    example_lines:[
      "Descriptive: The project was delayed due to technical issues.",
      "Counterfactual: What if the technical risk had been identified in week two? → Could have redesigned early, saving six weeks.",
      "Key variable: The absence of an early risk identification mechanism was the real root cause.",
    ],
    sandbox_title:"Practice in Sandbox",
    sandbox_body:"Counterfactual thinking applies directly in Sandbox Step 5 (Reflection).",
    sandbox_link:"Try a challenge →",
    sandbox_href:"/sandbox/homework/inversion-strategy-failure",
    irm_title:"Connection to IRM",
    irm_body:"IRM-09's reversibility score is essentially a counterfactual question: if I reversed this decision, what would the cost be?",
    irm_link:"IRM-09 Decision Structure →",
    irm_href:"/gen-invest/irm/irm-09",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Entscheidungsarchitektur", id:"T-09b",
    title:"Kontrafaktisches Denken", subtitle:"Was wäre wenn die Entscheidung anders gewesen wäre",
    tagline:"Kontrafaktisches Denken ist keine Reue — es ist ein kognitives Werkzeug zum Verstehen echter Kausalstruktur.",
    what_title:"Warum kontrafaktisches Denken wichtig ist",
    what_body:"Die meisten analysieren nur was passiert ist, nicht warum dies und nicht etwas anderes. Kontrafaktisches Denken zwingt dich, die wirklich kritischen Variablen zu identifizieren.",
    contrast_title:"Beschreibend vs Kontrafaktisch",
    contrast:[
      { type:"Beschreibendes Denken", q:"Was ist passiert?", problem:"Zeichnet nur Oberflächenereignisse auf", color:"#6b7280" },
      { type:"Kontrafaktisches Denken", q:"Was wenn X anders wäre?", problem:"Identifiziert kritische Variablen und echte Kausalstruktur", color:"#f87171" },
    ],
    steps_title:"Schritte",
    steps:[
      { n:"01", label:"Kritischen Entscheidungspunkt identifizieren", body:"Welcher Moment war der echte Wendepunkt?" },
      { n:"02", label:"Kontrafaktisches Szenario konstruieren", body:"Wenn X statt Y getan worden wäre, was wäre passiert?" },
      { n:"03", label:"Kausalkette verfolgen", body:"Von diesem Punkt aus schrittweise ableiten, was anders wäre." },
      { n:"04", label:"Kritische Variablen identifizieren", body:"Welche Variablen würden, wenn geändert, Ergebnisse erheblich verändern?" },
    ],
    example_title:"Beispiel",
    example_q:"Szenario: Ein Projekt wurde um drei Monate verzögert",
    example_lines:[
      "Beschreibend: Das Projekt wurde wegen technischer Probleme verzögert.",
      "Kontrafaktisch: Was wenn das Risiko in Woche zwei identifiziert worden wäre? → Hätte früh neu gestaltet werden können.",
      "Kritische Variable: Das Fehlen eines Frühwarnmechanismus war die eigentliche Ursache.",
    ],
    sandbox_title:"Im Sandbox üben",
    sandbox_body:"Kontrafaktisches Denken wird in Sandbox Schritt 5 (Reflexion) direkt angewendet.",
    sandbox_link:"Challenge versuchen →",
    sandbox_href:"/sandbox/homework/inversion-strategy-failure",
    irm_title:"Verbindung zu IRM",
    irm_body:"IRM-09s Umkehrbarkeits-Score ist eine kontrafaktische Frage: Was wären die Kosten, wenn ich diese Entscheidung rückgängig machen würde?",
    irm_link:"IRM-09 Entscheidungsstruktur →",
    irm_href:"/gen-invest/irm/irm-09",
  },
};

export default async function CounterfactualThinkingPage() {
  const lang = (await getLang()) as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="tp-root">
        <div className="tp-inner">
          <Link href="/thinking" className="tp-back">{t.back}</Link>
          <div className="tp-header">
            <div className="tp-badge">{t.badge} · {t.id}</div>
            <h1 className="tp-title">{t.title}</h1>
            <p className="tp-subtitle">{t.subtitle}</p>
            <blockquote className="tp-tagline">{t.tagline}</blockquote>
          </div>
          <div className="tp-section">
            <h2 className="tp-h2">{t.what_title}</h2>
            <p className="tp-body">{t.what_body}</p>
          </div>
          <div className="tp-section">
            <h2 className="tp-h2">{t.contrast_title}</h2>
            <div className="tp-contrast-grid">
              {t.contrast.map((c, i) => (
                <div key={i} className="tp-contrast-card" style={{ borderColor: c.color + "44" }}>
                  <div className="tp-contrast-type" style={{ color: c.color }}>{c.type}</div>
                  <div className="tp-contrast-q">"{c.q}"</div>
                  <div className="tp-contrast-problem">{c.problem}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="tp-section">
            <h2 className="tp-h2">{t.steps_title}</h2>
            <div className="tp-steps">
              {t.steps.map((s, i) => (
                <div key={i} className="tp-step">
                  <div className="tp-step-n" style={{ color:"#f87171" }}>{s.n}</div>
                  <div>
                    <div className="tp-step-label">{s.label}</div>
                    <div className="tp-step-body">{s.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="tp-section">
            <h2 className="tp-h2">{t.example_title}</h2>
            <div className="tp-example">
              <div className="tp-example-q">{t.example_q}</div>
              {t.example_lines.map((line, i) => (
                <p key={i} className="tp-example-line">{line}</p>
              ))}
            </div>
          </div>
          <div className="tp-links">
            <div className="tp-link-card" style={{ borderColor:"rgba(248,113,113,.25)" }}>
              <div className="tp-link-title">{t.sandbox_title}</div>
              <p className="tp-link-body">{t.sandbox_body}</p>
              <Link href={t.sandbox_href} className="tp-link-btn" style={{ color:"#f87171", borderColor:"rgba(248,113,113,.3)", background:"rgba(248,113,113,.06)" }}>{t.sandbox_link}</Link>
            </div>
            <div className="tp-link-card" style={{ borderColor:"rgba(200,169,110,.25)" }}>
              <div className="tp-link-title">{t.irm_title}</div>
              <p className="tp-link-body">{t.irm_body}</p>
              <Link href={t.irm_href} className="tp-link-btn" style={{ color:"#c8a96e", borderColor:"rgba(200,169,110,.3)", background:"rgba(200,169,110,.06)" }}>{t.irm_link}</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.tp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.tp-inner{max-width:720px;margin:0 auto}
.tp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.tp-back:hover{color:#f0f0f8}
.tp-header{margin-bottom:40px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.07)}
.tp-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#f87171;margin-bottom:14px}
.tp-title{font-family:'Syne',sans-serif;font-size:clamp(28px,4vw,44px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:8px;line-height:1.1}
.tp-subtitle{font-size:16px;color:#9ca3af;margin-bottom:20px}
.tp-tagline{font-size:14px;color:#d1d5db;line-height:1.8;font-style:italic;border-left:3px solid #f87171;padding-left:16px}
.tp-section{margin-bottom:36px}
.tp-h2{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#f0f0f8;margin-bottom:14px}
.tp-body{font-size:14px;color:#d1d5db;line-height:1.85}
.tp-contrast-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:540px){.tp-contrast-grid{grid-template-columns:1fr}}
.tp-contrast-card{background:#111118;border:1px solid;border-radius:12px;padding:16px}
.tp-contrast-type{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;margin-bottom:8px}
.tp-contrast-q{font-size:14px;color:#f0f0f8;font-style:italic;margin-bottom:8px;line-height:1.5}
.tp-contrast-problem{font-size:12px;color:#6b7280;line-height:1.6}
.tp-steps{display:flex;flex-direction:column;gap:16px}
.tp-step{display:flex;gap:16px;align-items:flex-start}
.tp-step-n{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;line-height:1;flex-shrink:0;width:36px}
.tp-step-label{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:6px}
.tp-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.tp-example{background:#111118;border:1px solid rgba(248,113,113,.15);border-radius:12px;padding:20px}
.tp-example-q{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f87171;margin-bottom:12px}
.tp-example-line{font-size:13px;color:#d1d5db;line-height:1.85;margin-bottom:8px}
.tp-links{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:40px}
@media(max-width:540px){.tp-links{grid-template-columns:1fr}}
.tp-link-card{background:#111118;border:1px solid;border-radius:12px;padding:18px}
.tp-link-title{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:8px}
.tp-link-body{font-size:12px;color:#6b7280;line-height:1.7;margin-bottom:12px}
.tp-link-btn{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;text-decoration:none;border:1px solid;padding:7px 14px;border-radius:8px;display:inline-block}
`;
