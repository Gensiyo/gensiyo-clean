// app/mirror/irm-04/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function IRM04Page() {
  const lang = (await getLang()) as "zh"|"en"|"de";
  const T = {
    zh: {
      back:"← Mirror", badge:"IRM-04 · 判断决策模式",
      title:"你在不确定性中，\n如何最终行动？",
      subtitle:"IRM-04 是前三个模块的综合输出——你的驱动力、知识框架和信息处理方式，最终如何转化为决策和行动。",
      what_title:"这个诊断做什么",
      what_body:"IRM-04 识别你的行动触发机制、风险感知结构、不确定性下的行动策略，以及你从每次决策中学习的方式。这是认知操作系统的输出层。",
      connection:"四模块整合：IRM-01（驱动力）→ IRM-02（知识框架）→ IRM-03（信息处理）→ IRM-04（决策输出）。完成后你将第一次看见自己完整的认知操作系统。",
      groups:[
        { n:"01", title:"行动触发机制", desc:"识别什么条件下你觉得可以行动" },
        { n:"02", title:"风险感知结构", desc:"识别你对不同类型风险的感知和处理方式" },
        { n:"03", title:"不确定性下的行动策略", desc:"识别在信息不完整时的判断和推进方式" },
        { n:"04", title:"决策后校准", desc:"识别反馈整合能力和归因模式" },
      ],
      output_title:"完成后你会看见",
      outputs:[
        "决策风格图谱（行动触发类型 / 风险感知结构 / 不确定性耐受指数）",
        "动态调整能力（执行中整合新信息的能力）",
        "归因模式报告（结果不好时你的第一反应）",
        "四模块完整认知图谱（驱动层→资源层→加工层→输出层）",
      ],
      time:"约 10–14 分钟",
      note:"这不是测试你是否做出好的决策——而是看见你的决策系统如何运作。系统可见，才能被工程化地改善。",
      cta:"开始诊断 →", prev:"← 回顾 IRM-03",
    },
    en: {
      back:"← Mirror", badge:"IRM-04 · Judgment and Decision Pattern",
      title:"In uncertainty,\nhow do you ultimately act?",
      subtitle:"IRM-04 is the integrated output of the first three modules — how your drivers, knowledge framework and information processing ultimately translate into decisions and actions.",
      what_title:"What this diagnosis does",
      what_body:"IRM-04 identifies your action trigger mechanisms, risk perception structure, action strategies under uncertainty, and how you learn from each decision. This is the output layer of the cognitive operating system.",
      connection:"Four-module integration: IRM-01 (drivers) → IRM-02 (knowledge framework) → IRM-03 (information processing) → IRM-04 (decision output). After completion you will see your complete cognitive operating system for the first time.",
      groups:[
        { n:"01", title:"Action trigger mechanisms", desc:"Identify what conditions make you feel ready to act" },
        { n:"02", title:"Risk perception structure", desc:"Identify how you perceive and handle different types of risk" },
        { n:"03", title:"Action strategies under uncertainty", desc:"Identify judgment and progress strategies when information is incomplete" },
        { n:"04", title:"Post-decision calibration", desc:"Identify feedback integration ability and attribution patterns" },
      ],
      output_title:"What you will see after completion",
      outputs:[
        "Decision style profile (action trigger type / risk perception structure / uncertainty tolerance)",
        "Dynamic adjustment ability (ability to integrate new information during execution)",
        "Attribution pattern report (your first reaction when results are poor)",
        "Complete four-module cognitive profile (driver → resource → processing → output layers)",
      ],
      time:"Approx. 10–14 minutes",
      note:"This does not test whether you make good decisions — it reveals how your decision system operates. A visible system can be engineered to improve.",
      cta:"Start diagnosis →", prev:"← Review IRM-03",
    },
    de: {
      back:"← Mirror", badge:"IRM-04 · Urteils- und Entscheidungsmuster",
      title:"In Unsicherheit —\nwie handeln Sie letztendlich?",
      subtitle:"IRM-04 ist der integrierte Output der ersten drei Module — wie Ihre Treiber, Ihr Wissensrahmen und Ihre Informationsverarbeitung sich letztendlich in Entscheidungen und Handlungen übersetzen.",
      what_title:"Was diese Diagnose tut",
      what_body:"IRM-04 identifiziert Ihre Handlungsauslösemechanismen, Risikowahrnehmungsstruktur, Handlungsstrategien unter Unsicherheit und wie Sie aus jeder Entscheidung lernen.",
      connection:"Vier-Modul-Integration: IRM-01 (Treiber) → IRM-02 (Wissensrahmen) → IRM-03 (Informationsverarbeitung) → IRM-04 (Entscheidungsoutput).",
      groups:[
        { n:"01", title:"Handlungsauslösemechanismen", desc:"Identifizieren was Sie bereit macht zu handeln" },
        { n:"02", title:"Risikowahrnehmungsstruktur", desc:"Identifizieren wie Sie verschiedene Risikoarten wahrnehmen" },
        { n:"03", title:"Handlungsstrategien unter Unsicherheit", desc:"Urteil und Fortschrittsstrategien bei unvollständigen Informationen" },
        { n:"04", title:"Kalibrierung nach Entscheidungen", desc:"Feedback-Integrationsfähigkeit und Attributionsmuster" },
      ],
      output_title:"Was Sie nach Abschluss sehen werden",
      outputs:[
        "Entscheidungsstil-Profil (Handlungsauslösertyp / Risikowahrnehmung / Unsicherheitstoleranz)",
        "Dynamische Anpassungsfähigkeit",
        "Attributionsmusterbericht",
        "Vollständiges Vier-Modul kognitives Profil",
      ],
      time:"Ca. 10–14 Minuten",
      note:"Dies testet nicht ob Sie gute Entscheidungen treffen — es zeigt wie Ihr Entscheidungssystem funktioniert.",
      cta:"Diagnose starten →", prev:"← IRM-03 überprüfen",
    },
  };
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="i4-root">
        <div className="i4-inner">
          <Link href="/mirror" className="i4-back">{t.back}</Link>
          <div className="i4-header">
            <div className="i4-badge">{t.badge}</div>
            <h1 className="i4-title">{t.title}</h1>
            <p className="i4-subtitle">{t.subtitle}</p>
          </div>
          <div className="i4-connection"><span className="i4-icon">◆</span><span>{t.connection}</span></div>
          <div className="i4-what">
            <h2 className="i4-what-title">{t.what_title}</h2>
            <p className="i4-what-body">{t.what_body}</p>
          </div>
          <div className="i4-groups">
            {t.groups.map(g=>(
              <div key={g.n} className="i4-group">
                <div className="i4-gn">{g.n}</div>
                <div><div className="i4-gtitle">{g.title}</div><div className="i4-gdesc">{g.desc}</div></div>
              </div>
            ))}
          </div>
          <div className="i4-output">
            <div className="i4-otitle">{t.output_title}</div>
            {t.outputs.map((o,i)=><div key={i} className="i4-oitem"><span className="i4-odot">→</span><span>{o}</span></div>)}
          </div>
          <div className="i4-meta">
            <span className="i4-time">⏱ {t.time}</span>
            <p className="i4-note">{t.note}</p>
          </div>
          <div className="i4-actions">
            <Link href="/mirror/irm-04/check" className="i4-cta">{t.cta}</Link>
            <Link href="/mirror/irm-03/result" className="i4-secondary">{t.prev}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.i4-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.i4-inner{max-width:680px;margin:0 auto}
