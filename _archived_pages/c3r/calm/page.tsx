// app/method/c3r/calm/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← C³R",
    badge: "Method · C³R · Calm",
    title: "Calm",
    subtitle: "在做决定之前，先移除压力",
    tagline: "这个决定是否是在压力之下做出的？",
    tagline2: "Calm 不是情绪状态，而是一种决策前提条件。",
    sources_title: "常见的压力来源",
    sources: [
      "人为制造的紧迫感",
      "对声誉、地位的恐惧",
      "道德愤怒或激愤叙事",
      "现在不做就来不及了",
      "把时间当作推进工具",
    ],
    why_title: "为什么 Calm 是强制的",
    why_intro: "决策加速会带来：",
    why_items: [
      "虚假的确定感",
      "群体从众",
      "场景被极度简化",
      "退出路径被忽略",
    ],
    why_close: "速度会提高信心，但会系统性地降低判断准确度。",
    check_title: "检查问题",
    checks: [
      "这种紧迫性是真实的，还是被制造的？",
      "延迟是否真的会毁掉这个决策？",
      "谁从现在就做决定中获益？",
    ],
    rule_title: "规则",
    rule: "如果 Calm 缺失 → 必须延迟。",
    rule_note: "任何不允许冷却的决策，几乎一定在结构上是不安全的。",
    next: "→ Clarity",
    next_href: "/method/c3r/clarity",
    prev: "← C³R",
    prev_href: "/method/c3r",
  },
  en: {
    back: "← C³R",
    badge: "Method · C³R · Calm",
    title: "Calm",
    subtitle: "Remove pressure before making decisions",
    tagline: "Is this decision being made under pressure?",
    tagline2: "Calm is not an emotional state — it is a prerequisite for decision-making.",
    sources_title: "Common Sources of Pressure",
    sources: [
      "Artificially manufactured urgency",
      "Fear of reputation or status",
      "Moral outrage or inflamed narratives",
      "'If we don't act now it will be too late'",
      "Using time as a tool to push decisions through",
    ],
    why_title: "Why Calm Is Mandatory",
    why_intro: "Decision acceleration causes:",
    why_items: [
      "False sense of certainty",
      "Group conformity",
      "Extreme simplification of the situation",
      "Exit paths being ignored",
    ],
    why_close: "Speed increases confidence but systematically reduces accuracy of judgment.",
    check_title: "Check Questions",
    checks: [
      "Is this urgency real, or manufactured?",
      "Will delay actually destroy this decision?",
      "Who benefits from 'deciding right now'?",
    ],
    rule_title: "Rule",
    rule: "If Calm is absent → must delay.",
    rule_note: "Any decision that does not allow for cooling down is almost certainly structurally unsafe.",
    next: "→ Clarity",
    next_href: "/method/c3r/clarity",
    prev: "← C³R",
    prev_href: "/method/c3r",
  },
  de: {
    back: "← C³R",
    badge: "Method · C³R · Calm",
    title: "Calm",
    subtitle: "Druck entfernen, bevor Entscheidungen getroffen werden",
    tagline: "Wird diese Entscheidung unter Druck getroffen?",
    tagline2: "Calm ist kein emotionaler Zustand — es ist eine Voraussetzung für Entscheidungsfindung.",
    sources_title: "Häufige Druckquellen",
    sources: [
      "Künstlich erzeugte Dringlichkeit",
      "Angst vor Ruf oder Status",
      "Moralische Empörung oder aufgeheizte Narrative",
      "'Wenn wir jetzt nicht handeln, ist es zu spät'",
      "Zeit als Werkzeug zum Vorantreiben von Entscheidungen nutzen",
    ],
    why_title: "Warum Calm obligatorisch ist",
    why_intro: "Entschleunigung von Entscheidungen verursacht:",
    why_items: [
      "Falsches Sicherheitsgefühl",
      "Gruppenkonformität",
      "Extreme Vereinfachung der Situation",
      "Ausstiegspfade werden ignoriert",
    ],
    why_close: "Geschwindigkeit erhöht das Vertrauen, senkt aber systematisch die Genauigkeit des Urteils.",
    check_title: "Prüffragen",
    checks: [
      "Ist diese Dringlichkeit real oder konstruiert?",
      "Wird eine Verzögerung diese Entscheidung wirklich zerstören?",
      "Wer profitiert davon, 'jetzt sofort zu entscheiden'?",
    ],
    rule_title: "Regel",
    rule: "Wenn Calm fehlt → muss verzögert werden.",
    rule_note: "Jede Entscheidung, die keine Abkühlung erlaubt, ist fast sicher strukturell unsicher.",
    next: "→ Clarity",
    next_href: "/method/c3r/clarity",
    prev: "← C³R",
    prev_href: "/method/c3r",
  },
};

