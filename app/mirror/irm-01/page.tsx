// app/mirror/irm-01/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function IRM01Page() {
  const lang = (await getLang()) as "zh"|"en"|"de";

  const T = {
    zh: {
      back: "← Mirror",
      badge: "IRM-01 · 认知驱动力诊断",
      title: "你在决策时，\n真正在保护什么？",
      subtitle: "每个决策背后，都有一个主导的内在驱动力。大多数人从来没有看见过它。",
      what_title: "这个诊断做什么",
      what_body: "IRM-01 不是性格测试。它是认知工程的第一步——通过12个场景化问题，识别你的决策驱动力类型、压力下的变形模式，以及你对自己驱动力的认知准确度。",
      groups: [
        { n:"01", title:"触发场景", desc:"激活真实的决策记忆，建立具体情境" },
        { n:"02", title:"驱动力探测", desc:"从正反两个方向定位驱动力核心" },
        { n:"03", title:"压力测试", desc:"识别驱动力在压力下的变化模式" },
        { n:"04", title:"意识校准", desc:"对比自我评估与实际答案，显性化盲区" },
      ],
      output_title: "完成后你会看见",
      outputs: [
        "驱动力类型图谱（结构性 / 损失厌恶 / 机会性 / 关系性）",
        "压力变形报告（你在压力下最容易出现什么模式）",
        "意识清晰度（你对自己驱动力的认知有多准确）",
        "导向路径（推荐进入哪个 Sandbox 模块或 C³R）",
      ],
      time: "约 8–12 分钟",
      note: "没有对错之分。驱动力不是弱点——它是可以被工程化的信号。",
      cta: "开始诊断 →",
      irm09: "直接分析决策结构 →",
    },
    en: {
      back: "← Mirror",
      badge: "IRM-01 · Cognitive Driver Diagnosis",
      title: "When you make decisions,\nwhat are you really protecting?",
      subtitle: "Behind every decision is a dominant internal driver. Most people have never seen it.",
      what_title: "What this diagnosis does",
      what_body: "IRM-01 is not a personality test. It is the first step of cognitive engineering — through 12 scenario-based questions, it identifies your decision driver type, your deformation patterns under pressure, and how accurately you understand your own drivers.",
      groups: [
        { n:"01", title:"Trigger scenario", desc:"Activate real decision memories, establish concrete context" },
        { n:"02", title:"Driver detection", desc:"Locate the driver core from two directions" },
        { n:"03", title:"Pressure test", desc:"Identify how drivers change under pressure" },
        { n:"04", title:"Awareness calibration", desc:"Compare self-assessment with actual answers, surface blind spots" },
      ],
      output_title: "What you will see after completion",
      outputs: [
        "Driver type profile (Structural / Loss aversion / Opportunistic / Relational)",
        "Pressure deformation report (what patterns emerge under pressure)",
        "Awareness clarity (how accurately you understand your own drivers)",
        "Guidance path (recommended Sandbox module or C³R entry)",
      ],
      time: "Approx. 8–12 minutes",
      note: "There are no right or wrong answers. Drivers are not weaknesses — they are signals that can be engineered.",
      cta: "Start diagnosis →",
      irm09: "Go directly to decision structure analysis →",
    },
    de: {
      back: "← Mirror",
      badge: "IRM-01 · Kognitive Treiber-Diagnose",
      title: "Was schützen Sie wirklich,\nwenn Sie Entscheidungen treffen?",
      subtitle: "Hinter jeder Entscheidung steckt ein dominanter innerer Treiber. Die meisten Menschen haben ihn nie gesehen.",
      what_title: "Was diese Diagnose tut",
      what_body: "IRM-01 ist kein Persönlichkeitstest. Es ist der erste Schritt der kognitiven Ingenieurtechnik — durch 12 szenariobasierte Fragen identifiziert es Ihren Entscheidungstreiber-Typ, Ihre Deformationsmuster unter Druck und wie genau Sie Ihre eigenen Treiber verstehen.",
      groups: [
        { n:"01", title:"Auslöseszenario", desc:"Echte Entscheidungserinnerungen aktivieren, konkreten Kontext herstellen" },
        { n:"02", title:"Treiber-Erkennung", desc:"Den Treiber-Kern aus zwei Richtungen lokalisieren" },
        { n:"03", title:"Drucktest", desc:"Identifizieren wie Treiber sich unter Druck verändern" },
        { n:"04", title:"Bewusstseinskalibrierung", desc:"Selbsteinschätzung mit tatsächlichen Antworten vergleichen" },
      ],
      output_title: "Was Sie nach Abschluss sehen werden",
      outputs: [
        "Treiber-Typ-Profil (Strukturell / Verlustaversion / Opportunistisch / Relational)",
        "Druckdeformationsbericht (welche Muster unter Druck entstehen)",
        "Bewusstseinsklarheit (wie genau Sie Ihre eigenen Treiber verstehen)",
        "Führungspfad (empfohlenes Sandbox-Modul oder C³R-Einstieg)",
      ],
      time: "Ca. 8–12 Minuten",
      note: "Es gibt keine richtigen oder falschen Antworten. Treiber sind keine Schwächen — sie sind Signale, die ingenieurmäßig bearbeitet werden können.",
      cta: "Diagnose starten →",
      irm09: "Direkt zur Entscheidungsstrukturanalyse →",
    },
  };

  const t = T[lang];

  return (
    <>
      <style>{CSS}</style>
      <div className="i1-root">
        <div className="i1-inner">
          <Link href="/mirror" className="i1-back">{t.back}</Link>

          <div className="i1-header">
            <div className="i1-badge">{t.badge}</div>
            <h1 className="i1-title">{t.title}</h1>
            <p className="i1-subtitle">{t.subtitle}</p>
          </div>

          <div className="i1-what">
            <h2 className="i1-what-title">{t.what_title}</h2>
            <p className="i1-what-body">{t.what_body}</p>
          </div>

          <div className="i1-groups">
            {t.groups.map(g => (
              <div key={g.n} className="i1-group">
                <div className="i1-group-n">{g.n}</div>
                <div>
                  <div className="i1-group-title">{g.title}</div>
                  <div className="i1-group-desc">{g.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="i1-output">
            <h2 className="i1-output-title">{t.output_title}</h2>
            {t.outputs.map((o, i) => (
              <div key={i} className="i1-output-item">
                <span className="i1-output-dot">→</span>
                <span>{o}</span>
              </div>
            ))}
          </div>

          <div className="i1-meta">
            <span className="i1-time">⏱ {t.time}</span>
            <p className="i1-note">{t.note}</p>
          </div>

          <div className="i1-actions">
            <Link href="/mirror/irm-01/check" className="i1-cta">{t.cta}</Link>
            <Link href="/gen-invest/irm/irm-09" className="i1-secondary">{t.irm09}</Link>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.i1-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.i1-inner{max-width:680px;margin:0 auto}
.i1-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.i1-back:hover{color:#f0f0f8}
.i1-header{margin-bottom:40px;padding-bottom:32px;border-bottom:1px solid rgba(255,255,255,.07)}
.i1-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#60a5fa;margin-bottom:14px}
.i1-title{font-family:'Syne',sans-serif;font-size:clamp(26px,4vw,40px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:14px;line-height:1.2;white-space:pre-line}
.i1-subtitle{font-size:15px;color:#9ca3af;line-height:1.75}
.i1-what{margin-bottom:32px}
.i1-what-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#f0f0f8;margin-bottom:10px;letter-spacing:.04em}
.i1-what-body{font-size:13px;color:#9ca3af;line-height:1.85}
.i1-groups{display:flex;flex-direction:column;gap:10px;margin-bottom:32px}
.i1-group{background:#111118;border:1px solid rgba(96,165,250,.15);border-radius:12px;padding:14px 18px;display:flex;gap:14px;align-items:flex-start}
.i1-group-n{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#60a5fa;letter-spacing:.1em;flex-shrink:0;margin-top:1px}
.i1-group-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.i1-group-desc{font-size:12px;color:#6b7280;line-height:1.6}
.i1-output{background:#0e0e16;border:1px solid rgba(96,165,250,.1);border-radius:14px;padding:20px;margin-bottom:24px}
.i1-output-title{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#60a5fa;letter-spacing:.1em;text-transform:uppercase;margin-bottom:14px}
.i1-output-item{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px;font-size:13px;color:#d1d5db;line-height:1.65}
.i1-output-dot{color:#60a5fa;flex-shrink:0;font-weight:700}
.i1-meta{margin-bottom:28px}
.i1-time{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#6b7280;letter-spacing:.08em;display:block;margin-bottom:8px}
.i1-note{font-size:12px;color:#4b5563;line-height:1.7;font-style:italic}
.i1-actions{display:flex;flex-direction:column;gap:10px}
.i1-cta{font-family:'Syne',sans-serif;font-size:14px;font-weight:800;color:#09090f;background:#60a5fa;text-decoration:none;padding:14px 28px;border-radius:12px;text-align:center;display:block;letter-spacing:.04em}
.i1-cta:hover{background:#93c5fd}
.i1-secondary{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;text-align:center;display:block}
.i1-secondary:hover{color:#f0f0f8;border-color:rgba(255,255,255,.2)}
`;
