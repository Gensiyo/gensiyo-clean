// app/thinking/inversion/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 分析工具", id:"T-13",
    title:"逆向推导", subtitle:"从失败倒推成功条件",
    tagline:"不要只问我怎么成功。先问我怎么才能确保失败。把失败条件想清楚，就能看见通向成功的真实障碍。",
    what_title:"为什么逆向有效",
    what_body:"正向思维容易被乐观偏差劫持——我们倾向于看见支持成功的证据，忽视威胁失败的证据。逆向推导强迫你主动寻找失败路径，从而发现正向分析容易忽略的盲点。",
    contrast_title:"正向 vs 逆向",
    contrast:[
      { type:"正向思维", q:"我怎么才能成功？", problem:"容易被乐观偏差过滤，忽略真实障碍", color:"#6b7280" },
      { type:"逆向推导", q:"我怎么才能确保失败？", problem:"强迫暴露所有真实失败路径，再逐一排除", color:"#34d399" },
    ],
    steps_title:"操作步骤",
    steps:[
      { n:"01", label:"定义你想要避免的结果", body:"不是我想成功，而是我最不想看见的具体失败是什么？把它写清楚。" },
      { n:"02", label:"穷举失败路径", body:"问：有哪些方式可以确保这个失败发生？越具体越好。不要自我审查。" },
      { n:"03", label:"识别可控的失败条件", body:"在这些失败路径中，哪些是你可以预防或减轻的？哪些是超出控制的？" },
      { n:"04", label:"反转为行动条件", body:"每个可控的失败条件取反，就是你需要确保存在的成功条件。这是你真正需要构建的东西。" },
    ],
    example_title:"示例",
    example_q:"目标：成功推出新产品",
    example_invert:"逆向问题：我怎么才能确保这个产品失败？",
    example_answers:[
      "不了解用户真正的问题",
      "上市时机错误",
      "团队在关键时刻内部失联",
      "价格定位与用户认知不符",
    ],
    example_close:"→ 取反：每一条都变成必须验证的成功条件。",
    sandbox_title:"在 Sandbox 中的用法",
    sandbox_body:"支持 Step 2 Problem Framing 和 Step 4 Concept Design。Framing 阶段用它检查问题定义的盲点；Concept 阶段用它预判方案最容易失败的路径。",
    sandbox_link:"进入 Sandbox →", sandbox_href:"/sandbox",
    related_title:"相关工具",
    related:[
      { id:"T-10", label:"假设拆解", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"二阶效应", href:"/thinking/second-order" },
    ],
    prev:"← 二阶效应", prev_href:"/thinking/second-order",
    next:"← 回到 Thinking", next_href:"/thinking",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Analysis Tools", id:"T-13",
    title:"Inversion", subtitle:"Work backwards from failure to find success conditions",
    tagline:"Don't just ask 'how do I succeed'. First ask 'how do I guarantee failure'. Thinking through the failure conditions clearly lets you see the real obstacles to success.",
    what_title:"Why Inversion Works",
    what_body:"Forward thinking is easily hijacked by optimism bias — we tend to see evidence that supports success and overlook evidence that threatens failure. Inversion forces you to actively seek failure paths, revealing blind spots that forward analysis easily misses.",
    contrast_title:"Forward vs Inverted",
    contrast:[
      { type:"Forward thinking", q:"How do I succeed?", problem:"Easily filtered by optimism bias, real obstacles get ignored", color:"#6b7280" },
      { type:"Inversion", q:"How do I guarantee failure?", problem:"Forces exposure of all real failure paths, then eliminate them one by one", color:"#34d399" },
    ],
    steps_title:"How to Apply It",
    steps:[
      { n:"01", label:"Define the outcome you want to avoid", body:"Not 'I want to succeed' — but 'what is the specific failure I least want to see'? Write it clearly." },
      { n:"02", label:"Exhaust the failure paths", body:"Ask: what are all the ways to guarantee this failure happens? The more specific the better. Do not self-censor." },
      { n:"03", label:"Identify controllable failure conditions", body:"Among these failure paths, which can you prevent or mitigate? Which are beyond your control?" },
      { n:"04", label:"Invert into action conditions", body:"Take the inverse of each controllable failure condition — and you have the success conditions you need to ensure exist. This is what you actually need to build." },
    ],
    example_title:"Example",
    example_q:"Goal: Successfully launch a new product",
    example_invert:"Inverted question: How do I guarantee this product fails?",
    example_answers:[
      "Don't understand the user's real problem",
      "Wrong timing to market",
      "Team loses internal alignment at a critical moment",
      "Pricing misaligns with user perception",
    ],
    example_close:"→ Invert each: every failure condition becomes a success condition that must be verified.",
    sandbox_title:"Use in Sandbox",
    sandbox_body:"Supports Step 2 Problem Framing and Step 4 Concept Design. In Framing, use it to identify blind spots in the problem definition. In Concept, use it to anticipate the most likely failure paths for your solution.",
    sandbox_link:"Enter Sandbox →", sandbox_href:"/sandbox",
    related_title:"Related Tools",
    related:[
      { id:"T-10", label:"Assumption Audit", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"Second-Order Effects", href:"/thinking/second-order" },
    ],
    prev:"← Second-Order Effects", prev_href:"/thinking/second-order",
    next:"← Back to Thinking", next_href:"/thinking",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Analysewerkzeuge", id:"T-13",
    title:"Inversion", subtitle:"Von Misserfolg rückwärts zu Erfolgsbedingungen",
    tagline:"Nicht nur fragen 'Wie gelingt mir das?'. Zuerst fragen 'Wie garantiere ich Scheitern?'. Die Misserfolgsbedingungen durchdenken lässt echte Hindernisse sichtbar werden.",
    what_title:"Warum Inversion funktioniert",
    what_body:"Vorwärtsdenkens wird leicht von Optimismus-Bias gekapert — wir neigen dazu, Beweise für Erfolg zu sehen und Beweise für Scheitern zu übersehen. Inversion zwingt zur aktiven Suche nach Scheiternspfaden.",
    contrast_title:"Vorwärts vs. Inversion",
    contrast:[
      { type:"Vorwärtsdenken", q:"Wie gelingt mir das?", problem:"Leicht durch Optimismus-Bias gefiltert, echte Hindernisse werden ignoriert", color:"#6b7280" },
      { type:"Inversion", q:"Wie garantiere ich Scheitern?", problem:"Erzwingt Aufdeckung aller echten Scheiternspfade, dann einzeln eliminieren", color:"#34d399" },
    ],
    steps_title:"Anwendung",
    steps:[
      { n:"01", label:"Das zu vermeidende Ergebnis definieren", body:"Nicht 'Ich will erfolgreich sein' — sondern 'Was ist das konkrete Scheitern, das ich am wenigsten sehen will?'" },
      { n:"02", label:"Scheiternspfade erschöpfen", body:"Fragen: Auf welche Wege lässt sich dieses Scheitern garantieren? Je spezifischer desto besser. Keine Selbstzensur." },
      { n:"03", label:"Kontrollierbare Misserfolgsbedingungen identifizieren", body:"Welche dieser Pfade können verhindert oder gemindert werden? Welche liegen außerhalb der Kontrolle?" },
      { n:"04", label:"In Aktionsbedingungen umkehren", body:"Die Umkehrung jeder kontrollierbaren Misserfolgsbedingung ergibt die Erfolgsbedingungen, die sichergestellt werden müssen." },
    ],
    example_title:"Beispiel",
    example_q:"Ziel: Erfolgreich ein neues Produkt einführen",
    example_invert:"Invertierte Frage: Wie garantiere ich, dass dieses Produkt scheitert?",
    example_answers:[
      "Das echte Problem des Nutzers nicht verstehen",
      "Falscher Markteintrittszeitpunkt",
      "Team verliert interne Ausrichtung in einem kritischen Moment",
      "Preisgestaltung passt nicht zur Nutzerwahrnehmung",
    ],
    example_close:"→ Umkehren: Jede Misserfolgsbedingung wird zu einer Erfolgsbedingung, die verifiziert werden muss.",
    sandbox_title:"Verwendung im Sandbox",
    sandbox_body:"Unterstützt Step 2 Problem Framing und Step 4 Concept Design. In Framing blinde Flecken identifizieren; in Concept die wahrscheinlichsten Scheiternspfade der Lösung antizipieren.",
    sandbox_link:"Sandbox betreten →", sandbox_href:"/sandbox",
    related_title:"Verwandte Werkzeuge",
    related:[
      { id:"T-10", label:"Annahmen-Audit", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"Zweitrangige Effekte", href:"/thinking/second-order" },
    ],
    prev:"← Zweitrangige Effekte", prev_href:"/thinking/second-order",
    next:"← Zurück zu Thinking", next_href:"/thinking",
  },
};

