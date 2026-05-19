import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 \u51b3\u7b56\u8d28\u91cf", title:"\u51b3\u7b56\u8d28\u91cf", sub:"\u51b3\u7b56\u8d28\u91cf\u4e0d\u7531\u7ed3\u679c\u5b9a\u4e49\uff0c\u800c\u7531\u8fc7\u7a0b\u7a33\u5b9a\u6027\u51b3\u5b9a\u3002", body:[["\u597d\u7684\u51b3\u7b56\u662f\u4ec0\u4e48", "\u5728\u4e0d\u786e\u5b9a\u4e2d\u4fdd\u6301\u4e00\u81f4\u3002\u4fdd\u7559\u9009\u62e9\u7a7a\u95f4\u3002\u907f\u514d\u4e0d\u53ef\u9006\u635f\u5bb3\u3002\u8fd9\u4e09\u6761\u6807\u51c6\u4e0e\u7ed3\u679c\u65e0\u5173\u2014\u2014\u5b83\u4eec\u5173\u4e4e\u8fc7\u7a0b\u3002"], ["\u51b3\u7b56\u8d28\u91cf\u6765\u81ea CSI \u2192 II \u2192 DFL", "\u8ba4\u77e5\u7a33\u5b9a\u6027\uff08CSI\uff09\u51b3\u5b9a\u4f60\u80fd\u5426\u6e05\u6670\u63a8\u7406\u3002\u6d1e\u5bdf\u529b\uff08II\uff09\u51b3\u5b9a\u4f60\u770b\u5230\u4ec0\u4e48\u3002\u51b3\u7b56\u81ea\u7531\u5ea6\uff08DFL\uff09\u51b3\u5b9a\u4f60\u5b9e\u9645\u4e0a\u80fd\u505a\u4ec0\u4e48\u3002"], ["\u4e3a\u4ec0\u4e48\u7ed3\u679c\u4e0d\u662f\u6807\u51c6", "\u597d\u7684\u7ed3\u679c\u53ef\u80fd\u6765\u81ea\u574f\u7684\u8fc7\u7a0b\uff08\u8fd0\u6c14\uff09\u3002\u574f\u7684\u7ed3\u679c\u53ef\u80fd\u6765\u81ea\u597d\u7684\u8fc7\u7a0b\uff08\u4e0d\u53ef\u63a7\u56e0\u7d20\uff09\u3002\u7528\u7ed3\u679c\u8bc4\u5224\u51b3\u7b56\uff0c\u4f1a\u7cfb\u7edf\u6027\u5730\u5956\u52b1\u5192\u9669\u548c\u60e9\u7f5a\u8c28\u614e\u3002"]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/dfl", "DFL"], ["/thinking", "\u8fdb\u5165 Method"]] },
  en: { badge:"Cognitive Economy \u00b7 Decision Quality", title:"Decision Quality", sub:"Decision quality is not defined by outcomes, but by process stability.", body:[["What good decisions are", "Remain consistent under uncertainty. Preserve option space. Avoid irreversible harm. These three criteria have nothing to do with outcomes \u2014 they concern process."], ["Decision quality comes from CSI \u2192 II \u2192 DFL", "Cognitive stability (CSI) determines whether you can reason clearly. Insight (II) determines what you see. Decision freedom (DFL) determines what you can actually do."], ["Why outcomes are not the standard", "Good outcomes can come from bad processes (luck). Bad outcomes can come from good processes (uncontrollable factors). Judging decisions by outcomes systematically rewards risk-taking and punishes caution."]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/dfl", "DFL"], ["/thinking", "Enter Method"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 Entscheidungsqualit\u00e4t", title:"Entscheidungsqualit\u00e4t", sub:"Entscheidungsqualit\u00e4t wird nicht durch Ergebnisse definiert, sondern durch Prozesstabilit\u00e4t.", body:[["Was gute Entscheidungen sind", "Unter Unsicherheit konsistent bleiben. Optionsraum bewahren. Irreversiblen Schaden vermeiden."], ["Entscheidungsqualit\u00e4t kommt von CSI -> II -> DFL", "Kognitive Stabilit\u00e4t (CSI) bestimmt, ob Sie klar denken k\u00f6nnen. Einblick (II) bestimmt, was Sie sehen. Entscheidungsfreiheit (DFL) bestimmt, was Sie tats\u00e4chlich tun k\u00f6nnen."], ["Warum Ergebnisse nicht der Ma\u00dfstab sind", "Gute Ergebnisse k\u00f6nnen aus schlechten Prozessen kommen (Gl\u00fcck). Ergebnisse zur Beurteilung von Entscheidungen zu verwenden, belohnt systematisch Risikobereitschaft."]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/dfl", "DFL"], ["/thinking", "Method betreten"]] },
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

