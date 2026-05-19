// app/method/c3r/cost/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← C³R", badge:"Method · C³R · Cost", title:"Cost", subtitle:"后果对齐关卡",
    tagline:"失败时，谁承担代价？",
    checks_title:"检查",
    checks:["决策者 vs 承担者","风险是否对称","责任是否真实而非象征"],
    fail_title:"未通过",
    fail:"代价被转嫁。",
    action_title:"强制动作",
    actions:["限制决策权","启动否决机制"],
    rule_title:"规则", rule:"若代价被外包 → 必须约束权力。无后果的权力会制造鲁莽。",
    prev:"← Clarity", prev_href:"/method/c3r/clarity", next:"→ Repairability", next_href:"/method/c3r/repairability",
  },
  en: {
    back:"← C³R", badge:"Method · C³R · Cost", title:"Cost", subtitle:"Consequence alignment gate",
    tagline:"If you are wrong, who bears the cost?",
    checks_title:"Check",
    checks:["Decision-maker vs cost-bearer","Is risk symmetric?","Is accountability real, not symbolic?"],
    fail_title:"Fails When",
    fail:"Cost is transferred to others.",
    action_title:"Mandatory Actions",
    actions:["Restrict decision-making power","Activate veto mechanisms"],
    rule_title:"Rule", rule:"If cost is outsourced → power must be constrained. Power without consequence produces recklessness.",
    prev:"← Clarity", prev_href:"/method/c3r/clarity", next:"→ Repairability", next_href:"/method/c3r/repairability",
  },
  de: {
    back:"← C³R", badge:"Method · C³R · Cost", title:"Cost", subtitle:"Konsequenz-Ausrichtungs-Tor",
    tagline:"Wenn du falsch liegst, wer trägt die Kosten?",
    checks_title:"Prüfen",
    checks:["Entscheidungsträger vs. Kostenträger","Ist das Risiko symmetrisch?","Ist die Verantwortung real, nicht symbolisch?"],
    fail_title:"Scheitert wenn",
    fail:"Kosten werden auf andere übertragen.",
    action_title:"Obligatorische Maßnahmen",
    actions:["Entscheidungsmacht einschränken","Vetorecht aktivieren"],
    rule_title:"Regel", rule:"Wenn Kosten ausgelagert → Macht muss eingeschränkt werden. Macht ohne Konsequenz erzeugt Leichtsinn.",
    prev:"← Clarity", prev_href:"/method/c3r/clarity", next:"→ Repairability", next_href:"/method/c3r/repairability",
  },
};

export default async function CostPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  const color = "#fbbf24";
  return (
    <>
      <style>{CSS}</style>
      <div className="co-root"><div className="co-inner">
        <Link href="/method/c3r" className="co-back">{t.back}</Link>
        <span className="co-badge">{t.badge}</span>
        <h1 className="co-title" style={{color}}>{t.title}</h1>
        <p className="co-subtitle">{t.subtitle}</p>
        <div className="co-tagline-block" style={{borderColor:`${color}44`}}>
          <p className="co-tl">{t.tagline}</p>
        </div>
        <div className="co-card">
          <div className="co-label">{t.checks_title}</div>
          <ul className="co-list">{t.checks.map((c,i)=>(
            <li key={i} className="co-item"><span style={{color:"#6b7280"}}>·</span><span>{c}</span></li>
          ))}</ul>
        </div>
        <div className="co-fail-block">
          <div className="co-label" style={{color:"#fca5a5"}}>{t.fail_title}</div>
          <p className="co-fail">{t.fail}</p>
          <div className="co-label" style={{marginTop:"14px",color}}>{t.action_title}</div>
          <ul className="co-list">{t.actions.map((a,i)=>(
            <li key={i} className="co-item"><span style={{color}}>→</span><span>{a}</span></li>
          ))}</ul>
        </div>
        <div className="co-rule-block" style={{borderColor:`${color}33`}}>
          <div className="co-label" style={{color}}>{t.rule_title}</div>
          <p className="co-rule">{t.rule}</p>
        </div>
        <div className="co-nav">
          <Link href={t.prev_href} className="co-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="co-nav-next" style={{color,borderColor:`${color}44`,background:`${color}11`}}>{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.co-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.co-inner{max-width:680px;margin:0 auto}
.co-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.co-back:hover{color:#f0f0f8}
.co-badge{display:block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.co-title{font-family:'Syne',sans-serif;font-size:clamp(36px,6vw,60px);font-weight:800;letter-spacing:-.04em;margin-bottom:8px}
.co-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.co-tagline-block{border-left:2px solid;padding-left:18px;margin-bottom:28px}
.co-tl{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.65}
.co-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:22px;margin-bottom:12px}
.co-fail-block{background:#14100a;border:1px solid rgba(251,191,36,.12);border-radius:14px;padding:22px;margin-bottom:12px}
.co-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.co-fail{font-size:15px;font-weight:500;color:#fca5a5;line-height:1.6;margin-bottom:4px}
.co-list{list-style:none;display:flex;flex-direction:column;gap:9px}
.co-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#d1d5db;line-height:1.65}
.co-item span:first-child{flex-shrink:0;font-size:15px;line-height:1.3}
.co-rule-block{background:#0a0a08;border:1px solid;border-radius:14px;padding:22px;margin-bottom:36px}
.co-rule{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.7}
.co-nav{display:flex;justify-content:space-between;gap:12px}
.co-nav-prev,.co-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.co-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.co-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.co-nav-next{border:1px solid}
.co-nav-next:hover{opacity:.8}
@media(max-width:480px){.co-nav{flex-direction:column}}
`;