.i4-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.i4-back:hover{color:#f0f0f8}
.i4-header{margin-bottom:28px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.07)}
.i4-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c8a96e;margin-bottom:14px}
.i4-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,38px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:14px;line-height:1.2;white-space:pre-line}
.i4-subtitle{font-size:15px;color:#9ca3af;line-height:1.75}
.i4-connection{background:rgba(200,169,110,.06);border:1px solid rgba(200,169,110,.2);border-radius:10px;padding:12px 16px;margin-bottom:24px;font-size:12px;color:#d4b896;line-height:1.7;display:flex;gap:10px}
.i4-icon{color:#c8a96e;font-weight:700;flex-shrink:0}
.i4-what{margin-bottom:28px}
.i4-what-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#f0f0f8;margin-bottom:10px}
.i4-what-body{font-size:13px;color:#9ca3af;line-height:1.85}
.i4-groups{display:flex;flex-direction:column;gap:10px;margin-bottom:28px}
.i4-group{background:#111118;border:1px solid rgba(200,169,110,.1);border-radius:12px;padding:14px 18px;display:flex;gap:14px}
.i4-gn{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#c8a96e;letter-spacing:.1em;flex-shrink:0;margin-top:1px}
.i4-gtitle{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.i4-gdesc{font-size:12px;color:#6b7280;line-height:1.6}
.i4-output{background:#0e0e16;border:1px solid rgba(200,169,110,.1);border-radius:14px;padding:20px;margin-bottom:24px}
.i4-otitle{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#c8a96e;letter-spacing:.1em;text-transform:uppercase;margin-bottom:14px}
.i4-oitem{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px;font-size:13px;color:#d1d5db;line-height:1.65}
.i4-odot{color:#c8a96e;flex-shrink:0;font-weight:700}
.i4-meta{margin-bottom:28px}
.i4-time{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#6b7280;letter-spacing:.08em;display:block;margin-bottom:8px}
.i4-note{font-size:12px;color:#4b5563;line-height:1.7;font-style:italic}
.i4-actions{display:flex;flex-direction:column;gap:10px}
.i4-cta{font-family:'Syne',sans-serif;font-size:14px;font-weight:800;color:#09090f;background:#c8a96e;text-decoration:none;padding:14px 28px;border-radius:12px;text-align:center;display:block}
.i4-cta:hover{background:#d4b896}
.i4-secondary{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;text-align:center;display:block}
`;
