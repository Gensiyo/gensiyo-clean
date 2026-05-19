// app/method/c3r/repairability/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const TR = {
  zh: {
    back:"← C³R", badge:"Method · C³R · Repairability", title:"Repairability", subtitle:"可逆性关卡",
    tagline:"一旦失败，是否能撤回 / 回滚 / 恢复？",
    checks_title:"检查",
    checks:["可逆性","退出路径","回滚机制","补偿可能性"],
    fail_title:"未通过",
    fail:"修复依赖运气或外部宽恕。",
    action_title:"强制动作",
    actions:["提高行动门槛","或不作决策"],
    rule_title:"规则", rule:"若可修复性低 → 行动阈值必须极高。",
    prev:"← Cost", prev_href:"/method/c3r/cost", next:"→ C³R 总览", next_href:"/method/c3r",
  },
  en: {
    back:"← C³R", badge:"Method · C³R · Repairability", title:"Repairability", subtitle:"Reversibility gate",
    tagline:"If it fails, can it be withdrawn / rolled back / recovered?",
    checks_title:"Check",
    checks:["Reversibility","Exit paths","Rollback mechanisms","Possibility of compensation"],
    fail_title:"Fails When",
    fail:"Recovery depends on luck or external forgiveness.",
    action_title:"Mandatory Actions",
    actions:["Raise the action threshold","Or do not decide"],
    rule_title:"Rule", rule:"If repairability is low → the action threshold must be extremely high.",
    prev:"← Cost", prev_href:"/method/c3r/cost", next:"→ C³R Overview", next_href:"/method/c3r",
  },
  de: {
    back:"← C³R", badge:"Method · C³R · Repairability", title:"Repairability", subtitle:"Reversibilitäts-Tor",
    tagline:"Wenn es scheitert, kann es zurückgezogen / rückgängig gemacht / wiederhergestellt werden?",
    checks_title:"Prüfen",
    checks:["Reversibilität","Ausstiegspfade","Rollback-Mechanismen","Möglichkeit der Entschädigung"],
    fail_title:"Scheitert wenn",
    fail:"Wiederherstellung hängt von Glück oder externer Vergebung ab.",
    action_title:"Obligatorische Maßnahmen",
    actions:["Aktionsschwelle erhöhen","Oder nicht entscheiden"],
    rule_title:"Regel", rule:"Wenn Reparierbarkeit gering → muss die Aktionsschwelle extrem hoch sein.",
    prev:"← Cost", prev_href:"/method/c3r/cost", next:"→ C³R Übersicht", next_href:"/method/c3r",
  },
};

export default async function RepairabilityPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = TR[lang];
  const color = "#34d399";
  return (
    <>
      <style>{RCSS}</style>
      <div className="rp-root"><div className="rp-inner">
        <Link href="/method/c3r" className="rp-back">{t.back}</Link>
        <span className="rp-badge">{t.badge}</span>
        <h1 className="rp-title" style={{color}}>{t.title}</h1>
        <p className="rp-subtitle">{t.subtitle}</p>
        <div className="rp-tagline-block" style={{borderColor:`${color}44`}}>
          <p className="rp-tl">{t.tagline}</p>
        </div>
        <div className="rp-card">
          <div className="rp-label">{t.checks_title}</div>
          <ul className="rp-list">{t.checks.map((c,i)=>(
            <li key={i} className="rp-item"><span style={{color:"#6b7280"}}>·</span><span>{c}</span></li>
          ))}</ul>
        </div>
        <div className="rp-fail-block">
          <div className="rp-label" style={{color:"#fca5a5"}}>{t.fail_title}</div>
          <p className="rp-fail">{t.fail}</p>
          <div className="rp-label" style={{marginTop:"14px",color}}>{t.action_title}</div>
          <ul className="rp-list">{t.actions.map((a,i)=>(
            <li key={i} className="rp-item"><span style={{color}}>→</span><span>{a}</span></li>
          ))}</ul>
        </div>
        <div className="rp-rule-block" style={{borderColor:`${color}33`}}>
          <div className="rp-label" style={{color}}>{t.rule_title}</div>
          <p className="rp-rule">{t.rule}</p>
        </div>
        <div className="rp-nav">
          <Link href={t.prev_href} className="rp-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="rp-nav-next" style={{color,borderColor:`${color}44`,background:`${color}11`}}>{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const RCSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.rp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.rp-inner{max-width:680px;margin:0 auto}
.rp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.rp-back:hover{color:#f0f0f8}
.rp-badge{display:block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.rp-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,52px);font-weight:800;letter-spacing:-.04em;margin-bottom:8px}
.rp-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.rp-tagline-block{border-left:2px solid;padding-left:18px;margin-bottom:28px}
.rp-tl{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.65}
.rp-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:22px;margin-bottom:12px}
.rp-fail-block{background:#0a1410;border:1px solid rgba(52,211,153,.12);border-radius:14px;padding:22px;margin-bottom:12px}
.rp-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.rp-fail{font-size:15px;font-weight:500;color:#fca5a5;line-height:1.6;margin-bottom:4px}
.rp-list{list-style:none;display:flex;flex-direction:column;gap:9px}
.rp-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#d1d5db;line-height:1.65}
.rp-item span:first-child{flex-shrink:0;font-size:15px;line-height:1.3}
.rp-rule-block{background:#0a0f0a;border:1px solid;border-radius:14px;padding:22px;margin-bottom:36px}
.rp-rule{font-size:15px;font-weight:500;color:#f0f0f8;line-height:1.7}
.rp-nav{display:flex;justify-content:space-between;gap:12px}
.rp-nav-prev,.rp-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.rp-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.rp-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.rp-nav-next{border:1px solid}
.rp-nav-next:hover{opacity:.8}
@media(max-width:480px){.rp-nav{flex-direction:column}}
`;


