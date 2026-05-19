import { cookies } from "next/headers";
import Link from "next/link";
async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}
const T = {
  zh: {
    back:"← Learn", badge:"学习中心 · 认知经济",
    title:"认知经济™",
    layers:[
      { label:"工具层", name:"数字经济", desc:"放大能力，扩展行动规模", color:"#6b7280" },
      { label:"价值层", name:"认知经济", desc:"决定什么值得做，以及为什么值得", color:"#a78bfa", highlight:true },
      { label:"结果层", name:"指标经济", desc:"衡量结果，反映后果", color:"#6b7280" },
    ],
    error_title:"关键错误",
    error_intro:"当三个层级被混淆时，古德哈特定律开始生效：",
    goodhart:"当指标成为目标，它便不再是有效衡量。",
    errors:["指标取代价值","速度取代方向","优化取代理解"],
    error_close:"系统变得高效，却失去方向感。",
    why_title:"为什么认知经济出现",
    why:"在复杂系统中，价值不再主要来自更多信息，而来自更好的决策：注意力投向何处、哪些选择被保留、哪些风险被接受。",
    start_title:"开始阅读",
    links:[
      { href:"/learn/cognitive-economy/csi",           num:"01", label:"CSI · 内核稳定指数",  desc:"压力下思考是否仍保持稳定" },
      { href:"/learn/cognitive-economy/ii",            num:"02", label:"II · 洞察力指数",    desc:"看到的是事件，还是结构" },
      { href:"/learn/cognitive-economy/dfl",           num:"03", label:"DFL · 决策自由度",   desc:"真实可选择空间的衡量" },
      { href:"/learn/cognitive-economy/entropy-control",num:"04",label:"熵控制",             desc:"稳定先于洞察" },
      { href:"/learn/cognitive-economy/thinking-gdp",  num:"05", label:"思维 GDP",           desc:"思考本身就是资本" },
      { href:"/learn/cognitive-economy/optionality",   num:"06", label:"选择权 Optionality", desc:"最有价值的是仍然能够选择" },
      { href:"/learn/cognitive-economy/decision-quality",num:"07",label:"决策质量",          desc:"过程稳定性决定决策质量" },
    ],
  },
  en: {
    back:"← Learn", badge:"Learning Center · Cognitive Economy",
    title:"Cognitive Economy™",
    layers:[
      { label:"Tool layer", name:"Digital Economy", desc:"Amplifies capabilities, scales action", color:"#6b7280" },
      { label:"Value layer", name:"Cognitive Economy", desc:"Determines what is worth doing and why", color:"#a78bfa", highlight:true },
      { label:"Outcome layer", name:"Metric Economy", desc:"Measures results, reflects consequences", color:"#6b7280" },
    ],
    error_title:"The critical error",
    error_intro:"When the three layers are confused, Goodhart's Law takes effect:",
    goodhart:"When a measure becomes a target, it ceases to be a good measure.",
    errors:["Metrics replace values","Speed replaces direction","Optimization replaces understanding"],
    error_close:"The system becomes efficient but loses its sense of direction.",
    why_title:"Why cognitive economy emerged",
    why:"In complex systems, value no longer comes primarily from more information, but from better decisions: where attention goes, which options are preserved, which risks are accepted.",
    start_title:"Start reading",
    links:[
      { href:"/learn/cognitive-economy/csi",           num:"01", label:"CSI · Cognitive Stability Index", desc:"Is thinking stable under pressure?" },
      { href:"/learn/cognitive-economy/ii",            num:"02", label:"II · Insight Index",              desc:"Seeing events, or structure?" },
      { href:"/learn/cognitive-economy/dfl",           num:"03", label:"DFL · Decision Freedom Layer",    desc:"Measuring real option space" },
      { href:"/learn/cognitive-economy/entropy-control",num:"04",label:"Entropy Control",                 desc:"Stability precedes insight" },
      { href:"/learn/cognitive-economy/thinking-gdp",  num:"05", label:"Thinking GDP",                    desc:"Thinking itself is capital" },
      { href:"/learn/cognitive-economy/optionality",   num:"06", label:"Optionality",                     desc:"The most valuable thing is still being able to choose" },
      { href:"/learn/cognitive-economy/decision-quality",num:"07",label:"Decision Quality",               desc:"Process stability defines decision quality" },
    ],
  },
  de: {
    back:"← Lernen", badge:"Lernzentrum · Kognitive Wirtschaft",
    title:"Kognitive Wirtschaft™",
    layers:[
      { label:"Werkzeugschicht", name:"Digitale Wirtschaft", desc:"Verstärkt Fähigkeiten, skaliert Handlungen", color:"#6b7280" },
      { label:"Wertschicht", name:"Kognitive Wirtschaft", desc:"Bestimmt, was es wert ist zu tun und warum", color:"#a78bfa", highlight:true },
      { label:"Ergebnisschicht", name:"Kennzahlenwirtschaft", desc:"Misst Ergebnisse, spiegelt Konsequenzen", color:"#6b7280" },
    ],
    error_title:"Der kritische Fehler",
    error_intro:"Wenn die drei Schichten verwechselt werden, tritt das Goodhartsche Gesetz in Kraft:",
    goodhart:"Wenn ein Maß zum Ziel wird, hört es auf, ein gutes Maß zu sein.",
    errors:["Kennzahlen ersetzen Werte","Geschwindigkeit ersetzt Richtung","Optimierung ersetzt Verständnis"],
    error_close:"Das System wird effizient, verliert aber seinen Sinn für Richtung.",
    why_title:"Warum kognitive Wirtschaft entstand",
    why:"In komplexen Systemen kommt Wert nicht mehr hauptsächlich aus mehr Informationen, sondern aus besseren Entscheidungen.",
    start_title:"Lesen beginnen",
    links:[
      { href:"/learn/cognitive-economy/csi",           num:"01", label:"CSI · Kognitiver Stabilitätsindex", desc:"Bleibt das Denken unter Druck stabil?" },
      { href:"/learn/cognitive-economy/ii",            num:"02", label:"II · Einblicksindex",               desc:"Ereignisse oder Struktur sehen?" },
      { href:"/learn/cognitive-economy/dfl",           num:"03", label:"DFL · Entscheidungsfreiheitsschicht",desc:"Realen Optionsraum messen" },
      { href:"/learn/cognitive-economy/entropy-control",num:"04",label:"Entropiekontrolle",                 desc:"Stabilität geht vor Einblick" },
      { href:"/learn/cognitive-economy/thinking-gdp",  num:"05", label:"Denk-BIP",                         desc:"Denken selbst ist Kapital" },
      { href:"/learn/cognitive-economy/optionality",   num:"06", label:"Optionalität",                     desc:"Das Wertvollste ist noch wählen zu können" },
      { href:"/learn/cognitive-economy/decision-quality",num:"07",label:"Entscheidungsqualität",            desc:"Prozesstabilität bestimmt Entscheidungsqualität" },
    ],
  },
};
export default async function CognitiveEconomyPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="ce-root"><div className="ce-inner">
        <Link href="/learn" className="ce-back">{t.back}</Link>
        <span className="ce-badge">{t.badge}</span>
        <h1 className="ce-title">{t.title}</h1>
        <div className="ce-layers">
          {t.layers.map((l,i) => (
            <div key={i} className={`ce-layer${(l as any).highlight?" ce-layer-hl":""}`}>
              <span className="ce-layer-label">{l.label}</span>
              <span className="ce-layer-name" style={{color:l.color}}>{l.name}</span>
              <span className="ce-layer-desc">{l.desc}</span>
            </div>
          ))}
        </div>
        <div className="ce-error-card">
          <div className="ce-block-title">{t.error_title}</div>
          <p className="ce-error-intro">{t.error_intro}</p>
          <blockquote className="ce-goodhart">{t.goodhart}</blockquote>
          <ul className="ce-error-list">
            {t.errors.map((e,i) => <li key={i}>{e}</li>)}
          </ul>
          <p className="ce-error-close">{t.error_close}</p>
        </div>
        <div className="ce-why-card">
          <div className="ce-block-title">{t.why_title}</div>
          <p className="ce-why">{t.why}</p>
        </div>
        <div className="ce-block-title ce-start-title">{t.start_title}</div>
        <div className="ce-links">
          {t.links.map(l => (
            <Link key={l.href} href={l.href} className="ce-link">
              <span className="ce-link-num">{l.num}</span>
              <div className="ce-link-body">
                <div className="ce-link-label">{l.label}</div>
                <div className="ce-link-desc">{l.desc}</div>
              </div>
              <span className="ce-link-cta">→</span>
            </Link>
          ))}
        </div>
      </div></div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.ce-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.ce-inner{max-width:700px;margin:0 auto}
