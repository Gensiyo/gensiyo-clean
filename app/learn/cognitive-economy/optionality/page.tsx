import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 \u9009\u62e9\u6743", title:"\u9009\u62e9\u6743 Optionality", sub:"\u6700\u6709\u4ef7\u503c\u7684\u4e0d\u662f\u6210\u529f\uff0c\u800c\u662f\u4ecd\u7136\u80fd\u591f\u9009\u62e9\u3002", body:[["\u9009\u62e9\u6743\u7684\u5b9a\u4e49", "\u5728\u4e0d\u786e\u5b9a\u7684\u4e16\u754c\u4e2d\uff0c\u9009\u62e9\u6743\u610f\u5473\u7740\u4fdd\u7559\u672a\u6765\u8def\u5f84\uff1a\u4fdd\u7559\u9000\u51fa\u901a\u9053\u3001\u907f\u514d\u5c06\u81ea\u5df1\u9501\u6b7b\u7684\u627f\u8bfa\u3001\u5728\u4e0d\u6e05\u6670\u65f6\u63a8\u8fdf\u4e0d\u53ef\u9006\u51b3\u5b9a\u3002"], ["\u8bb8\u591a\u7cfb\u7edf\u7cfb\u7edf\u6027\u5730\u6467\u6bc1\u9009\u62e9\u6743", "\u4e3a\u4e86\u77ed\u671f\u6210\u679c\uff0c\u627f\u8bfa\u88ab\u52a0\u901f\uff0c\u8def\u5f84\u88ab\u9501\u5b9a\uff0c\u9000\u51fa\u88ab\u9053\u5fb7\u5316\u3002\u5f53\u4f60\u610f\u8bc6\u5230\u65f6\uff0c\u53ef\u9009\u62e9\u7684\u7a7a\u95f4\u5df2\u7ecf\u6d88\u5931\u3002"], ["\u5728\u8ba4\u77e5\u7ecf\u6d4e\u4e2d\uff0c\u4ef7\u503c\u5728\u4e8e\u672a\u6765", "\u4e0d\u5728\u4e8e\u4f60\u5df2\u7ecf\u5f97\u5230\u4ec0\u4e48\uff0c\u800c\u5728\u4e8e\u4f60\u4ecd\u7136\u62e5\u6709\u54ea\u4e9b\u672a\u6765\u3002\u9009\u62e9\u6743\u662f\u8ba4\u77e5\u8d44\u672c\u7684\u6700\u7ec8\u5f62\u6001\u3002"]], links:[["/learn/cognitive-economy/dfl", "DFL \u51b3\u7b56\u81ea\u7531\u5ea6"], ["/learn/cognitive-economy", "\u2190 \u8ba4\u77e5\u7ecf\u6d4e\u5730\u56fe"]] },
  en: { badge:"Cognitive Economy \u00b7 Optionality", title:"Optionality", sub:"The most valuable thing is not success \u2014 it is still being able to choose.", body:[["The definition of optionality", "In an uncertain world, optionality means preserving future paths: keeping exit channels open, avoiding commitments that lock you in, delaying irreversible decisions when things are unclear."], ["Many systems systematically destroy optionality", "For short-term gains, commitments are accelerated, paths are locked, exits are moralized. By the time you realize, the option space has already disappeared."], ["In the cognitive economy, value lies in the future", "Not in what you have already obtained, but in what futures you still possess. Optionality is the ultimate form of cognitive capital."]], links:[["/learn/cognitive-economy/dfl", "DFL"], ["/learn/cognitive-economy", "\u2190 Cognitive Economy Map"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 Optionalit\u00e4t", title:"Optionalit\u00e4t", sub:"Das Wertvollste ist nicht Erfolg \u2014 es ist noch w\u00e4hlen zu k\u00f6nnen.", body:[["Die Definition von Optionalit\u00e4t", "In einer unsicheren Welt bedeutet Optionalit\u00e4t, zuk\u00fcnftige Pfade zu bewahren: Ausstiegskan\u00e4le offen halten, bindende Verpflichtungen vermeiden."], ["Viele Systeme zerst\u00f6ren Optionalit\u00e4t systematisch", "F\u00fcr kurzfristige Gewinne werden Verpflichtungen beschleunigt, Pfade gesperrt, Ausstiege moralisiert."], ["In der kognitiven Wirtschaft liegt Wert in der Zukunft", "Nicht in dem, was Sie bereits erhalten haben, sondern in den Zuk\u00fcnften, die Sie noch besitzen."]], links:[["/learn/cognitive-economy/dfl", "DFL"], ["/learn/cognitive-economy", "\u2190 Kognitive Wirtschaft"]] },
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

