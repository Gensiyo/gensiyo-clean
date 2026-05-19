import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 \u601d\u7ef4 GDP", title:"\u601d\u7ef4 GDP", sub:"\u5728\u8ba4\u77e5\u7ecf\u6d4e\u4e2d\uff0c\u601d\u8003\u672c\u8eab\u5c31\u662f\u8d44\u672c\u3002", body:[["\u601d\u7ef4 GDP \u8861\u91cf\u4ec0\u4e48", "\u5927\u591a\u6570\u7ecf\u6d4e\u4f53\u7cfb\u8861\u91cf\u7684\u662f\u7ed3\u679c\u3002GENSIYO \u5173\u6ce8\u7684\u662f\u66f4\u65e9\u7684\u4e00\u5c42\uff1a\u4eba\u7684\u8ba4\u77e5\u751f\u4ea7\u80fd\u529b\u2014\u2014\u6ce8\u610f\u529b\u3001\u6e05\u9192\u5ea6\u3001\u5224\u65ad\u529b\uff0c\u4ee5\u53ca\u5728\u4e0d\u786e\u5b9a\u4e2d\u601d\u8003\u7684\u80fd\u529b\u3002"], ["\u5f53\u601d\u7ef4\u80fd\u529b\u53d7\u635f\u65f6", "\u51b3\u7b56\u53d8\u6210\u53cd\u5c04\u6027\u53cd\u5e94\u3002\u9519\u8bef\u88ab\u4e0d\u65ad\u653e\u5927\u3002\u957f\u671f\u6218\u7565\u4e0d\u518d\u5b58\u5728\u3002\u4f60\u5728\u6d88\u8017\u672a\u6765\u7684\u601d\u7ef4\u8d44\u672c\u6765\u5e94\u5bf9\u5f53\u4e0b\u7684\u538b\u529b\u3002"], ["\u6ca1\u6709\u601d\u7ef4\u80fd\u529b\u652f\u6491\u7684\u589e\u957f", "\u4e0d\u662f\u8fdb\u6b65\uff0c\u800c\u662f\u88ab\u52a0\u901f\u7684\u8106\u5f31\u6027\u3002\u901f\u5ea6\u53ef\u4ee5\u63a9\u76d6\u65b9\u5411\u611f\u7684\u4e27\u5931\uff0c\u76f4\u5230\u67d0\u4e2a\u4e0d\u53ef\u9006\u7684\u8282\u70b9\u51fa\u73b0\u3002"]], links:[["/learn/cognitive-economy/optionality", "\u9009\u62e9\u6743"], ["/learn/cognitive-economy", "\u2190 \u8ba4\u77e5\u7ecf\u6d4e\u5730\u56fe"]] },
  en: { badge:"Cognitive Economy \u00b7 Thinking GDP", title:"Thinking GDP", sub:"In the cognitive economy, thinking itself is capital.", body:[["What Thinking GDP measures", "Most economic systems measure outcomes. GENSIYO focuses on an earlier layer: human cognitive production capacity \u2014 attention, alertness, judgment, and the ability to think under uncertainty."], ["When thinking capacity is impaired", "Decisions become reflexive reactions. Errors are continuously amplified. Long-term strategy ceases to exist. You're consuming future thinking capital to handle present pressure."], ["Growth without thinking capacity", "Is not progress, but accelerated fragility. Speed can mask the loss of direction \u2014 until an irreversible inflection point appears."]], links:[["/learn/cognitive-economy/optionality", "Optionality"], ["/learn/cognitive-economy", "\u2190 Cognitive Economy Map"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 Denk-BIP", title:"Denk-BIP", sub:"In der kognitiven Wirtschaft ist Denken selbst Kapital.", body:[["Was Denk-BIP misst", "Die meisten Wirtschaftssysteme messen Ergebnisse. GENSIYO konzentriert sich auf eine fr\u00fchere Schicht: menschliche kognitive Produktionskapazit\u00e4t."], ["Wenn die Denkkapazit\u00e4t beeintr\u00e4chtigt ist", "Entscheidungen werden reflexartige Reaktionen. Fehler werden kontinuierlich verst\u00e4rkt. Langfristige Strategie h\u00f6rt auf zu existieren."], ["Wachstum ohne Denkkapazit\u00e4t", "Ist kein Fortschritt, sondern beschleunigte Zerbrechlichkeit."]], links:[["/learn/cognitive-economy/optionality", "Optionalit\u00e4t"], ["/learn/cognitive-economy", "\u2190 Kognitive Wirtschaft"]] },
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