.ce-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}.ce-back:hover{color:#c4b5fd}
.ce-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a78bfa;background:rgba(167,139,250,.08);border:1px solid rgba(167,139,250,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.ce-title{font-family:'Syne',sans-serif;font-size:clamp(30px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:28px}
.ce-layers{display:flex;flex-direction:column;gap:0;margin-bottom:28px;border:1px solid rgba(255,255,255,.07);border-radius:14px;overflow:hidden}
.ce-layer{display:grid;grid-template-columns:90px 1fr 1fr;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.05);background:#111118}
.ce-layer:last-child{border-bottom:none}
.ce-layer-hl{background:#0f0f1e;border-left:2px solid #a78bfa}
.ce-layer-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4b5563}
.ce-layer-name{font-family:'Syne',sans-serif;font-size:13px;font-weight:700}
.ce-layer-desc{font-size:12px;color:#6b7280;line-height:1.5}
.ce-error-card{background:#0f0f1a;border:1px solid rgba(248,113,113,.15);border-radius:14px;padding:22px 24px;margin-bottom:16px}
.ce-block-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:12px}
.ce-start-title{margin-top:8px;margin-bottom:12px}
.ce-error-intro{font-size:13px;color:#9ca3af;margin-bottom:12px;line-height:1.7}
.ce-goodhart{font-size:13.5px;color:#fca5a5;font-style:italic;border-left:2px solid rgba(248,113,113,.3);padding-left:14px;margin-bottom:14px;line-height:1.7}
.ce-error-list{list-style:none;display:flex;flex-direction:column;gap:7px;margin-bottom:12px}
.ce-error-list li{font-size:13px;color:#9ca3af;padding-left:14px;position:relative}.ce-error-list li::before{content:'—';position:absolute;left:0;color:rgba(248,113,113,.4);font-size:11px;top:3px}
.ce-error-close{font-size:12.5px;color:#6b7280;font-style:italic}
.ce-why-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:20px 22px;margin-bottom:28px}
.ce-why{font-size:13.5px;color:#9ca3af;line-height:1.8}
.ce-links{display:flex;flex-direction:column;gap:8px}
.ce-link{display:flex;align-items:center;gap:14px;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:14px 18px;text-decoration:none;color:inherit;transition:all .2s}
.ce-link:hover{border-color:rgba(167,139,250,.35);transform:translateX(4px)}
.ce-link-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:22px}
.ce-link-body{flex:1}
.ce-link-label{font-family:'Syne',sans-serif;font-size:13.5px;font-weight:700;color:#f0f0f8;margin-bottom:2px}
.ce-link-desc{font-size:12px;color:#6b7280}
.ce-link-cta{font-size:14px;color:#a78bfa;opacity:.4;transition:opacity .18s}
.ce-link:hover .ce-link-cta{opacity:1}
@media(max-width:500px){.ce-layer{grid-template-columns:1fr;gap:4px}.ce-layer-desc{display:none}}
`;