export default async function CalmPage() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="cl-root"><div className="cl-inner">
        <Link href="/method/c3r" className="cl-back">{t.back}</Link>
        <span className="cl-badge">{t.badge}</span>
        <h1 className="cl-title" style={{color:"#60a5fa"}}>{t.title}</h1>
        <p className="cl-subtitle">{t.subtitle}</p>
        <div className="cl-tagline-block" style={{borderColor:"rgba(96,165,250,.3)"}}>
          <p className="cl-tl1">{t.tagline}</p>
          <p className="cl-tl2">{t.tagline2}</p>
        </div>
        <div className="cl-card cl-sources">
          <div className="cl-label">{t.sources_title}</div>
          <ul className="cl-list">{t.sources.map((s,i)=>(
            <li key={i} className="cl-item"><span className="cl-dot" style={{color:"#60a5fa"}}>—</span><span>{s}</span></li>
          ))}</ul>
        </div>
        <div className="cl-card cl-why">
          <div className="cl-label">{t.why_title}</div>
          <p className="cl-intro">{t.why_intro}</p>
          <ul className="cl-list">{t.why_items.map((w,i)=>(
            <li key={i} className="cl-item"><span className="cl-dot" style={{color:"#374151"}}>·</span><span>{w}</span></li>
          ))}</ul>
          <p className="cl-close">{t.why_close}</p>
        </div>
        <div className="cl-card cl-checks">
          <div className="cl-label">{t.check_title}</div>
          <ul className="cl-list">{t.checks.map((c,i)=>(
            <li key={i} className="cl-item"><span className="cl-num" style={{color:"#60a5fa"}}>0{i+1}</span><span>{c}</span></li>
          ))}</ul>
        </div>
        <div className="cl-rule-block" style={{borderColor:"rgba(96,165,250,.25)"}}>
          <div className="cl-label" style={{color:"#60a5fa"}}>{t.rule_title}</div>
          <p className="cl-rule">{t.rule}</p>
          <p className="cl-rule-note">{t.rule_note}</p>
        </div>
        <div className="cl-nav">
          <Link href={t.prev_href} className="cl-nav-prev">{t.prev}</Link>
          <Link href={t.next_href} className="cl-nav-next" style={{color:"#60a5fa",borderColor:"rgba(96,165,250,.3)",background:"rgba(96,165,250,.07)"}}>{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.cl-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.cl-inner{max-width:680px;margin:0 auto}
.cl-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.cl-back:hover{color:#f0f0f8}
.cl-badge{display:block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.cl-title{font-family:'Syne',sans-serif;font-size:clamp(36px,6vw,60px);font-weight:800;letter-spacing:-.04em;margin-bottom:8px}
.cl-subtitle{font-size:14px;color:#6b7280;margin-bottom:28px}
.cl-tagline-block{border-left:2px solid;padding-left:18px;margin-bottom:32px}
.cl-tl1{font-size:16px;font-weight:500;color:#f0f0f8;margin-bottom:6px;line-height:1.6}
.cl-tl2{font-size:14px;color:#9ca3af;line-height:1.7}
.cl-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:24px;margin-bottom:12px}
.cl-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.cl-intro{font-size:13.5px;color:#9ca3af;margin-bottom:12px;line-height:1.7}
.cl-list{list-style:none;display:flex;flex-direction:column;gap:10px}
.cl-item{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:#d1d5db;line-height:1.65}
.cl-dot{flex-shrink:0;font-size:16px;line-height:1.3}
.cl-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;flex-shrink:0;min-width:22px;margin-top:2px}
.cl-close{font-size:12.5px;color:#6b7280;line-height:1.7;border-top:1px solid rgba(255,255,255,.05);padding-top:12px;margin-top:12px;font-style:italic}
.cl-rule-block{background:#0a0a12;border:1px solid;border-radius:14px;padding:22px;margin-bottom:36px}
.cl-rule{font-size:16px;font-weight:600;color:#f0f0f8;margin-bottom:10px;line-height:1.6}
.cl-rule-note{font-size:13px;color:#6b7280;line-height:1.75;font-style:italic}
.cl-nav{display:flex;justify-content:space-between;gap:12px}
.cl-nav-prev,.cl-nav-next{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;transition:all .18s}
.cl-nav-prev{color:#6b7280;border:1px solid rgba(255,255,255,.08)}
.cl-nav-prev:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
.cl-nav-next{border:1px solid}
.cl-nav-next:hover{opacity:.8}
@media(max-width:480px){.cl-nav{flex-direction:column}}
`;


