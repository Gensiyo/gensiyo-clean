import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 DFL", title:"DFL \u2014 \u51b3\u7b56\u81ea\u7531\u5ea6", sub:"\u81ea\u7531\u4e0d\u662f\u613f\u671b\uff0c\u800c\u662f\u5b9e\u9645\u5b58\u5728\u7684\u8def\u5f84\u3002", body:[["DFL \u8861\u91cf\u771f\u5b9e\u53ef\u9009\u62e9\u7a7a\u95f4", "DFL \u4e0d\u95ee\u4f60\u60f3\u8981\u4ec0\u4e48\uff0c\u800c\u95ee\u4f60\u5b9e\u9645\u4e0a\u53ef\u4ee5\u505a\u4ec0\u4e48\u3002\u5b83\u7531\u4e09\u90e8\u5206\u51b3\u5b9a\uff1a\u8d44\u6e90\u3001\u7ed3\u6784\u3001\u8ba4\u77e5\u6e05\u6670\u5ea6\u3002"], ["DFL \u8d8a\u9ad8\uff0c\u672a\u6765\u8d8a\u53ef\u9006", "\u9ad8 DFL \u610f\u5473\u7740\u4f60\u4fdd\u7559\u4e86\u9000\u51fa\u8def\u5f84\uff0c\u6ca1\u6709\u628a\u81ea\u5df1\u9501\u6b7b\u5728\u5355\u4e00\u9009\u9879\u91cc\u3002\u4f4e DFL \u610f\u5473\u7740\uff1a\u5373\u4f7f\u4f60\u610f\u8bc6\u5230\u95ee\u9898\uff0c\u4e5f\u65e0\u6cd5\u79bb\u5f00\u3002"], ["DFL \u4e0e\u4e0d\u53ef\u9006\u51b3\u7b56", "Method \u7684\u6838\u5fc3\u903b\u8f91\u662f\uff1a\u5728 DFL \u8f83\u4f4e\u65f6\uff0c\u5ef6\u8fdf\u4e0d\u53ef\u9006\u51b3\u7b56\u3002\u5f53\u4f60\u65e0\u6cd5\u9000\u51fa\u65f6\uff0c\u627f\u8bfa\u7684\u4ee3\u4ef7\u4f1a\u88ab\u653e\u5927\u5230\u4e0d\u6210\u6bd4\u4f8b\u3002"]], links:[["/learn/cognitive-economy/optionality", "\u9009\u62e9\u6743 Optionality"], ["/learn/cognitive-economy/decision-quality", "\u51b3\u7b56\u8d28\u91cf"]] },
  en: { badge:"Cognitive Economy \u00b7 DFL", title:"DFL \u2014 Decision Freedom Layer", sub:"Freedom is not a wish \u2014 it is the paths that actually exist.", body:[["DFL measures real option space", "DFL doesn't ask what you want \u2014 it asks what you can actually do. It is determined by three components: resources, structure, and cognitive clarity."], ["Higher DFL means a more reversible future", "High DFL means you have preserved exit paths, haven't locked yourself into a single option. Low DFL means: even if you recognize the problem, you cannot leave."], ["DFL and irreversible decisions", "Method's core logic: delay irreversible decisions when DFL is low. When you cannot exit, the cost of commitment is amplified disproportionately."]], links:[["/learn/cognitive-economy/optionality", "Optionality"], ["/learn/cognitive-economy/decision-quality", "Decision Quality"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 DFL", title:"DFL \u2014 Entscheidungsfreiheitsschicht", sub:"Freiheit ist kein Wunsch \u2014 es sind die tats\u00e4chlich vorhandenen Pfade.", body:[["DFL misst realen Optionsraum", "DFL fragt nicht, was Sie wollen \u2014 es fragt, was Sie tats\u00e4chlich tun k\u00f6nnen. Es wird durch drei Komponenten bestimmt: Ressourcen, Struktur und kognitive Klarheit."], ["H\u00f6heres DFL bedeutet eine umkehrbarere Zukunft", "Hohes DFL bedeutet, Sie haben Ausstiegspfade bewahrt. Niedriges DFL bedeutet: Selbst wenn Sie das Problem erkennen, k\u00f6nnen Sie nicht gehen."], ["DFL und irreversible Entscheidungen", "Die Kernlogik der Methode: Irreversible Entscheidungen verz\u00f6gern, wenn DFL niedrig ist."]], links:[["/learn/cognitive-economy/optionality", "Optionalit\u00e4t"], ["/learn/cognitive-economy/decision-quality", "Entscheidungsqualit\u00e4t"]] },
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


