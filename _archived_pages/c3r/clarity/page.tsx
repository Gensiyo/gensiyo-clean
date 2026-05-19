// app/method/c3r/clarity/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back:"← C³R", badge:"Method · C³R · Clarity", title:"Clarity", subtitle:"直面最坏的合理失败路径",
    tagline:"你是否看见了最坏的合理失败路径？",
    not_title:"不是", not_items:["最佳情况","主观意图","叙事合理化"],
    but_title:"而是", but_items:["最坏的合理失败","二阶伤害（次生后果）","谁会被影响、谁无法退出","结构约束是什么，而不是意图是什么"],
    rule_title:"规则", rule:"最坏路径不清晰 → 不要推进。",
    prev:"← Calm", prev_href:"/method/c3r/calm", next:"→ Cost", next_href:"/method/c3r/cost",
  },
  en: {
    back:"← C³R", badge:"Method · C³R · Clarity", title:"Clarity", subtitle:"Face the worst credible failure path",
    tagline:"Can you see the worst credible failure path?",
    not_title:"Not", not_items:["Best-case scenario","Subjective intent","Narrative justification"],
    but_title:"But rather", but_items:["The worst credible failure","Second-order harm (secondary consequences)","Who will be affected, who cannot exit","What the structural constraints are, not what the intentions are"],
    rule_title:"Rule", rule:"If the worst path is unclear → do not proceed.",
    prev:"← Calm", prev_href:"/method/c3r/calm", next:"→ Cost", next_href:"/method/c3r/cost",
  },
  de: {
    back:"← C³R", badge:"Method · C³R · Clarity", title:"Clarity", subtitle:"Dem schlimmsten glaubwürdigen Scheiternspfad ins Gesicht sehen",
    tagline:"Kannst du den schlimmsten glaubwürdigen Scheiternspfad sehen?",
    not_title:"Nicht", not_items:["Bestfall-Szenario","Subjektive Absicht","Narrative Rechtfertigung"],
    but_title:"Sondern", but_items:["Das schlimmste glaubwürdige Scheitern","Zweitrangiger Schaden","Wer betroffen sein wird, wer nicht aussteigen kann","Was die strukturellen Einschränkungen sind, nicht was die Absichten sind"],
    rule_title:"Regel", rule:"Wenn der schlimmste Pfad unklar ist → nicht fortfahren.",
    prev:"← Calm", prev_href:"/method/c3r/calm", next:"→ Cost", next_href:"/method/c3r/cost",
  },
};

export default async function ClarityPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  const color = "#a78bfa";
  return (
    <>
      <style>{SHARED_CSS}</style>
      <div className="sp-root"><div className="sp-inner">
        <Link href="/method/c3r" className="sp-back">{t.back}</Link>
        <span className="sp-badge">{t.badge}</span>
        <h1 className="sp-title" style={{color}}>{t.title}</h1>
        <p className="sp-subtitle">{t.subtitle}</p>
        <div className="sp-tagline-block" style={{borderColor:`${color}44`}}>
          <p className="sp-tl">{t.tagline}</p>
        </div>
        <div className="sp-two-col">
          <div className="sp-card sp-not-card">
            <div className="sp-label" style={{color:"#fca5a5"}}>{t.not_title}</div>
            <ul className="sp-list">{t.not_items.map((n,i)=>(
              <li key={i} className="sp-item"><span style={{color:"#fca5a5"}}>×</span><span>{n}</span></li>
            ))}</ul>
          </div>
          <div className="sp-card sp-but-card">
            <div className="sp-label" style={{color}}>{t.but_title}</div>
            <ul className="sp-list">{t.but_items.map((b,i)=>(
              <li key={i} className="sp-item"><span style={{color}}>·</span><span>{b}</span></li>
            ))}</ul>
          </div>
        </div>
        <div className="sp-rule-block" style={{borderColor:`${color}33`}}>
          <div className="sp-label" style={{color}}>{t.rule_title}</div>
          <p className="sp-rule">{t.rule}</p>
        </div>
        <div className="sp-nav">
          <Link href={t.prev_href} className="sp-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="sp-nav-next" style={{color,borderColor:`${color}44`,background:`${color}11`}}>{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const SHARED_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sp-inner{max-width:680px;margin:0 auto}
.sp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.sp-back:hover{color:#f0f0f8}
.sp-badge{display:block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.sp-title{font-family:'Syne',sans-serif;font-size:clamp(36px,6vw,60px);font-weight:800;letter-spacing:-.04em;margin-bottom:8px}
.sp-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.sp-tagline-block{border-left:2px solid;padding-left:18px;margin-bottom:28px}
.sp-tl{font-size:16px;font-weight:500;color:#f0f0f8;line-height:1.65}
.sp-two-col{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
@media(max-width:480px){.sp-two-col{grid-template-columns:1fr}}
.sp-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:20px}
.sp-not-card{background:#140a0a}
.sp-but-card{background:#0f0f18}
.sp-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px}
.sp-list{list-style:none;display:flex;flex-direction:column;gap:9px}
.sp-item{display:flex;align-items:flex-start;gap:9px;font-size:13.5px;color:#d1d5db;line-height:1.65}
.sp-item span:first-child{flex-shrink:0;font-size:15px;line-height:1.3}
.sp-rule-block{background:#0a0a10;border:1px solid;border-radius:14px;padding:22px;margin-bottom:36px}
.sp-rule{font-size:16px;font-weight:600;color:#f0f0f8;line-height:1.6}
.sp-nav{display:flex;justify-content:space-between;gap:12px}
.sp-nav-prev,.sp-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.sp-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.sp-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.sp-nav-next{border:1px solid}
.sp-nav-next:hover{opacity:.8}
@media(max-width:480px){.sp-nav{flex-direction:column}}
`;


