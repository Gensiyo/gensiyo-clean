// app/mirror/irm-03/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

export default async function IRM03Page() {
  const lang = (await getLang()) as "zh"|"en"|"de";
  const T = {
    zh: {
      back:"← Mirror", badge:"IRM-03 · 信息处理盲区",
      title:"你如何过滤和整合\n你看见的信息？",
      subtitle:"每个人的大脑都在系统性地过滤信息。问题不是你是否有偏差，而是你的偏差在哪里。",
      what_title:"这个诊断做什么",
      what_body:"IRM-03 识别你的信息类型偏好、系统性认知偏误风险，以及你在不确定性下的信息整合策略。这是理解你的判断输入质量的关键一步。",
      connection:"与 IRM-01+02 的连接：你的驱动力影响你过滤哪些信息；你的知识框架决定你如何解读它。IRM-03 是两者作用下的信息处理结果。",
      groups:[
        { n:"01", title:"信息偏好识别", desc:"识别你系统性信任和忽略的信息类型" },
        { n:"02", title:"认知偏误探测", desc:"识别系统性信息处理偏差（确认偏误、可得性偏误）" },
        { n:"03", title:"信息整合能力", desc:"识别如何在复杂信息环境中建立判断" },
        { n:"04", title:"元信息意识", desc:"识别你对自己信息处理过程的觉察程度" },
      ],
      output_title:"完成后你会看见",
      outputs:[
        "信息偏好图谱（数据型 / 逻辑型 / 经验型 / 直觉型 / 权威型）",
        "偏误风险报告（确认偏误、可得性偏误、框架效应的风险程度）",
        "信息整合策略类型（主框架型 / 并列型 / 分类型 / 矛盾核心型）",
        "信息需求阈值（你需要多少信息才能行动）",
      ],
      time:"约 10–14 分钟",
      note:"信息处理偏差不是认知弱点——它是进化出来的效率机制。识别它，才能在高风险决策中主动校正。",
      cta:"开始诊断 →", prev:"← 回顾 IRM-02",
    },
    en: {
      back:"← Mirror", badge:"IRM-03 · Information Processing Blind Spots",
      title:"How do you filter and integrate\nthe information you see?",
      subtitle:"Every brain systematically filters information. The question is not whether you have biases — but where they are.",
      what_title:"What this diagnosis does",
      what_body:"IRM-03 identifies your information type preferences, systemic cognitive bias risks, and your information integration strategy under uncertainty. This is a critical step in understanding the input quality of your judgments.",
      connection:"Connection to IRM-01+02: your drivers influence which information you filter; your knowledge framework determines how you interpret it. IRM-03 is the information processing result under both influences.",
      groups:[
        { n:"01", title:"Information preference identification", desc:"Identify information types you systematically trust and overlook" },
        { n:"02", title:"Cognitive bias detection", desc:"Identify systemic processing biases (confirmation bias, availability bias)" },
        { n:"03", title:"Information integration ability", desc:"Identify how you build judgment in complex information environments" },
        { n:"04", title:"Meta-information awareness", desc:"Identify how aware you are of your own information processing" },
      ],
      output_title:"What you will see after completion",
      outputs:[
        "Information preference profile (data / logic / experience / intuition / authority)",
        "Bias risk report (confirmation bias, availability bias, framing effect risk levels)",
        "Information integration strategy type (main-framework / parallel / categorised / contradiction-core)",
        "Information need threshold (how much information you need before acting)",
      ],
      time:"Approx. 10–14 minutes",
      note:"Information processing biases are not cognitive weaknesses — they are efficiency mechanisms shaped by evolution. Identifying them enables active correction in high-stakes decisions.",
      cta:"Start diagnosis →", prev:"← Review IRM-02",
    },
    de: {
      back:"← Mirror", badge:"IRM-03 · Informationsverarbeitungs-Blindflecken",
      title:"Wie filtern und integrieren Sie\ndie Informationen die Sie sehen?",
      subtitle:"Jedes Gehirn filtert Informationen systematisch. Die Frage ist nicht ob Sie Verzerrungen haben — sondern wo sie sind.",
      what_title:"Was diese Diagnose tut",
      what_body:"IRM-03 identifiziert Ihre Informationstyp-Präferenzen, systemische kognitive Verzerrungsrisiken und Ihre Informationsintegrationsstrategie unter Unsicherheit.",
      connection:"Verbindung zu IRM-01+02: Ihre Treiber beeinflussen welche Informationen Sie filtern; Ihr Wissensrahmen bestimmt wie Sie sie interpretieren.",
      groups:[
        { n:"01", title:"Informationspräferenz-Identifikation", desc:"Informationstypen identifizieren die Sie systematisch vertrauen und übersehen" },
        { n:"02", title:"Kognitive Verzerrungserkennung", desc:"Systemische Verarbeitungsverzerrungen identifizieren" },
        { n:"03", title:"Informationsintegrationsfähigkeit", desc:"Identifizieren wie Sie in komplexen Informationsumgebungen urteilen" },
        { n:"04", title:"Meta-Informationsbewusstsein", desc:"Bewusstsein über den eigenen Informationsverarbeitungsprozess" },
      ],
      output_title:"Was Sie nach Abschluss sehen werden",
      outputs:[
        "Informationspräferenz-Profil (Daten / Logik / Erfahrung / Intuition / Autorität)",
        "Verzerrungsrisikobericht (Bestätigungsverzerrung, Verfügbarkeitsheuristik)",
        "Informationsintegrationsstrategietyp",
        "Informationsbedarfsschwelle",
      ],
      time:"Ca. 10–14 Minuten",
      note:"Informationsverarbeitungsverzerrungen sind keine kognitiven Schwächen — sie sind evolutionäre Effizienz-Mechanismen.",
      cta:"Diagnose starten →", prev:"← IRM-02 überprüfen",
    },
  };
  const t = T[lang];
  return (
    <>
      <style>{CSS}</style>
      <div className="i3-root">
        <div className="i3-inner">
          <Link href="/mirror" className="i3-back">{t.back}</Link>
          <div className="i3-header">
            <div className="i3-badge">{t.badge}</div>
            <h1 className="i3-title">{t.title}</h1>
            <p className="i3-subtitle">{t.subtitle}</p>
          </div>
          <div className="i3-connection"><span className="i3-icon">↔</span><span>{t.connection}</span></div>
          <div className="i3-what">
            <h2 className="i3-what-title">{t.what_title}</h2>
            <p className="i3-what-body">{t.what_body}</p>
          </div>
          <div className="i3-groups">
            {t.groups.map(g => (
              <div key={g.n} className="i3-group">
                <div className="i3-gn">{g.n}</div>
                <div><div className="i3-gtitle">{g.title}</div><div className="i3-gdesc">{g.desc}</div></div>
              </div>
            ))}
          </div>
          <div className="i3-output">
            <div className="i3-otitle">{t.output_title}</div>
            {t.outputs.map((o,i) => <div key={i} className="i3-oitem"><span className="i3-odot">→</span><span>{o}</span></div>)}
          </div>
          <div className="i3-meta">
            <span className="i3-time">⏱ {t.time}</span>
            <p className="i3-note">{t.note}</p>
          </div>
          <div className="i3-actions">
            <Link href="/mirror/irm-03/check" className="i3-cta">{t.cta}</Link>
            <Link href="/mirror/irm-02/result" className="i3-secondary">{t.prev}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.i3-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.i3-inner{max-width:680px;margin:0 auto}
.i3-back{font-size:13px;color:#6b7280;text-decoration:none;display:inline-block;margin-bottom:32px}
.i3-back:hover{color:#f0f0f8}
.i3-header{margin-bottom:28px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.07)}
.i3-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#34d399;margin-bottom:14px}
.i3-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,38px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:14px;line-height:1.2;white-space:pre-line}
.i3-subtitle{font-size:15px;color:#9ca3af;line-height:1.75}
.i3-connection{background:rgba(52,211,153,.06);border:1px solid rgba(52,211,153,.18);border-radius:10px;padding:12px 16px;margin-bottom:24px;font-size:12px;color:#6ee7b7;line-height:1.7;display:flex;gap:10px}
.i3-icon{color:#34d399;font-weight:700;flex-shrink:0}
.i3-what{margin-bottom:28px}
.i3-what-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#f0f0f8;margin-bottom:10px}
.i3-what-body{font-size:13px;color:#9ca3af;line-height:1.85}
.i3-groups{display:flex;flex-direction:column;gap:10px;margin-bottom:28px}
.i3-group{background:#111118;border:1px solid rgba(52,211,153,.1);border-radius:12px;padding:14px 18px;display:flex;gap:14px}
.i3-gn{font-family:'Syne',sans-serif;font-size:11px;font-weight:800;color:#34d399;letter-spacing:.1em;flex-shrink:0;margin-top:1px}
.i3-gtitle{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:#f0f0f8;margin-bottom:3px}
.i3-gdesc{font-size:12px;color:#6b7280;line-height:1.6}
.i3-output{background:#0e0e16;border:1px solid rgba(52,211,153,.1);border-radius:14px;padding:20px;margin-bottom:24px}
.i3-otitle{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#34d399;letter-spacing:.1em;text-transform:uppercase;margin-bottom:14px}
.i3-oitem{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px;font-size:13px;color:#d1d5db;line-height:1.65}
.i3-odot{color:#34d399;flex-shrink:0;font-weight:700}
.i3-meta{margin-bottom:28px}
.i3-time{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:#6b7280;letter-spacing:.08em;display:block;margin-bottom:8px}
.i3-note{font-size:12px;color:#4b5563;line-height:1.7;font-style:italic}
.i3-actions{display:flex;flex-direction:column;gap:10px}
.i3-cta{font-family:'Syne',sans-serif;font-size:14px;font-weight:800;color:#09090f;background:#34d399;text-decoration:none;padding:14px 28px;border-radius:12px;text-align:center;display:block}
.i3-cta:hover{background:#6ee7b7}
.i3-secondary{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);padding:11px 20px;border-radius:10px;text-align:center;display:block}
`;
