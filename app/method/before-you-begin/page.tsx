// app/method/before-you-begin/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← Method", badge:"Method · 使用前须知", title:"使用前须知", subtitle:"Method 的责任、适用范围与边界",
    intro1:"Method 是一套决策安全框架。",
    intro2:"它不是成功指南。",
    intro3:"在继续之前，请认真阅读本页。",
    applies_title:"Method 适用于什么",
    applies_items:["影响他人生命、尊严或未来","权力与责任不对称","可能造成不可逆后果","一旦错误，难以修复"],
    applies_goal:"Method 的目的只有一个：减速、约束、保护。而不是优化结果。",
    not_title:"Method 不适用于什么",
    not_intro:"请不要将 Method 用于：",
    not_items:["为既定决策背书","施压他人达成共识","用流程加速通过决定","用制度替代责任","宣示道德或智识优越感"],
    not_close:"一旦如此使用，Method 将失去安全意义。",
    resp_title:"责任前提",
    resp_items:["不能把判断外包给框架","不能说是方法让我这么做","决策后果仍由你承担"],
    resp_close:"Method 约束决策，但不替你免责。",
    stop_title:"何时应暂停或停止",
    stop_items:["参与被强制","反对意见被压制","结果早已确定","退出选项已被关闭","道德压力取代风险分析"],
    stop_close:"此时，决策环境已不安全。",
    relation_title:"与 Learn / Mirror 的关系",
    relation_items:[
      {label:"Learn", desc:"负责理解"},
      {label:"Mirror", desc:"负责状态稳定"},
      {label:"Method", desc:"负责决策时刻"},
    ],
    relation_note:"没有 Learn，Method 会变成形式。没有 Mirror，Method 会变成表演。",
    final_title:"最终边界",
    final_body:"Method 不保证做出更好的决定。它存在的意义是：阻止那些在被充分理解之前就会毁掉未来的决定。",
    final_cond_title:"只有当你愿意",
    final_conds:["放慢节奏","接受不确定性","持续承担责任"],
    final_close:"才继续使用 Method。否则，请不要使用。",
    next:"进入 C³R →", next_href:"/method/c3r",
    prev:"← Method", prev_href:"/method",
  },
  en: {
    back:"← Method", badge:"Method · Before You Begin", title:"Before You Begin", subtitle:"Responsibility, scope, and limits of Method",
    intro1:"Method is a decision safety framework.",
    intro2:"It is not a guide to success.",
    intro3:"Please read this page carefully before continuing.",
    applies_title:"What Method Applies To",
    applies_items:["Affects another person's life, dignity, or future","Power and responsibility are asymmetric","May cause irreversible consequences","Once wrong, difficult to repair"],
    applies_goal:"Method has one purpose only: slow down, constrain, protect. Not to optimise outcomes.",
    not_title:"What Method Does Not Apply To",
    not_intro:"Please do not use Method to:",
    not_items:["Endorse a decision already made","Pressure others into consensus","Use process to accelerate decisions","Replace responsibility with procedure","Assert moral or intellectual superiority"],
    not_close:"Once used this way, Method loses its protective meaning.",
    resp_title:"Prerequisite of Responsibility",
    resp_items:["Cannot outsource judgment to the framework","Cannot say 'the method made me do it'","Consequences of decisions remain yours to bear"],
    resp_close:"Method constrains decisions, but does not exempt you from responsibility.",
    stop_title:"When to Pause or Stop",
    stop_items:["Participation is compelled","Dissent is suppressed","Outcome is already determined","Exit options have been closed","Moral pressure has replaced risk analysis"],
    stop_close:"At this point, the decision environment is no longer safe.",
    relation_title:"Relation to Learn / Mirror",
    relation_items:[
      {label:"Learn", desc:"Responsible for understanding"},
      {label:"Mirror", desc:"Responsible for state stability"},
      {label:"Method", desc:"Responsible for the decision moment"},
    ],
    relation_note:"Without Learn, Method becomes formality. Without Mirror, Method becomes performance.",
    final_title:"Final Boundary",
    final_body:"Method does not guarantee better decisions. Its purpose is to stop decisions that would destroy the future before they are properly understood.",
    final_cond_title:"Only if you are willing to",
    final_conds:["Slow down","Accept uncertainty","Continuously bear responsibility"],
    final_close:"Should you continue using Method. Otherwise, please do not use it.",
    next:"Enter C³R →", next_href:"/method/c3r",
    prev:"← Method", prev_href:"/method",
  },
  de: {
    back:"← Method", badge:"Method · Vor dem Beginn", title:"Vor dem Beginn", subtitle:"Verantwortung, Anwendungsbereich und Grenzen von Method",
    intro1:"Method ist ein Entscheidungssicherheitsrahmen.",
    intro2:"Es ist kein Leitfaden zum Erfolg.",
    intro3:"Bitte lese diese Seite sorgfältig durch, bevor du fortfährst.",
    applies_title:"Wofür Method gilt",
    applies_items:["Betrifft das Leben, die Würde oder die Zukunft einer anderen Person","Macht und Verantwortung sind asymmetrisch","Kann irreversible Konsequenzen verursachen","Einmal falsch, schwer zu reparieren"],
    applies_goal:"Method hat nur einen Zweck: verlangsamen, einschränken, schützen. Nicht um Ergebnisse zu optimieren.",
    not_title:"Wofür Method nicht gilt",
    not_intro:"Bitte verwende Method nicht um:",
    not_items:["Eine bereits getroffene Entscheidung zu billigen","Andere unter Druck zu setzen, einen Konsens zu erzielen","Prozesse zu nutzen, um Entscheidungen zu beschleunigen","Verantwortung durch Verfahren zu ersetzen","Moralische oder intellektuelle Überlegenheit zu behaupten"],
    not_close:"Einmal so verwendet, verliert Method seine Schutzwirkung.",
    resp_title:"Voraussetzung der Verantwortung",
    resp_items:["Kann Urteil nicht an den Rahmen auslagern","Kann nicht sagen 'die Methode hat mich dazu gebracht'","Konsequenzen der Entscheidungen bleiben deine"],
    resp_close:"Method schränkt Entscheidungen ein, befreit dich aber nicht von Verantwortung.",
    stop_title:"Wann zu pausieren oder zu stoppen",
    stop_items:["Teilnahme ist erzwungen","Widerspruch wird unterdrückt","Ergebnis ist bereits bestimmt","Ausstiegsoptionen wurden geschlossen","Moralischer Druck hat Risikoanalyse ersetzt"],
    stop_close:"Zu diesem Zeitpunkt ist die Entscheidungsumgebung nicht mehr sicher.",
    relation_title:"Beziehung zu Learn / Mirror",
    relation_items:[
      {label:"Learn", desc:"Verantwortlich für Verstehen"},
      {label:"Mirror", desc:"Verantwortlich für Zustandsstabilität"},
      {label:"Method", desc:"Verantwortlich für den Entscheidungsmoment"},
    ],
    relation_note:"Ohne Learn wird Method zur Formalität. Ohne Mirror wird Method zur Aufführung.",
    final_title:"Letzte Grenze",
    final_body:"Method garantiert keine besseren Entscheidungen. Ihr Zweck ist es, Entscheidungen zu stoppen, die die Zukunft zerstören würden, bevor sie richtig verstanden werden.",
    final_cond_title:"Nur wenn du bereit bist",
    final_conds:["Verlangsamen","Unsicherheit akzeptieren","Kontinuierlich Verantwortung tragen"],
    final_close:"Solltest du Method weiter verwenden. Andernfalls bitte nicht verwenden.",
    next:"C³R betreten →", next_href:"/method/c3r",
    prev:"← Method", prev_href:"/method",
  },
};

