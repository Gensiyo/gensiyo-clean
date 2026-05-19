// app/thinking/assumption-audit/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 分析工具", id:"T-10",
    title:"假设拆解", subtitle:"识别哪些理所当然可以质疑",
    tagline:"每个分析都建立在假设上。假设拆解的目的不是否定所有假设，而是让假设变得可见——让你知道自己的分析站在什么地基上。",
    what_title:"为什么假设危险",
    what_body:"隐性假设的危险不在于它们错误，而在于它们不可见。当假设不可见时，它们就不会被检验。当它们不被检验时，它们就会在错误的时刻失效。",
    types_title:"假设的三种类型",
    types:[
      { label:"事实假设", desc:"关于世界状态的假设", example:"例：市场会继续增长", color:"#60a5fa" },
      { label:"因果假设", desc:"关于原因与结果的假设", example:"例：降价会增加销量", color:"#a78bfa" },
      { label:"价值假设", desc:"关于什么重要的假设", example:"例：效率比韧性更重要", color:"#34d399" },
    ],
    steps_title:"操作步骤",
    steps:[
      { n:"01", label:"提取假设", body:"问：这个分析成立，需要什么是真的？把所有隐性前提写出来。" },
      { n:"02", label:"分类", body:"区分事实假设、因果假设、价值假设。不同类型需要不同方式验证。" },
      { n:"03", label:"评估脆弱性", body:"哪个假设如果失效，整个分析就会崩溃？这是最需要优先验证的。" },
      { n:"04", label:"测试或标注", body:"能验证的去验证。不能验证的，明确标注为未经验证的假设，带着标注继续推进。" },
    ],
    sandbox_title:"在 Sandbox 中的用法",
    sandbox_body:"支持 Step 2 Problem Framing 和 Step 5 Reflection。Framing 阶段检查问题定义的假设基础；Reflection 阶段回答哪些假设改变了。",
    sandbox_link:"进入 Sandbox →", sandbox_href:"/sandbox",
    related_title:"相关工具",
    related:[
      { id:"T-09", label:"第一性原理", href:"/thinking/first-principles" },
      { id:"T-11", label:"约束识别", href:"/thinking/constraint-map" },
    ],
    prev:"← 第一性原理", prev_href:"/thinking/first-principles",
    next:"约束识别 →", next_href:"/thinking/constraint-map",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Analysis Tools", id:"T-10",
    title:"Assumption Audit", subtitle:"Identify which 'givens' can be questioned",
    tagline:"Every analysis is built on assumptions. The purpose of an assumption audit is not to negate all assumptions, but to make them visible — so you know what ground your analysis stands on.",
    what_title:"Why Assumptions Are Dangerous",
    what_body:"The danger of hidden assumptions is not that they are wrong, but that they are invisible. When invisible, they are not tested. When not tested, they fail at the worst possible moment.",
    types_title:"Three Types of Assumptions",
    types:[
      { label:"Factual assumptions", desc:"Assumptions about the state of the world", example:"E.g. The market will continue to grow", color:"#60a5fa" },
      { label:"Causal assumptions", desc:"Assumptions about cause and effect", example:"E.g. Lowering prices will increase sales", color:"#a78bfa" },
      { label:"Value assumptions", desc:"Assumptions about what matters", example:"E.g. Efficiency matters more than resilience", color:"#34d399" },
    ],
    steps_title:"How to Apply It",
    steps:[
      { n:"01", label:"Extract assumptions", body:"Ask: for this analysis to hold, what must be true? Write out all hidden premises." },
      { n:"02", label:"Categorise", body:"Distinguish factual, causal, and value assumptions. Different types require different ways to verify." },
      { n:"03", label:"Assess fragility", body:"Which assumption, if it fails, would collapse the entire analysis? This is what most urgently needs verification." },
      { n:"04", label:"Test or flag", body:"Verify what can be verified. For the rest, explicitly flag as 'unverified assumption' and continue with that label." },
    ],
    sandbox_title:"Use in Sandbox",
    sandbox_body:"Supports Step 2 Problem Framing and Step 5 Reflection. In Framing, examine the assumption base of your problem definition. In Reflection, answer 'which assumptions changed'.",
    sandbox_link:"Enter Sandbox →", sandbox_href:"/sandbox",
    related_title:"Related Tools",
    related:[
      { id:"T-09", label:"First Principles", href:"/thinking/first-principles" },
      { id:"T-11", label:"Constraint Map", href:"/thinking/constraint-map" },
    ],
    prev:"← First Principles", prev_href:"/thinking/first-principles",
    next:"Constraint Map →", next_href:"/thinking/constraint-map",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Analysewerkzeuge", id:"T-10",
    title:"Annahmen-Audit", subtitle:"Identifizieren, welche 'Selbstverständlichkeiten' hinterfragt werden können",
    tagline:"Jede Analyse baut auf Annahmen auf. Der Zweck ist nicht alle Annahmen zu negieren, sondern sie sichtbar zu machen — damit klar ist, auf welchem Fundament die Analyse steht.",
    what_title:"Warum Annahmen gefährlich sind",
    what_body:"Die Gefahr versteckter Annahmen liegt nicht darin, dass sie falsch sind, sondern dass sie unsichtbar sind. Unsichtbare Annahmen werden nicht getestet — und scheitern im schlimmsten Moment.",
    types_title:"Drei Arten von Annahmen",
    types:[
      { label:"Tatsachenannahmen", desc:"Annahmen über den Zustand der Welt", example:"Z.B. Der Markt wird weiter wachsen", color:"#60a5fa" },
      { label:"Kausalannahmen", desc:"Annahmen über Ursache und Wirkung", example:"Z.B. Preissenkung erhöht Verkäufe", color:"#a78bfa" },
      { label:"Wertannahmen", desc:"Annahmen darüber, was wichtig ist", example:"Z.B. Effizienz ist wichtiger als Resilienz", color:"#34d399" },
    ],
    steps_title:"Anwendung",
    steps:[
      { n:"01", label:"Annahmen extrahieren", body:"Fragen: Was muss wahr sein, damit diese Analyse gilt? Alle versteckten Prämissen aufschreiben." },
      { n:"02", label:"Kategorisieren", body:"Tatsachen-, Kausal- und Wertannahmen unterscheiden. Verschiedene Typen erfordern unterschiedliche Verifikation." },
      { n:"03", label:"Fragilität bewerten", body:"Welche Annahme würde, wenn sie scheitert, die gesamte Analyse zusammenbrechen lassen?" },
      { n:"04", label:"Testen oder markieren", body:"Was verifizierbar ist, verifizieren. Den Rest explizit als 'unverifizierte Annahme' markieren." },
    ],
    sandbox_title:"Verwendung im Sandbox",
    sandbox_body:"Unterstützt Step 2 Problem Framing und Step 5 Reflection. In Framing die Annahmebasis prüfen; in Reflection 'welche Annahmen sich geändert haben' beantworten.",
    sandbox_link:"Sandbox betreten →", sandbox_href:"/sandbox",
    related_title:"Verwandte Werkzeuge",
    related:[
      { id:"T-09", label:"Erste Prinzipien", href:"/thinking/first-principles" },
      { id:"T-11", label:"Einschränkungs-Karte", href:"/thinking/constraint-map" },
    ],
    prev:"← Erste Prinzipien", prev_href:"/thinking/first-principles",
    next:"Einschränkungs-Karte →", next_href:"/thinking/constraint-map",
  },
};

