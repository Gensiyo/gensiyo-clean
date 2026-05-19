import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 II", title:"II \u2014 \u6d1e\u5bdf\u529b\u6307\u6570", sub:"\u770b\u5230\u7684\u662f\u4e8b\u4ef6\uff0c\u8fd8\u662f\u7ed3\u6784\u3002", body:[["II \u8861\u91cf\u4ec0\u4e48", "II \u8861\u91cf\u7684\u662f\uff1a\u4f60\u80fd\u5426\u4ece\u8868\u9762\u4e8b\u4ef6\u4e2d\u8bc6\u522b\u5e95\u5c42\u6a21\u5f0f\u548c\u7ed3\u6784\u3002\u9ad8 II \u610f\u5473\u7740\u4f60\u4e0d\u53ea\u662f\u5904\u7406\u4fe1\u606f\u2014\u2014\u4f60\u5728\u7406\u89e3\u4fe1\u606f\u3002"], ["\u9ad8 II \u7684\u7279\u5f81", "\u4ece\u566a\u97f3\u4e2d\u8bc6\u522b\u6a21\u5f0f\u3002\u533a\u5206\u53d9\u4e8b\u4e0e\u73b0\u5b9e\u3002\u4ee5\u7cfb\u7edf\u89c6\u89d2\u601d\u8003\u2014\u2014\u800c\u4e0d\u53ea\u662f\u7ebf\u6027\u56e0\u679c\u3002"], ["\u6d1e\u5bdf\u529b\u5c06\u4fe1\u606f\u8f6c\u5316\u4e3a\u7406\u89e3", "\u5728\u4fe1\u606f\u8fc7\u8f7d\u7684\u73af\u5883\u4e2d\uff0cII \u51b3\u5b9a\u4e86\u4f60\u7684\u8ba4\u77e5\u4fe1\u566a\u6bd4\u3002\u4f4e II \u610f\u5473\u7740\uff1a\u5373\u4f7f\u6709\u8db3\u591f\u4fe1\u606f\uff0c\u4f60\u4ecd\u7136\u770b\u4e0d\u6e05\u3002"]], links:[["/learn/cognitive-economy/thinking-gdp", "\u601d\u7ef4 GDP"], ["/learn/cognitive-economy/decision-quality", "\u51b3\u7b56\u8d28\u91cf"]] },
  en: { badge:"Cognitive Economy \u00b7 II", title:"II \u2014 Insight Index", sub:"Seeing events, or seeing structure.", body:[["What II measures", "II measures whether you can identify underlying patterns and structures from surface events. High II means you're not just processing information \u2014 you're understanding it."], ["Characteristics of high II", "Identifying patterns from noise. Distinguishing narrative from reality. Thinking in systems \u2014 not just linear causation."], ["Insight transforms information into understanding", "In information-overloaded environments, II determines your cognitive signal-to-noise ratio. Low II means: even with sufficient information, you still can't see clearly."]], links:[["/learn/cognitive-economy/thinking-gdp", "Thinking GDP"], ["/learn/cognitive-economy/decision-quality", "Decision Quality"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 II", title:"II \u2014 Einblicksindex", sub:"Ereignisse sehen oder Struktur sehen.", body:[["Was II misst", "II misst, ob Sie in der Lage sind, aus oberfl\u00e4chlichen Ereignissen zugrunde liegende Muster und Strukturen zu identifizieren."], ["Merkmale hoher II", "Muster aus Rauschen identifizieren. Narrativ von Realit\u00e4t unterscheiden. In Systemen denken."], ["Einblick wandelt Information in Verst\u00e4ndnis um", "In informations\u00fcberfluteten Umgebungen bestimmt II Ihr kognitives Signal-Rausch-Verh\u00e4ltnis."]], links:[["/learn/cognitive-economy/thinking-gdp", "Denk-BIP"], ["/learn/cognitive-economy/decision-quality", "Entscheidungsqualit\u00e4t"]] },
};
export default async function Page() {
  const lang = await getLang() as "zh"|"en"|"de"; const d = DATA[lang];
  return (<><style>{CSS}</style><div className="sp-root"><div className="sp-inner">
    <Link href="/learn/cognitive-economy" className="sp-back">← 认知经济 / Cognitive Economy</Link>
    <span className="sp-badge">{d.badge}</span>
    <h1 className="sp-title">{d.title}</h1>
    <p className="sp-sub">{d.sub}</p>
    <div className="sp-divider"/>
    {d.body.map((s: any, i: number) => <div key={i} className="sp-section"><h2 className="sp-h2">{s[0]}</h2><p className="sp-p">{s[1]}</p></div>)}
    <div className="sp-continue">
      <div className="sp-cont-title">继续 / Continue</div>
      {d.links.map((l: any) => <Link key={l[0]} href={l[0]} className="sp-cont-link">{l[1]} →</Link>)}
    </div>
  </div></div></>);
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sp-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sp-inner{max-width:700px;margin:0 auto}
.sp-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px;transition:color .18s}.sp-back:hover{color:#c4b5fd}
.sp-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a78bfa;background:rgba(167,139,250,.08);border:1px solid rgba(167,139,250,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.sp-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,44px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:10px}
.sp-sub{font-size:15px;color:#a78bfa;font-weight:500;margin-bottom:28px}
.sp-divider{height:1px;background:rgba(255,255,255,.07);margin-bottom:32px}
.sp-section{margin-bottom:28px}
.sp-h2{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#f0f0f8;margin-bottom:10px}
.sp-p{font-size:14px;color:#9ca3af;line-height:1.8}
.sp-list{list-style:none;display:flex;flex-direction:column;gap:8px;margin-top:8px}
.sp-list li{font-size:13.5px;color:#9ca3af;padding-left:16px;position:relative;line-height:1.6}
.sp-list li::before{content:'--';position:absolute;left:0;color:rgba(167,139,250,.4);font-size:11px;top:3px}
.sp-continue{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:18px 20px;margin-top:24px}
.sp-cont-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.sp-cont-link{display:block;font-size:13px;color:#a78bfa;text-decoration:none;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.05);transition:color .18s}.sp-cont-link:last-child{border-bottom:none}.sp-cont-link:hover{color:#c4b5fd}
`;

