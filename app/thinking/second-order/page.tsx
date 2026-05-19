// app/thinking/second-order/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 分析工具", id:"T-12",
    title:"二阶效应", subtitle:"决策的次生后果",
    tagline:"一阶效应是你预期的结果。二阶效应是那些结果触发的下一轮变化。大多数灾难不来自一阶失败，而来自未被预见的二阶连锁。",
    what_title:"为什么二阶效应重要",
    what_body:"每个行动都会改变系统状态。系统状态的改变会触发其他行动者的响应。这些响应会产生新的后果。只分析一阶效应等于只看见第一张多米诺骨牌倒下，却没有看见后面的整排。",
    chain_title:"一阶 → 二阶 → 三阶",
    chain:[
      { level:"1阶", desc:"你的直接行动产生的直接结果", example:"降价 → 销量增加", color:"#60a5fa" },
      { level:"2阶", desc:"直接结果引发的系统响应", example:"销量增加 → 竞争对手也降价", color:"#a78bfa" },
      { level:"3阶", desc:"系统响应引发的进一步变化", example:"全行业价格战 → 利润空间消失", color:"#fca5a5" },
    ],
    steps_title:"操作步骤",
    steps:[
      { n:"01", label:"明确一阶效应", body:"先把你直接预期的结果写清楚。这是起点，不是终点。" },
      { n:"02", label:"问：谁会响应这个结果？", body:"这个结果会改变哪些行动者的处境？他们会如何应对？" },
      { n:"03", label:"追踪响应链", body:"每个响应都会成为下一轮的输入。追踪到你认为影响可以忽略的层级为止。" },
      { n:"04", label:"识别关键节点", body:"在哪个层级存在不可逆的转折点？这是需要重点关注的风险。" },
    ],
    sandbox_title:"在 Sandbox 中的用法",
    sandbox_body:"主要支持 Step 4 Concept Design。在设计方案时，用它检查你的 concept 在系统中会触发什么连锁反应，而不仅仅是直接影响。",
    sandbox_link:"进入 Sandbox →", sandbox_href:"/sandbox",
    related_title:"相关工具",
    related:[
      { id:"T-11", label:"约束识别", href:"/thinking/constraint-map" },
      { id:"T-13", label:"逆向推导", href:"/thinking/inversion" },
    ],
    prev:"← 约束识别", prev_href:"/thinking/constraint-map",
    next:"逆向推导 →", next_href:"/thinking/inversion",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Analysis Tools", id:"T-12",
    title:"Second-Order Effects", subtitle:"The downstream consequences of decisions",
    tagline:"First-order effects are the results you expect. Second-order effects are the next round of changes those results trigger. Most disasters do not come from first-order failures — they come from unforeseen second-order chains.",
    what_title:"Why Second-Order Effects Matter",
    what_body:"Every action changes the state of the system. Changes in system state trigger responses from other actors. Those responses produce new consequences. Analysing only first-order effects means seeing only the first domino fall, while missing the entire row behind it.",
    chain_title:"1st → 2nd → 3rd Order",
    chain:[
      { level:"1st order", desc:"The direct result of your direct action", example:"Lower prices → sales increase", color:"#60a5fa" },
      { level:"2nd order", desc:"The system response triggered by the direct result", example:"Sales increase → competitors also lower prices", color:"#a78bfa" },
      { level:"3rd order", desc:"Further changes triggered by the system response", example:"Industry-wide price war → profit margins disappear", color:"#fca5a5" },
    ],
    steps_title:"How to Apply It",
    steps:[
      { n:"01", label:"Clarify first-order effects", body:"Write out the direct outcomes you expect. This is the starting point, not the endpoint." },
      { n:"02", label:"Ask: who responds to this result?", body:"Which actors' situations will be changed by this result? How will they respond?" },
      { n:"03", label:"Trace the response chain", body:"Each response becomes the input for the next round. Trace until impacts become negligible." },
      { n:"04", label:"Identify critical nodes", body:"At which level does an irreversible turning point exist? This is the risk that needs the most attention." },
    ],
    sandbox_title:"Use in Sandbox",
    sandbox_body:"Primarily supports Step 4 Concept Design. When designing solutions, use it to check what chain reactions your concept will trigger in the system — not just the direct impact.",
    sandbox_link:"Enter Sandbox →", sandbox_href:"/sandbox",
    related_title:"Related Tools",
    related:[
      { id:"T-11", label:"Constraint Map", href:"/thinking/constraint-map" },
      { id:"T-13", label:"Inversion", href:"/thinking/inversion" },
    ],
    prev:"← Constraint Map", prev_href:"/thinking/constraint-map",
    next:"Inversion →", next_href:"/thinking/inversion",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Analysewerkzeuge", id:"T-12",
    title:"Zweitrangige Effekte", subtitle:"Die nachgelagerten Konsequenzen von Entscheidungen",
    tagline:"Erstrangige Effekte sind die erwarteten Ergebnisse. Zweitrangige sind die nächste Runde von Veränderungen. Die meisten Katastrophen kommen nicht aus erstrangigen Fehlern — sondern aus unvorhergesehenen zweitrangigen Ketten.",
    what_title:"Warum zweitrangige Effekte wichtig sind",
    what_body:"Jede Aktion verändert den Systemzustand. Veränderungen lösen Reaktionen anderer Akteure aus. Diese erzeugen neue Konsequenzen. Nur erstrangige Effekte zu analysieren bedeutet, nur den ersten Dominostein fallen zu sehen.",
    chain_title:"1. → 2. → 3. Ordnung",
    chain:[
      { level:"1. Ordnung", desc:"Das direkte Ergebnis deiner direkten Aktion", example:"Preissenkung → Umsatzsteigerung", color:"#60a5fa" },
      { level:"2. Ordnung", desc:"Die Systemreaktion auf das direkte Ergebnis", example:"Umsatzsteigerung → Wettbewerber senken auch Preise", color:"#a78bfa" },
      { level:"3. Ordnung", desc:"Weitere Veränderungen durch die Systemreaktion", example:"Branchenweiter Preiskrieg → Gewinnmargen verschwinden", color:"#fca5a5" },
    ],
    steps_title:"Anwendung",
    steps:[
      { n:"01", label:"Erstrangige Effekte klären", body:"Die direkt erwarteten Ergebnisse aufschreiben. Ausgangspunkt, nicht Endpunkt." },
      { n:"02", label:"Fragen: Wer reagiert?", body:"Welche Akteure werden beeinflusst? Wie werden sie reagieren?" },
      { n:"03", label:"Reaktionskette verfolgen", body:"Jede Reaktion wird zum Input für die nächste Runde. Verfolgen bis Auswirkungen vernachlässigbar." },
      { n:"04", label:"Kritische Knotenpunkte identifizieren", body:"Auf welcher Ebene gibt es einen irreversiblen Wendepunkt?" },
    ],
    sandbox_title:"Verwendung im Sandbox",
    sandbox_body:"Unterstützt hauptsächlich Step 4 Concept Design. Damit prüfen, welche Kettenreaktionen das Konzept im System auslöst.",
    sandbox_link:"Sandbox betreten →", sandbox_href:"/sandbox",
    related_title:"Verwandte Werkzeuge",
    related:[
      { id:"T-11", label:"Einschränkungs-Karte", href:"/thinking/constraint-map" },
      { id:"T-13", label:"Inversion", href:"/thinking/inversion" },
    ],
    prev:"← Einschränkungs-Karte", prev_href:"/thinking/constraint-map",
    next:"Inversion →", next_href:"/thinking/inversion",
  },
};

