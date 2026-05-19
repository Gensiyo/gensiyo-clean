import { cookies } from "next/headers";
import Link from "next/link";
async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}
const COST_TYPES = {
  zh: ["选择权耗尽：未来可退出的路径越来越少","时间被吃掉：长期用于「证明自己」而不是创造","认知被消耗：注意力被恐惧、不确定、监控占用","声誉脆弱：一次错误被永久化","关系压力：家庭与代际负担累积","身份/法律风险：对外部许可的隐性依赖","归属税：长期自我审查、归属不确定"],
  en: ["Optionality depletion: fewer and fewer exit paths","Time consumed: long-term used to 'prove yourself' rather than create","Cognitive drain: attention occupied by fear, uncertainty, surveillance","Reputation fragility: one mistake becomes permanent","Relational pressure: family and intergenerational burdens accumulate","Identity/legal risk: implicit dependence on external permission","Belonging tax: long-term self-censorship, uncertain belonging"],
  de: ["Optionalitätsverlust: immer weniger Ausstiegspfade","Zeitverlust: langfristig für 'Sich beweisen' statt Schöpfen verwendet","Kognitive Erschöpfung: Aufmerksamkeit durch Angst und Überwachung besetzt","Reputationsrisiko: ein Fehler wird dauerhaft","Beziehungsdruck: familiäre und generationelle Lasten häufen sich an","Identitäts-/Rechtsrisiko: implizite Abhängigkeit von externer Erlaubnis","Zugehörigkeitssteuer: langfristige Selbstzensur, unsichere Zugehörigkeit"],
};
const SIGNALS = {
  zh: ["很忙，但产出变少","说不清可行的退出方案","不敢问基本问题，怕被解读为立场","把焦虑当作决心","决策越来越快，理解越来越浅"],
  en: ["Very busy, but output decreasing","Can't articulate a viable exit plan","Afraid to ask basic questions, for fear of being read as taking a side","Treating anxiety as determination","Decisions getting faster, understanding getting shallower"],
  de: ["Sehr beschäftigt, aber Leistung nimmt ab","Kann keinen praktikablen Ausstiegsplan formulieren","Traut sich nicht, grundlegende Fragen zu stellen","Angst als Entschlossenheit behandeln","Entscheidungen werden schneller, Verständnis flacher"],
};
const T = {
  zh: {
    back:"← 偏差", badge:"偏差 · 沉默成本",
    title:"Silent Cost Bias", sub:"沉默成本偏差",
    intro:"有些成本可见。有些成本不可见。\n沉默成本偏差指的是：人会系统性忽略或低估那些不会被记作「损失」、但会在长期里悄悄吞噬人的成本。",
    types_title:"什么是沉默成本",
    why_title:"为什么人会看不见",
    why:["叙事压缩现实：故事保留结果，删除摩擦","幸存者偏差：我们只看到「活下来的人」","道德化推进：把怀疑视为软弱或不忠","短期指标幻觉：看似进展良好，实则选择权坍塌"],
    signals_title:"早期信号（你正在付出沉默成本）",
    exercise_title:"两分钟练习",
    exercise:["如果失败，显性成本是：___","如果失败，沉默成本是：___","我的现实退出路径是：___","谁会从「我无法退出」中获益：___"],
    guard_title:"反制方法",
    guard:["让成本「可说」——写下那些你在公开场合不会说的成本","保护退出权——如果退出被惩罚或道德化，风险是结构性的","努力 ≠ 安全——努力可能只是更深的暴露与绑定"],
    prev:"← 幸存者偏差", prev_href:"/learn/biases/survivorship",
    next:"继续：认知卫生 →", next_href:"/learn/cognitive-hygiene",
  },
  en: {
    back:"← Biases", badge:"Biases · Silent Cost",
    title:"Silent Cost Bias", sub:"The costs invisible in narratives often decide outcomes.",
    intro:"Some costs are visible. Some are not.\nSilent Cost Bias: people systematically ignore or underestimate costs that won't be recorded as 'losses' but will quietly consume them over time.",
    types_title:"What are silent costs",
    why_title:"Why people can't see them",
    why:["Narrative compresses reality: stories keep outcomes, delete friction","Survivorship bias: we only see those who 'survived'","Moral momentum: treating doubt as weakness or disloyalty","Short-term metric illusion: seems to be going well, but optionality is collapsing"],
    signals_title:"Early signals (you are paying silent costs)",
    exercise_title:"Two-minute exercise",
    exercise:["If this fails, the explicit costs are: ___","If this fails, the silent costs are: ___","My realistic exit path is: ___","Who benefits from me being unable to exit: ___"],
    guard_title:"Counter-measures",
    guard:["Make costs 'speakable' — write down the costs you wouldn't say publicly","Protect exit rights — if exit is punished or moralized, the risk is structural","Effort ≠ safety — effort may only be deeper exposure and binding"],
    prev:"← Survivorship Bias", prev_href:"/learn/biases/survivorship",
    next:"Continue: Cognitive Hygiene →", next_href:"/learn/cognitive-hygiene",
  },
  de: {
    back:"← Verzerrungen", badge:"Verzerrungen · Stille Kosten",
    title:"Silent Cost Bias", sub:"Die in Narrativen unsichtbaren Kosten entscheiden oft das Schicksal.",
    intro:"Manche Kosten sind sichtbar. Manche nicht.\nStille-Kosten-Verzerrung: Menschen ignorieren oder unterschätzen systematisch Kosten, die nicht als 'Verlust' verbucht werden.",
    types_title:"Was sind stille Kosten",
    why_title:"Warum Menschen sie nicht sehen",
    why:["Narration verdichtet die Realität: Geschichten behalten Ergebnisse, löschen Reibung","Survivorship Bias: Wir sehen nur die 'Überlebenden'","Moralischer Schwung: Zweifel als Schwäche behandeln","Kurzfristige Kennzahlenillusion: scheint gut zu laufen, aber Optionalität bricht zusammen"],
    signals_title:"Frühwarnzeichen (Sie zahlen stille Kosten)",
    exercise_title:"Zwei-Minuten-Übung",
    exercise:["Bei Misserfolg sind die expliziten Kosten: ___","Bei Misserfolg sind die stillen Kosten: ___","Mein realistischer Ausstiegspfad ist: ___","Wer profitiert davon, dass ich nicht aussteigen kann: ___"],
    guard_title:"Gegenmaßnahmen",
    guard:["Kosten 'sagbar' machen — schreiben Sie Kosten auf, die Sie öffentlich nicht nennen würden","Ausstiegsrechte schützen — wenn Ausstieg bestraft wird, ist das Risiko strukturell","Anstrengung ≠ Sicherheit"],
    prev:"← Survivorship Bias", prev_href:"/learn/biases/survivorship",
    next:"Weiter: Kognitive Hygiene →", next_href:"/learn/cognitive-hygiene",
  },
};
export default async function SilentCostPage() {
  const lang = await getLang() as "zh"|"en"|"de";
  const t = T[lang];
  const costs = COST_TYPES[lang];
  const signals = SIGNALS[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="sc-root"><div className="sc-inner">
        <Link href={t.prev_href} className="sc-back">{t.back}</Link>
        <span className="sc-badge">{t.badge}</span>
        <h1 className="sc-title">{t.title}</h1>
        <p className="sc-sub">{t.sub}</p>
        <div className="sc-intro">
          {t.intro.split("\n").map((l,i) => <p key={i} className={i===0?"sc-intro-p1":"sc-intro-p2"}>{l}</p>)}
        </div>
        <div className="sc-block">
          <div className="sc-block-title">{t.types_title}</div>
          <ul className="sc-list sc-list-cost">
            {costs.map((c,i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
        <div className="sc-block">
          <div className="sc-block-title">{t.why_title}</div>
          <ul className="sc-list sc-list-why">
            {t.why.map((w,i) => <li key={i}>{w}</li>)}
          </ul>
        </div>
        <div className="sc-block sc-block-signal">
          <div className="sc-block-title">{t.signals_title}</div>
          <ul className="sc-list sc-list-signal">
            {signals.map((s,i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
        <div className="sc-block sc-block-exercise">
          <div className="sc-block-title">{t.exercise_title}</div>
          <ul className="sc-list sc-list-ex">
            {t.exercise.map((e,i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
        <div className="sc-block">
          <div className="sc-block-title">{t.guard_title}</div>
          <ul className="sc-list sc-list-guard">
            {t.guard.map((g,i) => <li key={i}>{g}</li>)}
          </ul>
        </div>
        <div className="sc-nav">
          <Link href={t.prev_href} className="sc-prev">{t.prev}</Link>
          <Link href={t.next_href} className="sc-next">{t.next}</Link>
        </div>
      </div></div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.sc-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.sc-inner{max-width:700px;margin:0 auto}
.sc-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:36px;transition:color .18s}.sc-back:hover{color:#fca5a5}
.sc-badge{display:inline-block;font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f87171;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.2);padding:4px 14px;border-radius:100px;margin-bottom:18px}
.sc-title{font-family:'Syne',sans-serif;font-size:clamp(28px,5vw,46px);font-weight:800;letter-spacing:-.03em;color:#f0f0f8;margin-bottom:8px}
.sc-sub{font-size:15px;color:#f87171;font-weight:500;margin-bottom:28px}
.sc-intro{background:#0f0f1a;border:1px solid rgba(248,113,113,.15);border-radius:14px;padding:22px 24px;margin-bottom:32px}
.sc-intro-p1{font-size:14px;color:#9ca3af;line-height:1.8;margin-bottom:8px}
.sc-intro-p2{font-size:14px;color:#ef4444;font-weight:500;line-height:1.7}
.sc-block{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:20px 22px;margin-bottom:14px}
.sc-block-signal{border-color:rgba(251,191,36,.15)}
.sc-block-exercise{border-color:rgba(139,92,246,.15);background:#0f0f1a}
.sc-block-title{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.sc-list{list-style:none;display:flex;flex-direction:column;gap:8px}
.sc-list li{font-size:13px;color:#9ca3af;padding-left:16px;position:relative;line-height:1.7}
.sc-list-cost li::before{content:'—';position:absolute;left:0;color:rgba(248,113,113,.5);font-size:11px;top:3px}
.sc-list-why li::before{content:'·';position:absolute;left:2px;color:#4b5563;font-size:16px;top:0}
.sc-list-signal li::before{content:'⚠';position:absolute;left:-2px;color:rgba(251,191,36,.5);font-size:10px;top:3px}
.sc-list-ex li{color:#a78bfa;font-style:italic}
.sc-list-ex li::before{content:'→';position:absolute;left:0;color:rgba(139,92,246,.4);font-size:11px;top:3px}
.sc-list-guard li::before{content:'✓';position:absolute;left:0;color:rgba(52,211,153,.5);font-size:11px;top:3px}
.sc-nav{display:flex;gap:12px;margin-top:36px;flex-wrap:wrap}
.sc-prev{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;padding:9px 18px;border:1px solid rgba(255,255,255,.1);border-radius:9px;transition:all .18s}.sc-prev:hover{color:#d1d5db;border-color:rgba(255,255,255,.2)}
.sc-next{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#34d399;text-decoration:none;padding:9px 18px;border:1px solid rgba(52,211,153,.3);border-radius:9px;background:rgba(52,211,153,.06);transition:all .18s}.sc-next:hover{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.5)}
`;