export default async function BeforeYouBeginPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{BCSS}</style>
      <div className="by-root"><div className="by-inner">
        <Link href="/method" className="by-back">{t.back}</Link>
        <span className="by-badge">{t.badge}</span>
        <h1 className="by-title">{t.title}</h1>
        <p className="by-subtitle">{t.subtitle}</p>

        <div className="by-intro-block">
          <p className="by-intro1">{t.intro1}</p>
          <p className="by-intro2">{t.intro2}</p>
          <p className="by-intro3">{t.intro3}</p>
        </div>

        <div className="by-card by-applies">
          <div className="by-label by-green">{t.applies_title}</div>
          <ul className="by-list">{t.applies_items.map((item,i)=>(
            <li key={i} className="by-item"><span style={{color:"#34d399"}}>·</span><span>{item}</span></li>
          ))}</ul>
          <p className="by-card-note">{t.applies_goal}</p>
        </div>

        <div className="by-card by-not">
          <div className="by-label by-red">{t.not_title}</div>
          <p className="by-card-intro">{t.not_intro}</p>
          <ul className="by-list">{t.not_items.map((item,i)=>(
            <li key={i} className="by-item"><span style={{color:"#fca5a5"}}>—</span><span>{item}</span></li>
          ))}</ul>
          <p className="by-card-note">{t.not_close}</p>
        </div>

        <div className="by-card">
          <div className="by-label">{t.resp_title}</div>
          <ul className="by-list" style={{marginBottom:"12px"}}>{t.resp_items.map((item,i)=>(
            <li key={i} className="by-item"><span style={{color:"#6b7280"}}>·</span><span>{item}</span></li>
          ))}</ul>
          <p className="by-card-note">{t.resp_close}</p>
        </div>

        <div className="by-card by-stop">
          <div className="by-label by-yellow">{t.stop_title}</div>
          <ul className="by-list" style={{marginBottom:"12px"}}>{t.stop_items.map((item,i)=>(
            <li key={i} className="by-item"><span style={{color:"#fbbf24"}}>—</span><span>{item}</span></li>
          ))}</ul>
          <p className="by-card-note">{t.stop_close}</p>
        </div>

        <div className="by-card">
          <div className="by-label">{t.relation_title}</div>
          <div className="by-relation">{t.relation_items.map((r,i)=>(
            <div key={i} className="by-rel-row">
              <span className="by-rel-label">{r.label}</span>
              <span className="by-rel-arrow">→</span>
              <span className="by-rel-desc">{r.desc}</span>
            </div>
          ))}</div>
          <p className="by-card-note" style={{marginTop:"12px"}}>{t.relation_note}</p>
        </div>

        <div className="by-final-block">
          <div className="by-label by-gold">{t.final_title}</div>
          <p className="by-final-body">{t.final_body}</p>
          <div className="by-conds">
            <div className="by-label" style={{marginTop:"16px"}}>{t.final_cond_title}</div>
            <ul className="by-list" style={{marginBottom:"12px"}}>{t.final_conds.map((c,i)=>(
              <li key={i} className="by-item"><span style={{color:"#c8a96e"}}>·</span><span>{c}</span></li>
            ))}</ul>
            <p className="by-final-close">{t.final_close}</p>
          </div>
        </div>

        <div className="by-nav">
          <Link href={t.prev_href} className="by-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="by-nav-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const BCSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.by-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.by-inner{max-width:720px;margin:0 auto}
