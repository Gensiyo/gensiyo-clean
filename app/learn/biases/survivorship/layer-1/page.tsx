import { cookies } from "next/headers";
import Link from "next/link";
async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}
const T = {
  zh: {
    back:"← 幸存者偏差", badge:"幸存者偏差 · 第一层", layer:"Layer 1",
    title:"可见性", sub:"赢家遮住了墓地。",
    body:[
      { h:"什么是第一层？", p:"当我们只研究可见的赢家，就会把「幸存」误认为「实力」。墓地里的失败者不发声，样本因此失真。" },
      { h:"它如何扭曲决策", p:"你读到的成功故事经过了严酷的筛选——只有结局好的故事才会被讲出来。你正在学习的，是一个被系统性删除了失败案例的世界。" },
      { h:"第一层的核心问题", p:"在你相信任何成功叙事之前，问：谁不在这里？谁的故事没被讲出来？失败者去了哪里？" },
      { h:"风险与防护", p:"风险：系统性失败率被低估，决策基于扭曲样本。\n防护：强制问「谁缺席」——不是作为礼节，而是作为认知安全规程。" },
    ],
    prev:"← 幸存者偏差概览", prev_href:"/learn/biases/survivorship",
    next:"第二层：能力归因 →", next_href:"/learn/biases/survivorship/layer-2",
  },
  en: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Layer 1", layer:"Layer 1",
    title:"Visibility", sub:"Winners hide the graveyard.",
    body:[
      { h:"What is Layer 1?", p:"When we only study visible winners, we mistake 'survival' for 'strength.' The failures in the graveyard don't speak, so the sample becomes distorted." },
      { h:"How it distorts decisions", p:"The success stories you read have been through brutal selection — only stories with good endings get told. You are learning from a world that has systematically deleted its failure cases." },
      { h:"The core Layer 1 question", p:"Before you believe any success narrative, ask: who is not here? Whose story wasn't told? Where did the failures go?" },
      { h:"Risk and guard", p:"Risk: Systemic failure rates are underestimated; decisions are based on a distorted sample.\nGuard: Force the question 'who is absent' — not as courtesy, but as cognitive safety protocol." },
    ],
    prev:"← Survivorship Bias Overview", prev_href:"/learn/biases/survivorship",
    next:"Layer 2: Attribution →", next_href:"/learn/biases/survivorship/layer-2",
  },
  de: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Schicht 1", layer:"Schicht 1",
    title:"Sichtbarkeit", sub:"Gewinner verbergen den Friedhof.",
    body:[
      { h:"Was ist Schicht 1?", p:"Wenn wir nur sichtbare Gewinner untersuchen, verwechseln wir 'Überleben' mit 'Stärke'." },
      { h:"Wie es Entscheidungen verzerrt", p:"Die Erfolgsgeschichten, die Sie lesen, haben eine brutale Auswahl durchlaufen — nur Geschichten mit gutem Ausgang werden erzählt." },
      { h:"Die Kernfrage der Schicht 1", p:"Bevor Sie einer Erfolgserzählung glauben, fragen Sie: Wer ist nicht hier? Wessen Geschichte wurde nicht erzählt?" },
      { h:"Risiko und Schutz", p:"Risiko: Systemische Fehlerrate wird unterschätzt.\nSchutz: Zwingen Sie die Frage 'Wer fehlt' — nicht als Höflichkeit, sondern als kognitive Sicherheitsregel." },
    ],
    prev:"← Survivorship Bias Übersicht", prev_href:"/learn/biases/survivorship",
    next:"Schicht 2: Attribution →", next_href:"/learn/biases/survivorship/layer-2",
  },
};
export default async function Layer1Page() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="ly-root"><div className="ly-inner">
        <Link href={t.prev_href} className="ly-back">{t.back}</Link>
        <div className="ly-layer-tag">{t.layer}</div>
        <span className="ly-badge">{t.badge}</span>
        <h1 className="ly-title">{t.title}</h1>
        <p className="ly-sub">{t.sub}</p>
        <div className="ly-divider"/>
        {t.body.map((s,i) => (
          <div key={i} className="ly-section">
            <h2 className="ly-h2">{s.h}</h2>
            {s.p.split("\n").map((l,j) => <p key={j} className="ly-p">{l}</p>)}
          </div>
        ))}
        <div className="ly-nav">
          <Link href={t.prev_href} className="ly-prev">{t.prev}</Link>
          <Link href={t.next_href} className="ly-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.ly-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ly-inner{max-width:700px;margin:0 auto}
.ly-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}.ly-back:hover{color:#fca5a5}
.ly-layer-tag{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#374151;margin-bottom:10px}
.ly-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.ly-title{font-family:'Syne',sans-serif;font-size:clamp(30px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:10px}
.ly-sub{font-size:16px;color:#f87171;font-weight:500;margin-bottom:32px}
.ly-divider{height:1px;background:rgba(255,255,255,.07);margin-bottom:36px}
.ly-section{margin-bottom:32px}
.ly-h2{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#f0f0f8;margin-bottom:10px}
.ly-p{font-size:14px;color:#9ca3af;line-height:1.8;margin-bottom:6px}
.ly-nav{display:flex;gap:12px;margin-top:40px;flex-wrap:wrap}
.ly-prev{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;padding:9px 18px;border:1px solid rgba(255,255,255,.1);border-radius:9px;transition:all .18s}.ly-prev:hover{color:#d1d5db;border-color:rgba(255,255,255,.2)}
.ly-next{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f87171;text-decoration:none;padding:9px 18px;border:1px solid rgba(248,113,113,.3);border-radius:9px;background:rgba(248,113,113,.06);transition:all .18s}.ly-next:hover{background:rgba(248,113,113,.12);border-color:rgba(248,113,113,.5)}
`;