export default async function SecondOrderPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="so-root"><div className="so-inner">
        <Link href="/thinking" className="so-back">{t.back}</Link>
        <div className="so-header-top"><span className="so-badge">{t.badge}</span><span className="so-id">{t.id}</span></div>
        <h1 className="so-title">{t.title}</h1>
        <p className="so-subtitle">{t.subtitle}</p>
        <div className="so-tagline-block"><p className="so-tagline">{t.tagline}</p></div>
        <div className="so-section"><div className="so-label">{t.what_title}</div><p className="so-body">{t.what_body}</p></div>
        <div className="so-section">
          <div className="so-label">{t.chain_title}</div>
          <div className="so-chain">
            {t.chain.map((c,i)=>(
              <div key={i} className="so-chain-item">
                {i>0 && <div className="so-chain-connector">↓</div>}
                <div className="so-chain-card" style={{borderColor:`${c.color}33`}}>
                  <div className="so-chain-level" style={{color:c.color}}>{c.level}</div>
                  <p className="so-chain-desc">{c.desc}</p>
                  <p className="so-chain-example">{c.example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="so-section">
          <div className="so-label">{t.steps_title}</div>
          <div className="so-steps">
            {t.steps.map((step,i)=>(
              <div key={i} className="so-step">
                <div className="so-step-num">{step.n}</div>
                <div><div className="so-step-label">{step.label}</div><p className="so-step-body">{step.body}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="so-sandbox-block">
          <div className="so-label" style={{color:"#fbbf24"}}>{t.sandbox_title}</div>
          <p className="so-body" style={{marginBottom:"14px"}}>{t.sandbox_body}</p>
          <Link href={t.sandbox_href} className="so-sandbox-link">{t.sandbox_link}</Link>
        </div>
        <div className="so-section">
          <div className="so-label">{t.related_title}</div>
          <div className="so-related">
            {t.related.map((r,i)=>(
              <Link key={i} href={r.href} className="so-related-item">
                <span className="so-related-id">{r.id}</span>
                <span className="so-related-label">{r.label}</span>
                <span style={{color:"#6b7280"}}>→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="so-nav">
          <Link href={t.prev_href} className="so-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="so-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.so-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.so-inner{max-width:720px;margin:0 auto}
.so-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.so-back:hover{color:#f0f0f8}
.so-header-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.so-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.so-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.so-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.so-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.so-tagline-block{border-left:2px solid rgba(167,139,250,.4);padding-left:18px;margin-bottom:28px}
.so-tagline{font-size:15px;color:#d1d5db;line-height:1.75;font-weight:500}
.so-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.so-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.so-body{font-size:13.5px;color:#9ca3af;line-height:1.8}
.so-chain{display:flex;flex-direction:column}
.so-chain-connector{text-align:center;color:#374151;font-size:20px;margin:2px 0;line-height:1.2}
.so-chain-card{border:1px solid;border-radius:10px;padding:14px 16px;background:#0a0a12}
.so-chain-level{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;margin-bottom:4px}
.so-chain-desc{font-size:13px;color:#9ca3af;line-height:1.6;margin-bottom:8px}
.so-chain-example{font-size:13px;color:#6b7280;font-style:italic}
.so-steps{display:flex;flex-direction:column;gap:10px}
.so-step{display:flex;gap:14px;padding:14px 16px;background:#0a0a12;border-radius:10px}
.so-step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#a78bfa;flex-shrink:0;min-width:22px;margin-top:2px}
.so-step-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:5px}
.so-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.so-sandbox-block{background:#100f0a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.so-sandbox-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;color:#fbbf24;border:1px solid rgba(251,191,36,.3);padding:8px 16px;border-radius:8px;display:inline-block;transition:all .18s}
.so-sandbox-link:hover{background:rgba(251,191,36,.1)}
.so-related{display:flex;flex-direction:column;gap:8px}
.so-related-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#0a0a12;border-radius:8px;text-decoration:none;transition:background .18s}
.so-related-item:hover{background:#111120}
.so-related-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#a78bfa;min-width:34px}
.so-related-label{font-size:13.5px;color:#d1d5db;flex:1}
.so-nav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.so-nav-prev,.so-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.so-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.so-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.so-nav-next{color:#a78bfa;border:1px solid rgba(167,139,250,.3);background:rgba(167,139,250,.07)}
.so-nav-next:hover{background:rgba(167,139,250,.14)}
@media(max-width:480px){.so-nav{flex-direction:column}}
`;