.by-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.by-back:hover{color:#f0f0f8}
.by-badge{display:block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.by-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.by-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.by-intro-block{background:#0e0e18;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:16px}
.by-intro1{font-size:15px;font-weight:500;color:#f0f0f8;margin-bottom:4px;line-height:1.6}
.by-intro2{font-size:14px;color:#9ca3af;margin-bottom:12px;line-height:1.6}
.by-intro3{font-size:13px;color:#6b7280;line-height:1.7;border-top:1px solid rgba(255,255,255,.05);padding-top:12px}
.by-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:22px;margin-bottom:12px}
.by-applies{background:#0a100a;border-color:rgba(52,211,153,.12)}
.by-not{background:#100a0a;border-color:rgba(252,165,165,.1)}
.by-stop{background:#100f0a;border-color:rgba(251,191,36,.1)}
.by-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.by-green{color:#34d399}.by-red{color:#fca5a5}.by-yellow{color:#fbbf24}.by-gold{color:#c8a96e}
.by-card-intro{font-size:13px;color:#9ca3af;margin-bottom:12px;line-height:1.7}
.by-list{list-style:none;display:flex;flex-direction:column;gap:9px}
.by-item{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:#d1d5db;line-height:1.65}
.by-item span:first-child{flex-shrink:0;font-size:15px;line-height:1.3}
.by-card-note{font-size:12.5px;color:#6b7280;line-height:1.75;border-top:1px solid rgba(255,255,255,.05);padding-top:12px;margin-top:12px;font-style:italic}
.by-relation{display:flex;flex-direction:column;gap:8px}
.by-rel-row{display:flex;align-items:center;gap:12px;padding:8px 10px;background:#0a0a12;border-radius:8px}
.by-rel-label{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8;min-width:80px}
.by-rel-arrow{color:#374151;font-size:13px}
.by-rel-desc{font-size:13px;color:#6b7280}
.by-final-block{background:#0a0a08;border:1px solid rgba(200,169,110,.15);border-radius:14px;padding:24px;margin-bottom:32px}
.by-final-body{font-size:14px;color:#9ca3af;line-height:1.8;margin-bottom:8px}
.by-final-close{font-size:13.5px;color:#c8a96e;line-height:1.75}
.by-nav{display:flex;justify-content:space-between;gap:12px}
.by-nav-prev,.by-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.by-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.by-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.by-nav-next{color:#f0f0f8;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05)}
.by-nav-next:hover{background:rgba(255,255,255,.1)}
@media(max-width:480px){.by-nav{flex-direction:column}}
`;

