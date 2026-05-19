// app/thinking/constraint-map/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Thinking", badge:"Thinking · 分析工具", id:"T-11",
    title:"约束识别", subtitle:"找到真正的边界，而不是想象中的边界",
    tagline:"约束识别不是找借口，而是找到你真正必须在其内工作的边界——然后在这个边界内寻找最大的解决空间。",
    what_title:"约束的真正作用",
    what_body:"约束定义了可能性空间。识别约束不是为了接受限制，而是为了知道在哪里努力有用、在哪里努力是在对抗不可能改变的事实。错误识别约束会浪费大量资源。",
    types_title:"约束的两个层次",
    types:[
      { label:"硬约束", desc:"不可绕过，任何方案都必须在其内工作", examples:["物理定律", "已发生的历史", "法律红线", "不可恢复的资源限制"], color:"#fca5a5" },
      { label:"软约束", desc:"在当前条件下存在，但可以通过足够的资源或创新绕过", examples:["预算限制（可以融资）", "技术限制（可以研发）", "市场接受度（可以教育）", "组织能力（可以培训）"], color:"#fbbf24" },
    ],
    steps_title:"操作步骤",
    steps:[
      { n:"01", label:"列出所有感知到的约束", body:"把你认为不可能或做不到的原因全部列出。不要在这一步评判，先全部列出。" },
      { n:"02", label:"区分硬约束与软约束", body:"问：这个约束在物理上、逻辑上、或历史上是不可改变的吗？还是只是在当前条件下很难改变？" },
      { n:"03", label:"找到软约束的变量", body:"每个软约束背后都有让它成立的条件。找到这些条件，就找到了可以改变的杠杆。" },
      { n:"04", label:"在硬约束内寻找最大空间", body:"硬约束是真正的边界。在这个边界内，解决方案的空间往往比想象的大得多。" },
    ],
    sandbox_title:"在 Sandbox 中的用法",
    sandbox_body:"主要支持 Step 3 System Analysis。在分析系统时，用它区分 Actors、Dependencies 和 Constraints 中哪些是真正不可改变的，哪些是可以通过设计绕过的。",
    sandbox_link:"进入 Sandbox →", sandbox_href:"/sandbox",
    related_title:"相关工具",
    related:[
      { id:"T-09", label:"第一性原理", href:"/thinking/first-principles" },
      { id:"T-10", label:"假设拆解", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"二阶效应", href:"/thinking/second-order" },
    ],
    prev:"← 假设拆解", prev_href:"/thinking/assumption-audit",
    next:"二阶效应 →", next_href:"/thinking/second-order",
  },
  en: {
    back:"← Thinking", badge:"Thinking · Analysis Tools", id:"T-11",
    title:"Constraint Map", subtitle:"Find the real boundaries, not the imagined ones",
    tagline:"Constraint mapping is not about finding excuses. It is about finding the real boundaries within which you must work — and then finding the maximum solution space within those boundaries.",
    what_title:"What Constraints Actually Do",
    what_body:"Constraints define the space of possibility. Identifying them is not about accepting limits, but about knowing where effort is useful and where it is fighting against facts that cannot be changed. Misidentifying constraints wastes enormous resources.",
    types_title:"Two Levels of Constraints",
    types:[
      { label:"Hard constraints", desc:"Cannot be bypassed — all solutions must work within them", examples:["Laws of physics", "History that has already happened", "Legal red lines", "Irrecoverable resource limits"], color:"#fca5a5" },
      { label:"Soft constraints", desc:"Exist under current conditions but can be bypassed with sufficient resources or innovation", examples:["Budget limits (can be financed)", "Technical limits (can be R&D'd)", "Market acceptance (can be educated)", "Organisational capacity (can be trained)"], color:"#fbbf24" },
    ],
    steps_title:"How to Apply It",
    steps:[
      { n:"01", label:"List all perceived constraints", body:"Write down all the reasons you think something is 'impossible' or 'can't be done'. Don't evaluate at this stage — list everything first." },
      { n:"02", label:"Distinguish hard from soft constraints", body:"Ask: is this constraint physically, logically, or historically unchangeable? Or is it just very hard to change under current conditions?" },
      { n:"03", label:"Find the variables behind soft constraints", body:"Every soft constraint is sustained by conditions that make it hold. Find those conditions and you find the levers that can be changed." },
      { n:"04", label:"Find maximum space within hard constraints", body:"Hard constraints are the real boundary. Within that boundary, the solution space is usually much larger than imagined." },
    ],
    sandbox_title:"Use in Sandbox",
    sandbox_body:"Primarily supports Step 3 System Analysis. When analysing the system, use it to distinguish which Actors, Dependencies, and Constraints are truly unchangeable and which can be bypassed through design.",
    sandbox_link:"Enter Sandbox →", sandbox_href:"/sandbox",
    related_title:"Related Tools",
    related:[
      { id:"T-09", label:"First Principles", href:"/thinking/first-principles" },
      { id:"T-10", label:"Assumption Audit", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"Second-Order Effects", href:"/thinking/second-order" },
    ],
    prev:"← Assumption Audit", prev_href:"/thinking/assumption-audit",
    next:"Second-Order Effects →", next_href:"/thinking/second-order",
  },
  de: {
    back:"← Thinking", badge:"Thinking · Analysewerkzeuge", id:"T-11",
    title:"Einschränkungs-Karte", subtitle:"Echte Grenzen finden, nicht vorgestellte",
    tagline:"Einschränkungs-Mapping dient nicht dem Finden von Ausreden. Es geht darum, echte Grenzen zu finden — und dann den maximalen Lösungsraum innerhalb dieser Grenzen zu finden.",
    what_title:"Was Einschränkungen tatsächlich tun",
    what_body:"Einschränkungen definieren den Möglichkeitsraum. Sie zu identifizieren bedeutet nicht, Grenzen zu akzeptieren, sondern zu wissen, wo Aufwand nützlich ist und wo er gegen unveränderbare Fakten kämpft.",
    types_title:"Zwei Ebenen von Einschränkungen",
    types:[
      { label:"Harte Einschränkungen", desc:"Können nicht umgangen werden — alle Lösungen müssen innerhalb arbeiten", examples:["Naturgesetze", "Bereits geschehene Geschichte", "Rechtliche Grenzen", "Unwiederbringliche Ressourcenlimits"], color:"#fca5a5" },
      { label:"Weiche Einschränkungen", desc:"Existieren unter aktuellen Bedingungen, können aber mit ausreichend Ressourcen umgangen werden", examples:["Budgetlimits (können finanziert werden)", "Technische Limits (können erforscht werden)", "Marktakzeptanz (kann erzogen werden)"], color:"#fbbf24" },
    ],
    steps_title:"Anwendung",
    steps:[
      { n:"01", label:"Alle wahrgenommenen Einschränkungen auflisten", body:"Alle Gründe aufschreiben, warum etwas 'unmöglich' ist. Nicht bewerten — zuerst alles auflisten." },
      { n:"02", label:"Hart von weich unterscheiden", body:"Fragen: Ist diese Einschränkung physisch, logisch oder historisch unveränderbar? Oder nur unter aktuellen Bedingungen schwer zu ändern?" },
      { n:"03", label:"Variablen hinter weichen Einschränkungen finden", body:"Jede weiche Einschränkung wird durch Bedingungen aufrechterhalten. Diese Bedingungen zu finden bedeutet, die veränderbaren Hebel zu finden." },
      { n:"04", label:"Maximalen Raum innerhalb harter Einschränkungen finden", body:"Harte Einschränkungen sind die echte Grenze. Innerhalb dieser Grenze ist der Lösungsraum meist viel größer als vorgestellt." },
    ],
    sandbox_title:"Verwendung im Sandbox",
    sandbox_body:"Unterstützt hauptsächlich Step 3 System Analysis. Damit unterscheiden, welche Actors, Dependencies und Constraints wirklich unveränderbar sind und welche durch Design umgangen werden können.",
    sandbox_link:"Sandbox betreten →", sandbox_href:"/sandbox",
    related_title:"Verwandte Werkzeuge",
    related:[
      { id:"T-09", label:"Erste Prinzipien", href:"/thinking/first-principles" },
      { id:"T-10", label:"Annahmen-Audit", href:"/thinking/assumption-audit" },
      { id:"T-12", label:"Zweitrangige Effekte", href:"/thinking/second-order" },
    ],
    prev:"← Annahmen-Audit", prev_href:"/thinking/assumption-audit",
    next:"Zweitrangige Effekte →", next_href:"/thinking/second-order",
  },
};

