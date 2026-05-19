import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 \u71b5\u63a7\u5236", title:"\u71b5\u63a7\u5236", sub:"\u7a33\u5b9a\u5148\u4e8e\u6d1e\u5bdf\u3002", body:[["\u5f53\u4fe1\u606f\u8d85\u8fc7\u5904\u7406\u80fd\u529b", "\u8ba4\u77e5\u71b5\u4f1a\u4e0a\u5347\u3002\u8fd9\u4e0d\u662f\u4fe1\u606f\u592a\u5c11\u7684\u95ee\u9898\uff0c\u800c\u662f\u7cfb\u7edf\u65e0\u6cd5\u5904\u7406\u901f\u5ea6\u4e0e\u566a\u97f3\u7684\u95ee\u9898\u3002\u5728\u9ad8\u71b5\u72b6\u6001\u4e0b\uff0c\u4efb\u4f55\u51b3\u7b56\u90fd\u4f1a\u88ab\u6c61\u67d3\u3002"], ["\u71b5\u63a7\u5236\u610f\u5473\u7740\u4ec0\u4e48", "\u964d\u4f4e\u566a\u97f3\uff1a\u4e3b\u52a8\u8fc7\u6ee4\u4e0d\u5fc5\u8981\u7684\u8f93\u5165\u3002\u653e\u6162\u53cd\u5e94\u901f\u5ea6\uff1a\u7ed9\u601d\u7ef4\u7559\u51fa\u5904\u7406\u7a7a\u95f4\u3002\u6062\u590d\u5185\u5728\u8282\u5f8b\uff1a\u8ba9\u8eab\u4f53\u548c\u8ba4\u77e5\u7cfb\u7edf\u91cd\u65b0\u540c\u6b65\u3002"], ["\u71b5\u63a7\u5236\u4e0e CSI \u7684\u5173\u7cfb", "CSI \u662f\u72b6\u6001\uff0c\u71b5\u63a7\u5236\u662f\u65b9\u6cd5\u3002\u5f53 CSI \u8f83\u4f4e\u65f6\uff0c\u9996\u5148\u9700\u8981\u7684\u4e0d\u662f\u66f4\u591a\u5206\u6790\uff0c\u800c\u662f\u71b5\u63a7\u5236\u2014\u2014\u6062\u590d\u5230\u53ef\u4ee5\u601d\u8003\u7684\u72b6\u6001\u3002"]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/decision-quality", "\u51b3\u7b56\u8d28\u91cf"]] },
  en: { badge:"Cognitive Economy \u00b7 Entropy Control", title:"Entropy Control", sub:"Stability precedes insight.", body:[["When information exceeds processing capacity", "Cognitive entropy rises. This is not a problem of too little information, but of the system being unable to handle speed and noise. In high-entropy states, any decision will be contaminated."], ["What entropy control means", "Reduce noise: actively filter unnecessary input. Slow reaction speed: leave mental space for processing. Restore inner rhythm: resynchronize body and cognitive systems."], ["Entropy control and CSI", "CSI is the state; entropy control is the method. When CSI is low, what's needed first is not more analysis, but entropy control \u2014 restoring to a state where thinking is possible."]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/decision-quality", "Decision Quality"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 Entropiekontrolle", title:"Entropiekontrolle", sub:"Stabilit\u00e4t geht vor Einblick.", body:[["Wenn Informationen die Verarbeitungskapazit\u00e4t \u00fcbersteigen", "Kognitive Entropie steigt. In Hochentropiezust\u00e4nden wird jede Entscheidung kontaminiert."], ["Was Entropiekontrolle bedeutet", "Rauschen reduzieren. Reaktionsgeschwindigkeit verlangsamen. Inneren Rhythmus wiederherstellen."], ["Entropiekontrolle und CSI", "CSI ist der Zustand; Entropiekontrolle ist die Methode."]], links:[["/learn/cognitive-economy/csi", "CSI"], ["/learn/cognitive-economy/decision-quality", "Entscheidungsqualit\u00e4t"]] },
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

