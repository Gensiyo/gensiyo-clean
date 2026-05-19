// app/thinking/systems-thinking/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 决策架构", id:"T-10b",
    title:"系统思维", subtitle:"看见部分如何构成整体",
    tagline:"系统思维不是分析更多细节，而是改变分析的角度：从孤立的部分，转向部分之间的关系与涌现行为。",
    what_title:"为什么系统思维重要",
    what_body:"大多数决策失败不是因为对某个部分判断错误，而是因为没有看见部分之间的反馈循环、时间延迟和涌现效应。系统思维让你看见这些隐藏结构——那些让系统产生意外行为的真正原因。",
    concepts_title:"核心概念",
    concepts:[
      { name:"反馈循环", desc:"结果影响原因。正向反馈放大变化，负向反馈稳定系统。识别你面对的是哪种循环，是理解系统行为的第一步。", color:"#34d399" },
      { name:"时间延迟", desc:"系统中的变化往往不会立即显现。忽略时间延迟会导致过度反应——在效果出现之前就不断加码干预。", color:"#60a5fa" },
      { name:"涌现行为", desc:"系统层面的行为无法从单个部分预测。城市的交通拥堵不是任何一辆车造成的，而是所有车共同行为的涌现结果。", color:"#a78bfa" },
      { name:"杠杆点", desc:"系统中存在少数几个关键位置，在这里施加小的改变可以产生大的系统性影响。找到杠杆点是系统干预的核心。", color:"#fbbf24" },
    ],
    steps_title:"如何应用系统思维",
    steps:[
      { n:"01", label:"画出系统边界", body:"这个问题涉及哪些主要元素？把它们列出来。然后问：这个范围足够吗？有没有被忽略的重要外部因素？" },
      { n:"02", label:"识别反馈循环", body:"这些元素之间有哪些相互影响？哪些是自我强化的正反馈？哪些是自我纠正的负反馈？" },
      { n:"03", label:"寻找时间延迟", body:"哪些影响是延迟出现的？如果你今天做了改变，效果什么时候才会显现？" },
      { n:"04", label:"识别杠杆点", body:"在这个系统中，改变哪一个元素或关系，会对整体产生最大影响？这通常不是最明显的那个。" },
    ],
    example_title:"示例：城市交通系统",
    example_body:"元素：道路、车辆、司机行为、公共交通、停车位\n\n反馈循环：更多道路→更多车辆（正反馈）；拥堵加重→部分人转乘公共交通（负反馈）\n\n时间延迟：建设新道路需要5-10年，但交通行为在6个月内改变\n\n杠杆点：停车费定价（影响私家车使用率，比新建道路更快、成本更低）",
    sandbox_title:"在 Sandbox 中练习",
    sandbox_body:"系统思维在'系统分析'步骤（Step 3）中直接应用——识别问题的核心反馈结构和关键约束。",
    sandbox_link:"尝试挑战 →",
    sandbox_href:"/sandbox/homework/future-cities-2050",
    irm_title:"与 IRM 的联系",
    irm_body:"IRM-09 的脆弱性（Fragility）评分本质上是一个系统问题：这个决策对外部系统的单点失败有多敏感？",
    irm_link:"IRM-09 决策结构分析 →",
    irm_href:"/gen-invest/irm/irm-09",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Decision Architecture", id:"T-10b",
    title:"Systems Thinking", subtitle:"Seeing how parts constitute the whole",
    tagline:"Systems thinking is not analysing more details — it is changing the angle of analysis: from isolated parts to the relationships between parts and emergent behaviour.",
    what_title:"Why systems thinking matters",
    what_body:"Most decision failures are not because of wrong judgement about a single part, but because feedback loops, time delays and emergent effects between parts were not seen. Systems thinking lets you see these hidden structures — the real reasons systems produce unexpected behaviour.",
    concepts_title:"Core concepts",
    concepts:[
      { name:"Feedback loops", desc:"Outcomes affect causes. Positive feedback amplifies change; negative feedback stabilises systems. Identifying which type you face is the first step to understanding system behaviour.", color:"#34d399" },
      { name:"Time delays", desc:"Changes in systems often do not show immediately. Ignoring time delays leads to overreaction — continuously adding interventions before effects appear.", color:"#60a5fa" },
      { name:"Emergent behaviour", desc:"System-level behaviour cannot be predicted from individual parts. Urban traffic congestion is not caused by any single car — it emerges from the collective behaviour of all cars.", color:"#a78bfa" },
      { name:"Leverage points", desc:"A few critical positions exist in any system where small changes can produce large systemic effects. Finding leverage points is the core of systems intervention.", color:"#fbbf24" },
    ],
    steps_title:"How to apply systems thinking",
    steps:[
      { n:"01", label:"Draw the system boundary", body:"What are the main elements involved in this problem? List them. Then ask: is this scope sufficient? Are there important external factors being ignored?" },
      { n:"02", label:"Identify feedback loops", body:"What mutual influences exist between elements? Which are self-reinforcing positive feedback? Which are self-correcting negative feedback?" },
      { n:"03", label:"Find time delays", body:"Which effects appear with delay? If you make a change today, when will the effect show?" },
      { n:"04", label:"Identify leverage points", body:"In this system, changing which element or relationship would have the greatest overall impact? This is usually not the most obvious one." },
    ],
    example_title:"Example: Urban transport system",
    example_body:"Elements: roads, vehicles, driver behaviour, public transport, parking\n\nFeedback loops: More roads → more vehicles (positive); worse congestion → some switch to public transport (negative)\n\nTime delays: Building new roads takes 5-10 years, but behaviour changes in 6 months\n\nLeverage point: Parking pricing",
    sandbox_title:"Practice in Sandbox",
    sandbox_body:"Systems thinking applies directly in Sandbox Step 3 (System Analysis) — identifying the core feedback structure and key constraints of a problem.",
    sandbox_link:"Try a challenge →",
    sandbox_href:"/sandbox/homework/future-cities-2050",
    irm_title:"Connection to IRM",
    irm_body:"IRM-09's Fragility score is essentially a systems question: how sensitive is this decision to single-point failures in external systems?",
    irm_link:"IRM-09 Decision Structure →",
    irm_href:"/gen-invest/irm/irm-09",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Entscheidungsarchitektur", id:"T-10b",
    title:"Systemdenken", subtitle:"Sehen wie Teile das Ganze bilden",
    tagline:"Systemdenken bedeutet nicht mehr Details analysieren — es bedeutet den Analysewinkel zu ändern: von isolierten Teilen zu den Beziehungen zwischen Teilen und emergenten Verhaltensweisen.",
    what_title:"Warum Systemdenken wichtig ist",
    what_body:"Die meisten Entscheidungsversagen entstehen nicht durch falsches Urteil über einen einzelnen Teil, sondern weil Rückkopplungsschleifen, Zeitverzögerungen und emergente Effekte zwischen Teilen nicht gesehen wurden.",
    concepts_title:"Kernkonzepte",
    concepts:[
      { name:"Rückkopplungsschleifen", desc:"Ergebnisse beeinflussen Ursachen. Positive Rückkopplung verstärkt Veränderung; negative Rückkopplung stabilisiert Systeme.", color:"#34d399" },
      { name:"Zeitverzögerungen", desc:"Veränderungen in Systemen zeigen sich oft nicht sofort. Das Ignorieren von Zeitverzögerungen führt zu Überreaktionen.", color:"#60a5fa" },
      { name:"Emergentes Verhalten", desc:"Verhalten auf Systemebene kann nicht aus einzelnen Teilen vorhergesagt werden.", color:"#a78bfa" },
      { name:"Hebelpunkte", desc:"In jedem System existieren wenige kritische Positionen, wo kleine Änderungen große systemische Effekte erzeugen können.", color:"#fbbf24" },
    ],
    steps_title:"Wie man Systemdenken anwendet",
    steps:[
      { n:"01", label:"Systemgrenzen zeichnen", body:"Welche Hauptelemente sind in diesem Problem involviert? Liste sie auf. Dann fragen: Ist dieser Umfang ausreichend?" },
      { n:"02", label:"Rückkopplungsschleifen identifizieren", body:"Welche gegenseitigen Einflüsse bestehen zwischen Elementen?" },
      { n:"03", label:"Zeitverzögerungen finden", body:"Welche Effekte erscheinen mit Verzögerung? Wenn du heute eine Änderung vornimmst, wann wird der Effekt sichtbar?" },
      { n:"04", label:"Hebelpunkte identifizieren", body:"Welches Element oder welche Beziehung zu ändern hätte den größten Gesamteffekt?" },
    ],
    example_title:"Beispiel: Städtisches Verkehrssystem",
    example_body:"Elemente: Straßen, Fahrzeuge, Fahrerverhalten, öffentlicher Verkehr\n\nRückkopplungsschleifen: Mehr Straßen → mehr Fahrzeuge (positiv); schlimmere Staus → einige wechseln (negativ)\n\nZeitverzögerungen: 5-10 Jahre für Straßen, 6 Monate für Verhaltensänderung\n\nHebelpunkt: Parkgebührengestaltung",
    sandbox_title:"Im Sandbox üben",
    sandbox_body:"Systemdenken wird in Sandbox Schritt 3 (Systemanalyse) direkt angewendet.",
    sandbox_link:"Challenge versuchen →",
    sandbox_href:"/sandbox/homework/future-cities-2050",
    irm_title:"Verbindung zu IRM",
    irm_body:"IRM-09s Fragilität ist im Wesentlichen eine Systemfrage: Wie anfällig ist diese Entscheidung für Einzelpunkt-Ausfälle in externen Systemen?",
    irm_link:"IRM-09 Entscheidungsstruktur →",
    irm_href:"/gen-invest/irm/irm-09",
  },
};