export default async function ConstraintMapPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="cm-root"><div className="cm-inner">
        <Link href="/thinking" className="cm-back">{t.back}</Link>
        <div className="cm-header-top"><span className="cm-badge">{t.badge}</span><span className="cm-id">{t.id}</span></div>
        <h1 className="cm-title">{t.title}</h1>
        <p className="cm-subtitle">{t.subtitle}</p>
        <div className="cm-tagline-block"><p className="cm-tagline">{t.tagline}</p></div>
        <div className="cm-section"><div className="cm-label">{t.what_title}</div><p className="cm-body">{t.what_body}</p></div>
        <div className="cm-section">
          <div className="cm-label">{t.types_title}</div>
          <div className="cm-types">
            {t.types.map((type,i)=>(
              <div key={i} className="cm-type-card" style={{borderColor:`${type.color}33`,background:i===0?"#140a0a":"#100f0a"}}>
                <div className="cm-type-label" style={{color:type.color}}>{type.label}</div>
                <p className="cm-type-desc">{type.desc}</p>
                <ul className="cm-type-examples">
                  {type.examples.map((ex,j)=>(
                    <li key={j} className="cm-type-ex"><span style={{color:type.color}}>·</span><span>{ex}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="cm-section">
          <div className="cm-label">{t.steps_title}</div>
          <div className="cm-steps">
            {t.steps.map((step,i)=>(
              <div key={i} className="cm-step">
                <div className="cm-step-num">{step.n}</div>
                <div><div className="cm-step-label">{step.label}</div><p className="cm-step-body">{step.body}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="cm-sandbox-block">
          <div className="cm-label" style={{color:"#fbbf24"}}>{t.sandbox_title}</div>
          <p className="cm-body" style={{marginBottom:"14px"}}>{t.sandbox_body}</p>
          <Link href={t.sandbox_href} className="cm-sandbox-link">{t.sandbox_link}</Link>
        </div>
        <div className="cm-section">
          <div className="cm-label">{t.related_title}</div>
          <div className="cm-related">
            {t.related.map((r,i)=>(
              <Link key={i} href={r.href} className="cm-related-item">
                <span className="cm-related-id">{r.id}</span>
                <span className="cm-related-label">{r.label}</span>
                <span style={{color:"#6b7280"}}>→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="cm-nav">
          <Link href={t.prev_href} className="cm-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="cm-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.cm-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.cm-inner{max-width:720px;margin:0 auto}
.cm-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}
.cm-back:hover{color:#f0f0f8}
.cm-header-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.cm-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280}
.cm-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#374151;border:1px solid #1f2937;padding:2px 8px;border-radius:4px}
.cm-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.cm-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.cm-tagline-block{border-left:2px solid rgba(251,191,36,.4);padding-left:18px;margin-bottom:28px}
.cm-tagline{font-size:15px;color:#d1d5db;line-height:1.75;font-weight:500}
.cm-section{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:14px}
.cm-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.cm-body{font-size:13.5px;color:#9ca3af;line-height:1.8}
.cm-types{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:520px){.cm-types{grid-template-columns:1fr}}
.cm-type-card{border:1px solid;border-radius:12px;padding:18px}
.cm-type-label{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;margin-bottom:6px}
.cm-type-desc{font-size:12.5px;color:#9ca3af;line-height:1.6;margin-bottom:10px}
.cm-type-examples{list-style:none;display:flex;flex-direction:column;gap:6px}
.cm-type-ex{display:flex;gap:8px;font-size:12.5px;color:#6b7280;line-height:1.5}
.cm-type-ex span:first-child{flex-shrink:0}
.cm-steps{display:flex;flex-direction:column;gap:10px}
.cm-step{display:flex;gap:14px;padding:14px 16px;background:#0a0a12;border-radius:10px}
.cm-step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#fbbf24;flex-shrink:0;min-width:22px;margin-top:2px}
.cm-step-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;margin-bottom:5px}
.cm-step-body{font-size:13px;color:#9ca3af;line-height:1.7}
.cm-sandbox-block{background:#100f0a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:14px}
.cm-sandbox-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;text-decoration:none;color:#fbbf24;border:1px solid rgba(251,191,36,.3);padding:8px 16px;border-radius:8px;display:inline-block;transition:all .18s}
.cm-sandbox-link:hover{background:rgba(251,191,36,.1)}
.cm-related{display:flex;flex-direction:column;gap:8px}
.cm-related-item{display:flex;align-items:center;gap:12px;padding:11px 14px;background:#0a0a12;border-radius:8px;text-decoration:none;transition:background .18s}
.cm-related-item:hover{background:#111120}
.cm-related-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;color:#fbbf24;min-width:34px}
.cm-related-label{font-size:13.5px;color:#d1d5db;flex:1}
.cm-nav{display:flex;justify-content:space-between;gap:12px;margin-top:8px}
.cm-nav-prev,.cm-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.cm-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.cm-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.cm-nav-next{color:#fbbf24;border:1px solid rgba(251,191,36,.3);background:rgba(251,191,36,.07)}
.cm-nav-next:hover{background:rgba(251,191,36,.14)}
@media(max-width:480px){.cm-nav{flex-direction:column}}
`;