export default async function AssumptionAuditPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="aa-root"><div className="aa-inner">
        <Link href="/thinking" className="aa-back">{t.back}</Link>
        <div className="aa-header-top"><span className="aa-badge">{t.badge}</span><span className="aa-id">{t.id}</span></div>
        <h1 className="aa-title">{t.title}</h1>
        <p className="aa-subtitle">{t.subtitle}</p>
        <div className="aa-tagline-block"><p className="aa-tagline">{t.tagline}</p></div>
        <div className="aa-section"><div className="aa-label">{t.what_title}</div><p className="aa-body">{t.what_body}</p></div>
        <div className="aa-section">
          <div className="aa-label">{t.types_title}</div>
          <div className="aa-types">
            {t.types.map((type,i)=>(
              <div key={i} className="aa-type-card" style={{borderColor:`${type.color}22`}}>
                <div className="aa-type-label" style={{color:type.color}}>{type.label}</div>
                <p className="aa-type-desc">{type.desc}</p>
                <p className="aa-type-example">{type.example}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="aa-section">
          <div className="aa-label">{t.steps_title}</div>
          <div className="aa-steps">
            {t.steps.map((step,i)=>(
              <div key={i} className="aa-step">
                <div className="aa-step-num">{step.n}</div>
                <div><div className="aa-step-label">{step.label}</div><p className="aa-step-body">{step.body}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="aa-sandbox-block">
          <div className="aa-label" style={{color:"#fbbf24"}}>{t.sandbox_title}</div>
          <p className="aa-body" style={{marginBottom:"14px"}}>{t.sandbox_body}</p>
          <Link href={t.sandbox_href} className="aa-sandbox-link">{t.sandbox_link}</Link>
        </div>
        <div className="aa-section">
          <div className="aa-label">{t.related_title}</div>
          <div className="aa-related">
            {t.related.map((r,i)=>(
              <Link key={i} href={r.href} className="aa-related-item">
                <span className="aa-related-id">{r.id}</span>
                <span className="aa-related-label">{r.label}</span>
                <span style={{color:"#6b7280"}}>→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="aa-nav">
          <Link href={t.prev_href} className="aa-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="aa-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.aa-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.aa-inner{max-width:720px;margin:0 auto}
.aa-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.aa-back:hover{color:#f0f0f8}
.aa-header-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.aa-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.aa-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.aa-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.aa-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.aa-tagline-block{border-left:2px solid rgba(96,165,250,.4);padding-left:18px;margin-bottom:28px}
.aa-tagline{font-size:15px;color:#d1d5db;line-height:1.75;font-weight:500}
.aa-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.aa-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.aa-body{font-size:13.5px;color:#9ca3af;line-height:1.8}
.aa-types{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
@media(max-width:560px){.aa-types{grid-template-columns:1fr}}
.aa-type-card{background:#0a0a12;border:1px solid;border-radius:10px;padding:14px}
.aa-type-label{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;margin-bottom:6px}
.aa-type-desc{font-size:12.5px;color:#9ca3af;line-height:1.6;margin-bottom:8px}
.aa-type-example{font-size:12px;color:#4b5563;line-height:1.6;font-style:italic}
.aa-steps{display:flex;flex-direction:column;gap:10px}
.aa-step{display:flex;gap:14px;padding:14px 16px;background:#0a0a12;border-radius:10px}
.aa-step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#60a5fa;flex-shrink:0;min-width:22px;margin-top:2px}
.aa-step-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:5px}
.aa-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.aa-sandbox-block{background:#100f0a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.aa-sandbox-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;color:#fbbf24;border:1px solid rgba(251,191,36,.3);padding:8px 16px;border-radius:8px;display:inline-block;transition:all .18s}
.aa-sandbox-link:hover{background:rgba(251,191,36,.1)}
.aa-related{display:flex;flex-direction:column;gap:8px}
.aa-related-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#0a0a12;border-radius:8px;text-decoration:none;transition:background .18s}
.aa-related-item:hover{background:#111120}
.aa-related-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#60a5fa;min-width:34px}
.aa-related-label{font-size:13.5px;color:#d1d5db;flex:1}
.aa-nav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.aa-nav-prev,.aa-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.aa-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.aa-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.aa-nav-next{color:#60a5fa;border:1px solid rgba(96,165,250,.3);background:rgba(96,165,250,.07)}
.aa-nav-next:hover{background:rgba(96,165,250,.14)}
@media(max-width:480px){.aa-nav{flex-direction:column}}
`;
