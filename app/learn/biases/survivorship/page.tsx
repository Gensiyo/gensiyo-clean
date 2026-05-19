import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const LAYERS = [
  { num:"01", href:"/learn/biases/survivorship/layer-1",
    zh:{ label:"第一层：可见性", sub:"谁消失了？", desc:"「消失者」不在样本里。我们从赢家学习，却忘了代价。", risk:"系统性失败率被低估", guard:"强制问「谁缺席」" },
    en:{ label:"Layer 1: Visibility", sub:"Who disappeared?", desc:"The disappeared aren't in the sample. We learn from winners but forget the cost.", risk:"Systemic failure rate is underestimated", guard:"Force the question: who is absent?" },
    de:{ label:"Schicht 1: Sichtbarkeit", sub:"Wer ist verschwunden?", desc:"Die Verschwundenen sind nicht im Sample. Wir lernen von Gewinnern, vergessen aber die Kosten.", risk:"Systemische Fehlerrate wird unterschätzt", guard:"Zwinge die Frage: Wer fehlt?" },
  },
  { num:"02", href:"/learn/biases/survivorship/layer-2",
    zh:{ label:"第二层：能力归因", sub:"他们为何活下来？", desc:"把幸存解释为能力/品德/努力，忽略结构筛选、运气、隐性成本与门槛。", risk:"高估个人、低估系统", guard:"把「能力」与「幸存」拆开" },
    en:{ label:"Layer 2: Attribution", sub:"Why did they survive?", desc:"Interpreting survival as ability/virtue/effort, ignoring structural selection, luck, and hidden costs.", risk:"Overestimate individual, underestimate system", guard:"Separate 'ability' from 'survival'" },
    de:{ label:"Schicht 2: Attribution", sub:"Warum haben sie überlebt?", desc:"Überleben als Fähigkeit/Tugend/Anstrengung interpretieren, strukturelle Selektion und Glück ignorieren.", risk:"Individuum überschätzen, System unterschätzen", guard:"'Fähigkeit' von 'Überleben' trennen" },
  },
  { num:"03", href:"/learn/biases/survivorship/layer-3",
    zh:{ label:"第三层：归属幻觉", sub:"幸存者就安全吗？", desc:"把幸存误读为接纳，把临时纳入误读为长期保护。", risk:"把条件性位置当成永久安全", guard:"与「条件」谈判，而非与「归属」谈判" },
    en:{ label:"Layer 3: Belonging Illusion", sub:"Are survivors safe?", desc:"Misreading survival as acceptance, misreading temporary inclusion as long-term protection.", risk:"Treating conditional position as permanent safety", guard:"Negotiate with 'conditions', not 'belonging'" },
    de:{ label:"Schicht 3: Zugehörigkeitsillusion", sub:"Sind Überlebende sicher?", desc:"Überleben als Akzeptanz missverstehen, vorübergehende Einbeziehung als langfristigen Schutz missverstehen.", risk:"Bedingte Position als permanente Sicherheit behandeln", guard:"Mit 'Bedingungen' verhandeln, nicht mit 'Zugehörigkeit'" },
  },
];