export default async function SystemsThinkingPage() {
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
            <h2 className="tp-h2">{t.concepts_title}</h2>
            <div className="tp-concepts">
              {t.concepts.map((c, i) => (
                <div key={i} className="tp-concept" style={{ borderColor: c.color + "33" }}>
                  <div className="tp-concept-dot" style={{ background: c.color }} />
                  <div>
                    <div className="tp-concept-name" style={{ color: c.color }}>{c.name}</div>
                    <div className="tp-concept-desc">{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="tp-section">
            <h2 className="tp-h2">{t.steps_title}</h2>
            <div className="tp-steps">
              {t.steps.map((s, i) => (
                <div key={i} className="tp-step">
                  <div className="tp-step-n" style={{ color:"#34d399" }}>{s.n}</div>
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
              <pre className="tp-example-body">{t.example_body}</pre>
            </div>
          </div>
          <div className="tp-links">
            <div className="tp-link-card" style={{ borderColor:"rgba(52,211,153,.25)" }}>
              <div className="tp-link-title">{t.sandbox_title}</div>
              <p className="tp-link-body">{t.sandbox_body}</p>
              <Link href={t.sandbox_href} className="tp-link-btn" style={{ color:"#34d399", borderColor:"rgba(52,211,153,.3)", background:"rgba(52,211,153,.06)" }}>{t.sandbox_link}</Link>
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
.tp-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#34d399;margin-bottom:14px}
.tp-title{font-family:'Syne',sans-serif;font-size:clamp(28px,4vw,44px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:8px;line-height:1.1}
.tp-subtitle{font-size:16px;color:#9ca3af;margin-bottom:20px}
.tp-tagline{font-size:14px;color:#d1d5db;line-height:1.8;font-style:italic;border-left:3px solid #34d399;padding-left:16px}
.tp-section{margin-bottom:36px}
.tp-h2{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#f0f0f8;margin-bottom:14px;letter-spacing:.02em}
.tp-body{font-size:14px;color:#d1d5db;line-height:1.85}
.tp-concepts{display:flex;flex-direction:column;gap:12px}
.tp-concept{background:#111118;border:1px solid;border-radius:12px;padding:16px;display:flex;gap:12px;align-items:flex-start}
.tp-concept-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px}
.tp-concept-name{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;margin-bottom:5px}
.tp-concept-desc{font-size:13px;color:#9ca3af;line-height:1.7}
.tp-steps{display:flex;flex-direction:column;gap:16px}
.tp-step{display:flex;gap:16px;align-items:flex-start}
.tp-step-n{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;line-height:1;flex-shrink:0;width:36px}
.tp-step-label{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:6px}
.tp-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.tp-example{background:#111118;border:1px solid rgba(52,211,153,.15);border-radius:12px;padding:20px}
.tp-example-body{font-size:13px;color:#d1d5db;line-height:1.85;white-space:pre-wrap;font-family:'DM Sans',sans-serif}
.tp-links{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:40px}
@media(max-width:540px){.tp-links{grid-template-columns:1fr}}
.tp-link-card{background:#111118;border:1px solid;border-radius:12px;padding:18px}
.tp-link-title{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:8px}
.tp-link-body{font-size:12px;color:#6b7280;line-height:1.7;margin-bottom:12px}
.tp-link-btn{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;text-decoration:none;border:1px solid;padding:7px 14px;border-radius:8px;display:inline-block}
`;
