import { cookies } from "next/headers";
import Link from "next/link";
async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}
const T = {
  zh: {
    back:"← 幸存者偏差", badge:"幸存者偏差 · 第二层", layer:"Layer 2",
    title:"能力归因", sub:"系统决定谁会被看见。",
    body:[
      { h:"什么是第二层？", p:"可见性不是中立的。它会被资源、机会、风险承受力与压力下的韧性筛选。把幸存解释为「能力」，忽略了这些结构条件。" },
      { h:"归因错误的危害", p:"当你把别人的成功归因为「努力」「天赋」「正确决策」，你就在为自己制造一个虚假的参照系——似乎只要足够努力，结果就可以复制。但结构性门槛并不这样运作。" },
      { h:"第二层的核心问题", p:"在把结果归因为「能力」之前，问：他们具备了什么幸存条件？谁从一开始就不在同一赛道？隐性成本由谁承担？" },
      { h:"风险与防护", p:"风险：高估个人能力，低估系统筛选，做出基于错误参照系的不可逆决策。\n防护：把「能力」与「幸存」拆开——先问结构，再问个人。" },
    ],
    prev:"← 第一层：可见性", prev_href:"/learn/biases/survivorship/layer-1",
    next:"第三层：归属幻觉 →", next_href:"/learn/biases/survivorship/layer-3",
  },
  en: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Layer 2", layer:"Layer 2",
    title:"Attribution", sub:"The system decides who gets seen.",
    body:[
      { h:"What is Layer 2?", p:"Visibility is not neutral. It is filtered by resources, opportunity, risk tolerance, and resilience under pressure. Interpreting survival as 'ability' ignores these structural conditions." },
      { h:"The harm of attribution error", p:"When you attribute others' success to 'effort', 'talent', or 'right decisions', you create a false reference frame — as if enough effort could replicate the outcome. But structural thresholds don't work that way." },
      { h:"The core Layer 2 question", p:"Before attributing outcomes to 'ability', ask: what survival conditions did they have? Who was never on the same track to begin with? Who bears the hidden costs?" },
      { h:"Risk and guard", p:"Risk: Overestimate individual ability, underestimate structural selection, make irreversible decisions based on a false reference frame.\nGuard: Separate 'ability' from 'survival' — ask about structure first, individual second." },
    ],
    prev:"← Layer 1: Visibility", prev_href:"/learn/biases/survivorship/layer-1",
    next:"Layer 3: Belonging Illusion →", next_href:"/learn/biases/survivorship/layer-3",
  },
  de: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Schicht 2", layer:"Schicht 2",
    title:"Attribution", sub:"Das System entscheidet, wer gesehen wird.",
    body:[
      { h:"Was ist Schicht 2?", p:"Sichtbarkeit ist nicht neutral. Sie wird durch Ressourcen, Chancen und Widerstandsfähigkeit unter Druck gefiltert." },
      { h:"Der Schaden von Attributionsfehlern", p:"Wenn Sie den Erfolg anderer auf 'Anstrengung' oder 'Talent' zurückführen, erstellen Sie einen falschen Bezugsrahmen." },
      { h:"Die Kernfrage der Schicht 2", p:"Bevor Sie Ergebnisse auf 'Fähigkeit' zurückführen, fragen Sie: Welche Überlebensbedingungen hatten sie?" },
      { h:"Risiko und Schutz", p:"Risiko: Individuelle Fähigkeit überschätzen, strukturelle Selektion unterschätzen.\nSchutz: 'Fähigkeit' von 'Überleben' trennen." },
    ],
    prev:"← Schicht 1: Sichtbarkeit", prev_href:"/learn/biases/survivorship/layer-1",
    next:"Schicht 3: Zugehörigkeitsillusion →", next_href:"/learn/biases/survivorship/layer-3",
  },
};
export default async function Layer2Page() {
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