export default async function SurvivorshipPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const labels = {
    zh: { back:"← 偏差", badge:"偏差 · 幸存者偏差", title:"幸存者偏差",
      line1:"幸存者偏差不只是统计错误。", line2:"它更常是决策错误。",
      intro:"GENSIYO 将幸存者偏差拆为三层。每一层都在保护：未来的选择权（Optionality）。",
      risk:"风险", guard:"防护", next:"继续：沉默成本偏差 →", next_href:"/learn/biases/silent-cost" },
    en: { back:"← Biases", badge:"Biases · Survivorship Bias", title:"Survivorship Bias",
      line1:"Survivorship bias is not just a statistical error.", line2:"More often, it is a decision error.",
      intro:"GENSIYO breaks survivorship bias into three layers. Each protects: future optionality.",
      risk:"Risk", guard:"Guard", next:"Continue: Silent Cost Bias →", next_href:"/learn/biases/silent-cost" },
    de: { back:"← Verzerrungen", badge:"Verzerrungen · Survivorship Bias", title:"Survivorship Bias",
      line1:"Survivorship Bias ist nicht nur ein statistischer Fehler.", line2:"Häufiger ist es ein Entscheidungsfehler.",
      intro:"GENSIYO teilt Survivorship Bias in drei Schichten auf. Jede schützt: zukünftige Optionalität.",
      risk:"Risiko", guard:"Schutz", next:"Weiter: Silent Cost Bias →", next_href:"/learn/biases/silent-cost" },
  };
  const t = labels[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="sv-root">
        <div className="sv-inner">
          <Link href="/learn/biases" className="sv-back">{t.back}</Link>
          <span className="sv-badge">{t.badge}</span>
          <h1 className="sv-title">{t.title}</h1>
          <div className="sv-tagline">
            <p className="sv-l1">{t.line1}</p>
            <p className="sv-l2">{t.line2}</p>
          </div>
          <p className="sv-intro">{t.intro}</p>
          <div className="sv-layers">
            {LAYERS.map(layer => {
              const d = layer[lang];
              return (
                <Link key={layer.num} href={layer.href} className="sv-layer">
                  <div className="sv-layer-top">
                    <span className="sv-layer-num">{layer.num}</span>
                    <div>
                      <div className="sv-layer-label">{d.label}</div>
                      <div className="sv-layer-sub">{d.sub}</div>
                    </div>
                    <span className="sv-layer-arrow">→</span>
                  </div>
                  <p className="sv-layer-desc">{d.desc}</p>
                  <div className="sv-layer-meta">
                    <div className="sv-meta-item sv-risk"><span className="sv-meta-key">{t.risk}</span>{d.risk}</div>
                    <div className="sv-meta-item sv-guard"><span className="sv-meta-key">{t.guard}</span>{d.guard}</div>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link href={t.next_href} className="sv-next">{t.next}</Link>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sv-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sv-inner{max-width:720px;margin:0 auto}
.sv-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}.sv-back:hover{color:#fca5a5}
.sv-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.sv-title{font-family:'Syne',sans-serif;font-size:clamp(30px,5vw,48px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:22px}
.sv-tagline{border-left:2px solid rgba(248,113,113,.3);padding-left:18px;margin-bottom:22px}
.sv-l1{font-size:15px;font-weight:500;color:#f0f0f8;margin-bottom:5px}
.sv-l2{font-size:14px;color:#f87171;font-weight:500}
.sv-intro{font-size:13.5px;color:#6b7280;line-height:1.8;margin-bottom:36px;padding:16px 20px;background:#111118;border-radius:12px;border:1px solid rgba(255,255,255,.06)}
.sv-layers{display:flex;flex-direction:column;gap:12px;margin-bottom:36px}
.sv-layer{display:block;background:#111118;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:22px;text-decoration:none;color:inherit;transition:all .2s}
.sv-layer:hover{border-color:rgba(248,113,113,.35);transform:translateX(4px)}
.sv-layer-top{display:flex;align-items:flex-start;gap:14px;margin-bottom:12px}
.sv-layer-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#374151;min-width:22px;padding-top:2px}
.sv-layer-label{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:#f0f0f8;margin-bottom:2px}
.sv-layer-sub{font-size:12px;color:#6b7280}
.sv-layer-arrow{margin-left:auto;font-size:16px;color:#f87171;opacity:.4;transition:opacity .18s}
.sv-layer:hover .sv-layer-arrow{opacity:1}
.sv-layer-desc{font-size:13px;color:#9ca3af;line-height:1.7;margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,.05)}
.sv-layer-meta{display:flex;flex-direction:column;gap:6px}
.sv-meta-item{font-size:12px;color:#6b7280;line-height:1.5}
.sv-meta-key{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-right:8px}
.sv-risk .sv-meta-key{color:#f87171}
.sv-guard .sv-meta-key{color:#34d399}
.sv-next{display:inline-block;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#34d399;text-decoration:none;padding:10px 20px;border:1px solid rgba(52,211,153,.3);border-radius:10px;background:rgba(52,211,153,.06);transition:all .18s}
.sv-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;

