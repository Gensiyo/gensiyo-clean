import { cookies } from "next/headers";
import Link from "next/link";
async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}
const T = {
  zh: {
    back:"← 幸存者偏差", badge:"幸存者偏差 · 第三层", layer:"Layer 3",
    title:"归属幻觉", sub:"错位迁移与不可见损失。",
    body:[
      { h:"什么是第三层？", p:"幸存不等于接纳。临时的纳入不等于长期的保护。第三层研究的是：人如何把「条件性位置」误读为「永久安全」，并因此做出不可逆的让步。" },
      { h:"归属税与自我背叛", p:"为了维持归属感，人会系统性地压制自己的判断、稀释自己的立场、用尊严交换「被接受」。这些成本是沉默的——它们不计入任何损益表，但会在某一天作为不可逆伤害一次性出现。" },
      { h:"第三层的核心问题", p:"在用自我背叛换「接纳」之前，问：这个归属是条件性的吗？哪些条件？如果条件改变，我还在吗？与「条件」谈判，而非与「归属感」谈判。" },
      { h:"系统如何浪费认知资本", p:"系统会浪费认知资本：人把最好的心智用在生存、证明、摩擦上。哪些未来在开始之前就被关闭了？这是第三层最沉重的问题。" },
    ],
    prev:"← 第二层：能力归因", prev_href:"/learn/biases/survivorship/layer-2",
    next:"继续：沉默成本偏差 →", next_href:"/learn/biases/silent-cost",
  },
  en: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Layer 3", layer:"Layer 3",
    title:"Belonging Illusion", sub:"Misplaced transfer and invisible loss.",
    body:[
      { h:"What is Layer 3?", p:"Survival does not equal acceptance. Temporary inclusion does not equal long-term protection. Layer 3 studies how people misread 'conditional position' as 'permanent safety' and make irreversible concessions as a result." },
      { h:"Belonging tax and self-betrayal", p:"To maintain belonging, people systematically suppress their own judgment, dilute their positions, trade dignity for 'being accepted.' These costs are silent — they don't appear in any ledger, but will appear one day as irreversible harm." },
      { h:"The core Layer 3 question", p:"Before trading self-betrayal for 'acceptance', ask: is this belonging conditional? On what conditions? If the conditions change, am I still here? Negotiate with 'conditions', not with 'the feeling of belonging'." },
      { h:"How systems waste cognitive capital", p:"Systems waste cognitive capital: people use their best minds on survival, proof, and friction. What futures were closed before they began? This is Layer 3's heaviest question." },
    ],
    prev:"← Layer 2: Attribution", prev_href:"/learn/biases/survivorship/layer-2",
    next:"Continue: Silent Cost Bias →", next_href:"/learn/biases/silent-cost",
  },
  de: {
    back:"← Survivorship Bias", badge:"Survivorship Bias · Schicht 3", layer:"Schicht 3",
    title:"Zugehörigkeitsillusion", sub:"Fehlgeleiteter Transfer und unsichtbare Verluste.",
    body:[
      { h:"Was ist Schicht 3?", p:"Überleben bedeutet nicht Akzeptanz. Vorübergehende Einbeziehung bedeutet nicht langfristigen Schutz." },
      { h:"Zugehörigkeitssteuer und Selbstverrat", p:"Um Zugehörigkeit zu erhalten, unterdrücken Menschen systematisch ihr eigenes Urteil und tauschen Würde gegen 'Akzeptiert werden'." },
      { h:"Die Kernfrage der Schicht 3", p:"Bevor Sie Selbstverrat gegen 'Akzeptanz' tauschen, fragen Sie: Ist diese Zugehörigkeit bedingt? Zu welchen Bedingungen?" },
      { h:"Wie Systeme kognitives Kapital verschwenden", p:"Systeme verschwenden kognitives Kapital: Menschen verwenden ihre besten Gedanken auf Überleben, Beweis und Reibung." },
    ],
    prev:"← Schicht 2: Attribution", prev_href:"/learn/biases/survivorship/layer-2",
    next:"Weiter: Silent Cost Bias →", next_href:"/learn/biases/silent-cost",
  },
};
export default async function Layer3Page() {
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

