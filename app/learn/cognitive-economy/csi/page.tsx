import { cookies } from "next/headers"; import Link from "next/link";
async function getLang() { try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {} return "zh"; }
const DATA = {
  zh: { badge:"\u8ba4\u77e5\u7ecf\u6d4e \u00b7 CSI", title:"CSI \u2014 \u5185\u6838\u7a33\u5b9a\u6307\u6570", sub:"\u5728\u538b\u529b\u4e4b\u4e0b\uff0c\u601d\u8003\u662f\u5426\u4ecd\u4fdd\u6301\u7a33\u5b9a\u3002", body:[["CSI \u8861\u91cf\u4ec0\u4e48", "CSI \u4e0d\u662f\u538b\u6291\u60c5\u7eea\uff0c\u800c\u662f\u8861\u91cf\u6062\u590d\u80fd\u529b\u3001\u6e05\u6670\u5ea6\u4e0e\u8fb9\u754c\u7a33\u5b9a\u6027\u3002\u5f53\u5916\u90e8\u7cfb\u7edf\u65bd\u538b\u65f6\uff0c\u4f60\u7684\u5185\u5728\u63a8\u7406\u6838\u5fc3\u80fd\u5426\u4fdd\u6301\u4e00\u81f4\u6027\u3002"], ["CSI \u8f83\u4f4e\u65f6\u53d1\u751f\u4ec0\u4e48", "\u7d27\u8feb\u611f\u53d6\u4ee3\u7406\u6027\u3002\u5916\u90e8\u4fe1\u53f7\u4e3b\u5bfc\u5224\u65ad\u3002\u4e0d\u53ef\u9006\u51b3\u7b56\u98ce\u9669\u4e0a\u5347\u3002\u4f60\u5f00\u59cb\u6839\u636e\u6050\u60e7\u800c\u975e\u5206\u6790\u884c\u52a8\u3002"], ["CSI \u662f\u51b3\u7b56\u8d28\u91cf\u7684\u57fa\u7840", "\u6ca1\u6709\u5185\u6838\u7a33\u5b9a\u6027\uff0c\u4efb\u4f55\u51b3\u7b56\u6846\u67b6\u90fd\u4f1a\u5728\u538b\u529b\u4e0b\u5d29\u584c\u3002Mirror \u7684\u7b2c\u4e00\u4e2a\u68c0\u67e5\u70b9\u5c31\u662f CSI\u2014\u2014\u5982\u679c\u63a8\u7406\u72b6\u6001\u4e0d\u7a33\u5b9a\uff0c\u540e\u7eed\u6240\u6709\u5206\u6790\u90fd\u4f1a\u88ab\u6c61\u67d3\u3002"]], links:[["/learn/cognitive-economy/entropy-control", "\u71b5\u63a7\u5236"], ["/learn/cognitive-economy/decision-quality", "\u51b3\u7b56\u8d28\u91cf"]] },
  en: { badge:"Cognitive Economy \u00b7 CSI", title:"CSI \u2014 Cognitive Stability Index", sub:"Is thinking still stable under pressure?", body:[["What CSI measures", "CSI is not about suppressing emotions, but measuring resilience, clarity, and boundary stability. When external systems apply pressure, can your inner reasoning core maintain consistency?"], ["What happens when CSI is low", "Urgency replaces rationality. External signals dominate judgment. Irreversible decision risk rises. You begin acting from fear rather than analysis."], ["CSI is the foundation of decision quality", "Without core stability, any decision framework will collapse under pressure. Mirror's first checkpoint is CSI \u2014 if your reasoning state is unstable, all subsequent analysis will be contaminated."]], links:[["/learn/cognitive-economy/entropy-control", "Entropy Control"], ["/learn/cognitive-economy/decision-quality", "Decision Quality"]] },
  de: { badge:"Kognitive Wirtschaft \u00b7 CSI", title:"CSI \u2014 Kognitiver Stabilit\u00e4tsindex", sub:"Bleibt das Denken unter Druck stabil?", body:[["Was CSI misst", "CSI geht nicht darum, Emotionen zu unterdr\u00fccken, sondern Resilienz, Klarheit und Grenzstabilit\u00e4t zu messen."], ["Was passiert, wenn CSI niedrig ist", "Dringlichkeit ersetzt Rationalit\u00e4t. Externe Signale dominieren das Urteil. Das Risiko irreversibler Entscheidungen steigt."], ["CSI ist die Grundlage der Entscheidungsqualit\u00e4t", "Ohne Kernstabilit\u00e4t bricht jedes Entscheidungsrahmenwerk unter Druck zusammen."]], links:[["/learn/cognitive-economy/entropy-control", "Entropiekontrolle"], ["/learn/cognitive-economy/decision-quality", "Entscheidungsqualit\u00e4t"]] },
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

