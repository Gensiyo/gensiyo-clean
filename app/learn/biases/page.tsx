import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function BiasesPage() {
  const lang = await getLang() as "zh"|"en"|"de";

  const T = {
    zh: {
      back: "← Learn", badge: "学习中心 · 偏差",
      title: "偏差", line1: "偏差不是愚蠢。", line2: "它是压力下可预测的认知扭曲。",
      purpose: "Learn 研究偏差只有一个目的：\n避免「正常人类思维」在异常情境下制造不可逆伤害。",
      modules_title: "模块",
      modules: [
        { href:"/learn/biases/survivorship", num:"01", label:"幸存者偏差", desc:"三层模型：可见性、能力归因、归属幻觉", tag:"核心模块" },
        { href:"/learn/biases/silent-cost",  num:"02", label:"沉默成本偏差", desc:"叙事里看不见的成本，往往才决定命运", tag:"核心模块" },
      ],
      next: "继续：认知卫生 →", next_href: "/learn/cognitive-hygiene",
    },
    en: {
      back: "← Learn", badge: "Learning Center · Biases",
      title: "Biases", line1: "Bias is not stupidity.", line2: "It is predictable cognitive distortion under pressure.",
      purpose: "Learn studies biases for one purpose:\nTo prevent 'normal human thinking' from causing irreversible harm in abnormal situations.",
      modules_title: "Modules",
      modules: [
        { href:"/learn/biases/survivorship", num:"01", label:"Survivorship Bias", desc:"Three-layer model: visibility, attribution, belonging", tag:"Core" },
        { href:"/learn/biases/silent-cost",  num:"02", label:"Silent Cost Bias", desc:"The costs invisible in narratives often decide outcomes", tag:"Core" },
      ],
      next: "Continue: Cognitive Hygiene →", next_href: "/learn/cognitive-hygiene",
    },
    de: {
      back: "← Lernen", badge: "Lernzentrum · Verzerrungen",
      title: "Verzerrungen", line1: "Verzerrung ist keine Dummheit.", line2: "Es ist vorhersehbare kognitive Verformung unter Druck.",
      purpose: "Learn untersucht Verzerrungen aus einem Grund:\nUm zu verhindern, dass normales menschliches Denken in abnormalen Situationen irreversiblen Schaden anrichtet.",
      modules_title: "Module",
      modules: [
        { href:"/learn/biases/survivorship", num:"01", label:"Survivorship Bias", desc:"Drei-Schichten-Modell: Sichtbarkeit, Attribution, Zugehörigkeit", tag:"Kernmodul" },
        { href:"/learn/biases/silent-cost",  num:"02", label:"Silent Cost Bias", desc:"Die in Narrativen unsichtbaren Kosten entscheiden oft das Schicksal", tag:"Kernmodul" },
      ],
      next: "Weiter: Kognitive Hygiene →", next_href: "/learn/cognitive-hygiene",
    },
  };

  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="pg-root">
        <div className="pg-inner">
          <Link href="/learn" className="pg-back">{t.back}</Link>
          <span className="pg-badge">{t.badge}</span>
          <h1 className="pg-title">{t.title}</h1>
          <div className="pg-tagline">
            <p className="pg-line1">{t.line1}</p>
            <p className="pg-line2">{t.line2}</p>
          </div>
          <div className="pg-purpose">
            {t.purpose.split("\n").map((l,i) => <p key={i} className={i===0?"pg-purpose-main":"pg-purpose-sub"}>{l}</p>)}
          </div>
          <div className="pg-section-title">{t.modules_title}</div>
          <div className="pg-cards">
            {t.modules.map(m => (
              <Link key={m.href} href={m.href} className="pg-card">
                <div className="pg-card-num">{m.num}</div>
                <div className="pg-card-body">
                  <div className="pg-card-label">{m.label}</div>
                  <div className="pg-card-desc">{m.desc}</div>
                </div>
                <span className="pg-card-tag">{m.tag}</span>
                <div className="pg-card-cta">→</div>
              </Link>
            ))}
          </div>
          <Link href={t.next_href} className="pg-next">{t.next}</Link>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.pg-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.pg-inner{max-width:720px;margin:0 auto}
.pg-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}
.pg-back:hover{color:#c4b5fd}
.pg-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.pg-title{font-family:'Syne',sans-serif;font-size:clamp(32px,5vw,52px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:24px}
.pg-tagline{border-left:2px solid rgba(248,113,113,.3);padding-left:18px;margin-bottom:28px}
.pg-line1{font-size:16px;font-weight:500;color:#f0f0f8;margin-bottom:6px}
.pg-line2{font-size:15px;color:#9ca3af}
.pg-purpose{background:#0f0f1a;border:1px solid rgba(248,113,113,.15);border-radius:14px;padding:22px 24px;margin-bottom:36px}
.pg-purpose-main{font-size:14px;color:#9ca3af;line-height:1.8;margin-bottom:6px}
.pg-purpose-sub{font-size:14px;color:#ef4444;font-weight:500;line-height:1.7}
.pg-section-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.pg-cards{display:flex;flex-direction:column;gap:10px;margin-bottom:36px}
.pg-card{display:flex;align-items:center;gap:14px;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:18px 20px;text-decoration:none;color:inherit;transition:all .2s}
.pg-card:hover{border-color:rgba(248,113,113,.35);background:#13131f;transform:translateX(4px)}
.pg-card-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:22px}
.pg-card-body{flex:1}
.pg-card-label{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.pg-card-desc{font-size:12.5px;color:#6b7280}
.pg-card-tag{font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.15);padding:3px 8px;border-radius:100px;white-space:nowrap}
.pg-card-cta{font-size:14px;color:#f87171;opacity:.5;transition:opacity .18s;margin-left:8px}
.pg-card:hover .pg-card-cta{opacity:1}
.pg-next{display:inline-block;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;text-decoration:none;padding:10px 20px;border:1px solid rgba(52,211,153,.3);border-radius:10px;background:rgba(52,211,153,.06);transition:all .18s}
.pg-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;


