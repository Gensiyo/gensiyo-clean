// app/learn/foundations/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function FoundationsPage() {
  const lang = (await getLang()) as "zh"|"en"|"de";

  const T = {
    zh: {
      back:"← 学习中心", badge:"Learn · 基础",
      title:"决策的底层逻辑",
      subtitle:"不可逆选择前的最低可用结构。",
      tagline:"不可逆伤害不是'结果不好'。它是那种无法通过道歉、努力或时间来修复的损失。",
      concepts: [
        {
          id:"F-01", color:"#f87171",
          title:"不可逆伤害",
          body:"不可逆伤害的例子：一条未来路径被永久关闭、退出选项被移除、尊严被转化为永久记录、家庭稳定性被破坏且无法复位。",
          why:"为什么会被低估：人们依赖意图（'我们是善意的'）、平均值（'多数人没事'）、幸存者（'你看赢家'）、速度（'必须马上行动'）。而不可逆性不吃这一套。",
          rule:"当下行风险不可逆时，决策阈值必须上调。",
          href:"/learn/foundations/irreversible-harm",
          link:"深入阅读 →",
        },
        {
          id:"F-02", color:"#60a5fa",
          title:"甄别 · Triage",
          body:"并非所有问题都值得介入。甄别是一种决策纪律：这个问题是否真实存在？是否真的需要我介入？代价是否可以承受？",
          why:"没有甄别：注意力被消耗、道德压力取代理性、紧迫感压倒判断。",
          rule:"在行动之前，先问一句：如果我什么都不做，真正会发生什么？有时，克制才是最理性的选择。",
          href:"/learn/decision-making-basics/triage",
          link:"深入阅读 →",
        },
        {
          id:"F-03", color:"#34d399",
          title:"退出 · Exit",
          body:"任何参与都应该有退出机制。退出意味着保持可逆性：知道何时离开、识别沉没成本陷阱、不对失败路径保持忠诚。",
          why:"没有退出的不可逆承诺，会把错误变成灾难。好的决策不是必须终身捍卫的决定，而是仍然可以离开的选择。",
          rule:"在承诺之前，先确认退出路径是否存在。",
          href:"/learn/decision-making-basics/exit",
          link:"深入阅读 →",
        },
      ],
      connections: [
        { title:"Method · C³R", desc:"C³R 的 Repairability 关卡直接来自这里：退出路径必须在决策前就已存在。", href:"/method/c3r", color:"#c8a96e", link:"进入 C³R →" },
        { title:"IRM-09", desc:"IRM-09 的可逆性（Reversibility）和锁定风险（Lock-in Risk）是不可逆性的量化版本。", href:"/gen-invest/irm/irm-09", color:"#a78bfa", link:"进入 IRM-09 →" },
        { title:"Mirror", desc:"Mirror 评估你现在的认知状态——甄别的前提是状态稳定，而不是被压力驱动。", href:"/mirror", color:"#60a5fa", link:"进入 Mirror →" },
      ],
    },
    en: {
      back:"← Learning Centre", badge:"Learn · Foundations",
      title:"The Underlying Logic of Decisions",
      subtitle:"The minimum viable structure before irreversible choices.",
      tagline:"Irreversible harm is not 'a bad outcome'. It is the kind of loss that cannot be repaired through apology, effort, or time.",
      concepts: [
        {
          id:"F-01", color:"#f87171",
          title:"Irreversible Harm",
          body:"Examples: a future path permanently closed, exit options removed, dignity converted to permanent record, family stability disrupted beyond recovery.",
          why:"Why it gets underestimated: people rely on intent ('we meant well'), averages ('most people are fine'), survivors ('look at the winners'), speed ('we must act now'). Irreversibility ignores all of these.",
          rule:"When downside risk is irreversible, the decision threshold must be raised.",
          href:"/learn/foundations/irreversible-harm",
          link:"Read more →",
        },
        {
          id:"F-02", color:"#60a5fa",
          title:"Triage",
          body:"Not all problems are worth intervening in. Triage is a decision discipline: does this problem actually exist? Is my intervention truly needed? Is the cost bearable?",
          why:"Without triage: attention is consumed, moral pressure replaces rationality, urgency overrides judgement.",
          rule:"Before acting, ask: if I do nothing, what will actually happen? Sometimes restraint is the most rational choice.",
          href:"/learn/decision-making-basics/triage",
          link:"Read more →",
        },
        {
          id:"F-03", color:"#34d399",
          title:"Exit",
          body:"Any participation should have an exit mechanism. Exit means maintaining reversibility: knowing when to leave, recognising sunk cost traps, not remaining loyal to failing paths.",
          why:"Irreversible commitment without exit converts mistakes into disasters.",
          rule:"Before committing, confirm that an exit path exists.",
          href:"/learn/decision-making-basics/exit",
          link:"Read more →",
        },
      ],
      connections: [
        { title:"Method · C³R", desc:"C³R's Repairability checkpoint comes directly from here: exit paths must exist before the decision.", href:"/method/c3r", color:"#c8a96e", link:"Go to C³R →" },
        { title:"IRM-09", desc:"IRM-09's Reversibility and Lock-in Risk scores are the quantified version of irreversibility.", href:"/gen-invest/irm/irm-09", color:"#a78bfa", link:"Go to IRM-09 →" },
        { title:"Mirror", desc:"Mirror assesses your current cognitive state — triage requires stable state, not pressure-driven reaction.", href:"/mirror", color:"#60a5fa", link:"Go to Mirror →" },
      ],
    },
    de: {
      back:"← Lernzentrum", badge:"Learn · Grundlagen",
      title:"Die zugrundeliegende Logik von Entscheidungen",
      subtitle:"Die minimale tragfähige Struktur vor irreversiblen Entscheidungen.",
      tagline:"Irreversibler Schaden ist kein 'schlechtes Ergebnis'. Es ist der Verlust, der nicht durch Entschuldigung, Anstrengung oder Zeit repariert werden kann.",
      concepts: [
        {
          id:"F-01", color:"#f87171",
          title:"Irreversibler Schaden",
          body:"Beispiele: Ein zukünftiger Pfad dauerhaft geschlossen, Ausstiegsoptionen entfernt, Würde in dauerhaftes Protokoll umgewandelt.",
          why:"Warum es unterschätzt wird: Menschen verlassen sich auf Absicht, Durchschnitte, Überlebende, Geschwindigkeit. Irreversibilität ignoriert all das.",
          rule:"Wenn das Abwärtsrisiko irreversibel ist, muss die Entscheidungsschwelle erhöht werden.",
          href:"/learn/foundations/irreversible-harm",
          link:"Mehr lesen →",
        },
        {
          id:"F-02", color:"#60a5fa",
          title:"Triage",
          body:"Nicht alle Probleme sind es wert einzugreifen. Triage ist eine Entscheidungsdisziplin.",
          why:"Ohne Triage: Aufmerksamkeit wird verbraucht, moralischer Druck ersetzt Rationalität.",
          rule:"Vor dem Handeln fragen: Was passiert wirklich, wenn ich nichts tue?",
          href:"/learn/decision-making-basics/triage",
          link:"Mehr lesen →",
        },
        {
          id:"F-03", color:"#34d399",
          title:"Exit",
          body:"Jede Beteiligung sollte einen Ausstiegsmechanismus haben.",
          why:"Irreversibles Commitment ohne Ausstieg verwandelt Fehler in Katastrophen.",
          rule:"Vor dem Commitment bestätigen, dass ein Ausstiegspfad existiert.",
          href:"/learn/decision-making-basics/exit",
          link:"Mehr lesen →",
        },
      ],
      connections: [
        { title:"Method · C³R", desc:"C³Rs Repairability-Checkpoint kommt direkt von hier.", href:"/method/c3r", color:"#c8a96e", link:"Zu C³R →" },
        { title:"IRM-09", desc:"IRM-09s Umkehrbarkeit und Lock-in-Risiko sind die quantifizierte Version von Irreversibilität.", href:"/gen-invest/irm/irm-09", color:"#a78bfa", link:"Zu IRM-09 →" },
        { title:"Mirror", desc:"Mirror bewertet deinen aktuellen kognitiven Zustand.", href:"/mirror", color:"#60a5fa", link:"Zu Mirror →" },
      ],
    },
  };

  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="fo-root">
        <div className="fo-inner">
          <Link href="/learn" className="fo-back">{t.back}</Link>

          <div className="fo-header">
            <div className="fo-badge">{t.badge}</div>
            <h1 className="fo-title">{t.title}</h1>
            <p className="fo-subtitle">{t.subtitle}</p>
            <blockquote className="fo-tagline">{t.tagline}</blockquote>
          </div>

          <div className="fo-concepts">
            {t.concepts.map(c => (
              <div key={c.id} className="fo-concept" style={{ borderColor: c.color + "33" }}>
                <div className="fo-concept-head">
                  <span className="fo-concept-id" style={{ color: c.color }}>{c.id}</span>
                  <h2 className="fo-concept-title" style={{ color: c.color }}>{c.title}</h2>
                </div>
                <p className="fo-concept-body">{c.body}</p>
                <div className="fo-why">
                  <p className="fo-why-text">{c.why}</p>
                </div>
                <div className="fo-rule" style={{ borderColor: c.color + "44", background: c.color + "08" }}>
                  <span className="fo-rule-text">{c.rule}</span>
                </div>
                <Link href={c.href} className="fo-concept-link" style={{ color: c.color }}>{c.link}</Link>
              </div>
            ))}
          </div>

          <div className="fo-section-label">
            {lang === "zh" ? "与系统的连接" : lang === "de" ? "Verbindungen zum System" : "Connections to the system"}
          </div>
          <div className="fo-connections">
            {t.connections.map((conn, i) => (
              <Link key={i} href={conn.href} className="fo-conn-card" style={{ borderColor: conn.color + "33" }}>
                <div className="fo-conn-title" style={{ color: conn.color }}>{conn.title}</div>
                <p className="fo-conn-desc">{conn.desc}</p>
                <div className="fo-conn-link" style={{ color: conn.color }}>{conn.link}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.fo-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.fo-inner{max-width:720px;margin:0 auto}
.fo-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.fo-back:hover{color:#f0f0f8}
.fo-header{margin-bottom:40px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.07)}
.fo-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#f87171;margin-bottom:14px}
.fo-title{font-family:'Syne',sans-serif;font-size:clamp(26px,4vw,40px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:10px;line-height:1.15}
.fo-subtitle{font-size:15px;color:#9ca3af;margin-bottom:16px}
.fo-tagline{font-size:14px;color:#d1d5db;line-height:1.8;font-style:italic;border-left:3px solid #f87171;padding-left:16px}
.fo-concepts{display:flex;flex-direction:column;gap:16px;margin-bottom:40px}
.fo-concept{background:#111118;border:1px solid;border-radius:14px;padding:22px}
.fo-concept-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.fo-concept-id{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em}
.fo-concept-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800}
.fo-concept-body{font-size:13px;color:#d1d5db;line-height:1.85;margin-bottom:12px}
.fo-why{background:#0a0a12;border-radius:8px;padding:12px 14px;margin-bottom:12px}
.fo-why-text{font-size:12.5px;color:#6b7280;line-height:1.75}
.fo-rule{border:1px solid;border-radius:8px;padding:10px 14px;margin-bottom:14px}
.fo-rule-text{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#f0f0f8}
.fo-concept-link{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;text-decoration:none}
.fo-section-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-bottom:14px}
.fo-connections{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.fo-conn-card{background:#111118;border:1px solid;border-radius:12px;padding:16px;text-decoration:none;display:block;transition:border-color .15s}
.fo-conn-card:hover{border-color:rgba(255,255,255,.2)}
.fo-conn-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;margin-bottom:7px}
.fo-conn-desc{font-size:11.5px;color:#6b7280;line-height:1.65;margin-bottom:10px}
.fo-conn-link{font-family:'Syne',sans-serif;font-size:11px;font-weight:700}
`;