export default async function InversionPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="iv-root"><div className="iv-inner">
        <Link href="/thinking" className="iv-back">{t.back}</Link>
        <div className="iv-header-top"><span className="iv-badge">{t.badge}</span><span className="iv-id">{t.id}</span></div>
        <h1 className="iv-title">{t.title}</h1>
        <p className="iv-subtitle">{t.subtitle}</p>
        <div className="iv-tagline-block"><p className="iv-tagline">{t.tagline}</p></div>

        <div className="iv-section"><div className="iv-label">{t.what_title}</div><p className="iv-body">{t.what_body}</p></div>

        <div className="iv-section">
          <div className="iv-label">{t.contrast_title}</div>
          <div className="iv-contrast">
            {t.contrast.map((c,i)=>(
              <div key={i} className="iv-contrast-card" style={{borderColor:`${c.color}33`,opacity:i===0?0.7:1}}>
                <div className="iv-contrast-type" style={{color:c.color}}>{c.type}</div>
                <p className="iv-contrast-q">"{c.q}"</p>
                <p className="iv-contrast-problem">{c.problem}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="iv-section">
          <div className="iv-label">{t.steps_title}</div>
          <div className="iv-steps">
            {t.steps.map((step,i)=>(
              <div key={i} className="iv-step">
                <div className="iv-step-num">{step.n}</div>
                <div><div className="iv-step-label">{step.label}</div><p className="iv-step-body">{step.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="iv-example-block">
          <div className="iv-label">{t.example_title}</div>
          <p className="iv-example-q">{t.example_q}</p>
          <p className="iv-example-invert">{t.example_invert}</p>
          <ul className="iv-example-list">
            {t.example_answers.map((a,i)=>(
              <li key={i} className="iv-example-item"><span style={{color:"#fca5a5"}}>→</span><span>{a}</span></li>
            ))}
          </ul>
          <p className="iv-example-close">{t.example_close}</p>
        </div>

        <div className="iv-sandbox-block">
          <div className="iv-label" style={{color:"#fbbf24"}}>{t.sandbox_title}</div>
          <p className="iv-body" style={{marginBottom:"14px"}}>{t.sandbox_body}</p>
          <Link href={t.sandbox_href} className="iv-sandbox-link">{t.sandbox_link}</Link>
        </div>

        <div className="iv-section">
          <div className="iv-label">{t.related_title}</div>
          <div className="iv-related">
            {t.related.map((r,i)=>(
              <Link key={i} href={r.href} className="iv-related-item">
                <span className="iv-related-id">{r.id}</span>
                <span className="iv-related-label">{r.label}</span>
                <span style={{color:"#6b7280"}}>→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="iv-nav">
          <Link href={t.prev_href} className="iv-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="iv-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.iv-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.iv-inner{max-width:720px;margin:0 auto}
.iv-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.iv-back:hover{color:#f0f0f8}
.iv-header-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.iv-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.iv-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.iv-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.iv-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.iv-tagline-block{border-left:2px solid rgba(52,211,153,.4);padding-left:18px;margin-bottom:28px}
.iv-tagline{font-size:15px;color:#d1d5db;line-height:1.75;font-weight:500}
.iv-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.iv-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.iv-body{font-size:13.5px;color:#9ca3af;line-height:1.8}
.iv-contrast{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:520px){.iv-contrast{grid-template-columns:1fr}}
.iv-contrast-card{border:1px solid;border-radius:12px;padding:16px;background:#0a0a12}
.iv-contrast-type{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;margin-bottom:8px}
.iv-contrast-q{font-size:13.5px;font-weight:500;color:#f0f0f8;margin-bottom:8px;line-height:1.5;font-style:italic}
.iv-contrast-problem{font-size:12px;color:#6b7280;line-height:1.65}
.iv-steps{display:flex;flex-direction:column;gap:10px}
.iv-step{display:flex;gap:14px;padding:14px 16px;background:#0a0a12;border-radius:10px}
.iv-step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#34d399;flex-shrink:0;min-width:22px;margin-top:2px}
.iv-step-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:5px}
.iv-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.iv-example-block{background:#0a100a;border:1px solid rgba(52,211,153,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.iv-example-q{font-size:14px;font-weight:500;color:#f0f0f8;margin-bottom:8px}
.iv-example-invert{font-size:13px;color:#34d399;margin-bottom:12px;font-style:italic}
.iv-example-list{list-style:none;display:flex;flex-direction:column;gap:7px;margin-bottom:14px}
.iv-example-item{display:flex;gap:9px;font-size:13px;color:#9ca3af;line-height:1.6}
.iv-example-item span:first-child{flex-shrink:0}
.iv-example-close{font-size:13px;color:#34d399;font-weight:500;border-top:1px solid rgba(52,211,153,.15);padding-top:12px}
.iv-sandbox-block{background:#100f0a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.iv-sandbox-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;color:#fbbf24;border:1px solid rgba(251,191,36,.3);padding:8px 16px;border-radius:8px;display:inline-block;transition:all .18s}
.iv-sandbox-link:hover{background:rgba(251,191,36,.1)}
.iv-related{display:flex;flex-direction:column;gap:8px}
.iv-related-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#0a0a12;border-radius:8px;text-decoration:none;transition:background .18s}
.iv-related-item:hover{background:#111120}
.iv-related-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#34d399;min-width:34px}
.iv-related-label{font-size:13.5px;color:#d1d5db;flex:1}
.iv-nav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.iv-nav-prev,.iv-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.iv-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.iv-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.iv-nav-next{color:#34d399;border:1px solid rgba(52,211,153,.3);background:rgba(52,211,153,.07)}
.iv-nav-next:hover{background:rgba(52,211,153,.14)}
@media(max-width:480px){.iv-nav{flex-direction:column}}
`;
