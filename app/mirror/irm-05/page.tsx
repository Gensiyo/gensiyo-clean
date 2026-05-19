"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const content: Record<Lang, {
  label: string;
  title: string;
  subtitle: string;
  distinction: { a: string; b: string; bridge: string };
  sevenTitle: string;
  biases: { name: string; desc: string }[];
  groupsTitle: string;
  groups: { num: string; title: string; desc: string }[];
  outputTitle: string;
  outputs: string[];
  warning: string;
  cta: string;
  back: string;
  time: string;
}> = {
  en: {
    label: "IRM — 05",
    title: "Decision Risk Architecture",
    subtitle: "Not who you are as a decision-maker. What this decision structurally is.",
    distinction: {
      a: "IRM 01–04 maps your cognitive operating system — your characteristic drives, blind zones, information filters, and action triggers.",
      b: "IRM-05 maps the risk architecture of a specific decision — its coupling structure, accumulated inertia, reversibility quality, and the cognitive biases that are currently preventing you from seeing its irreversible harm potential.",
      bridge: "Together, they answer what neither can answer alone: given who you are, and given what this decision is — which biases are most likely to prevent you from seeing the closing adjustment window?",
    },
    sevenTitle: "Seven biases. One mechanism.",
    biases: [
      { name: "Sunk Cost", desc: "Past investment justifying continued commitment regardless of future value" },
      { name: "Overconfidence", desc: "Overestimating the ability to control outcomes and manage propagation" },
      { name: "Normalcy Bias", desc: "Interpreting warning signals as familiar manageable variation" },
      { name: "Escalation", desc: "Increasing commitment to a failing course — sunk cost in motion" },
      { name: "Groupthink", desc: "Collective suppression of dissent producing false consensus on risk" },
      { name: "Planning Fallacy", desc: "Systematically underestimating the cost and time of exit" },
      { name: "Status Quo Bias", desc: "Underweighting the cost of inaction relative to action" },
    ],
    groupsTitle: "Four question groups",
    groups: [
      { num: "01", title: "Coupling Detection", desc: "How far does a failure in this decision reach — and how fast?" },
      { num: "02", title: "Inertia Assessment", desc: "Where is the adjustment window — and how fast is it closing?" },
      { num: "03", title: "Reversibility Analysis", desc: "Is the exit path real — or assumed?" },
      { num: "04", title: "Cognitive Bias Scan", desc: "Which biases are active right now — and how does your IRM profile amplify them?" },
    ],
    outputTitle: "What you receive",
    outputs: [
      "Decision risk architecture: coupling · inertia · reversibility scores",
      "Adjustment window assessment: current phase and time pressure",
      "Active bias map: which of the seven are currently operating",
      "Personalized intervention protocol: cross-referenced with your IRM 01–04 profile",
    ],
    warning: "This module is designed for decisions that feel committed, large, or difficult to question. If everything feels fine, that may be the most important signal of all.",
    cta: "Begin IRM-05",
    back: "← Back to Mirror",
    time: "~14 min · 20 questions",
  },
  de: {
    label: "IRM — 05",
    title: "Entscheidungsrisikoarchitektur",
    subtitle: "Nicht wer Sie als Entscheidungsträger sind. Was diese Entscheidung strukturell ist.",
    distinction: {
      a: "IRM 01–04 kartiert Ihr kognitives Betriebssystem — Ihre charakteristischen Antriebe, blinden Flecken, Informationsfilter und Handlungsauslöser.",
      b: "IRM-05 kartiert die Risikoarchitektur einer spezifischen Entscheidung — ihre Kopplungsstruktur, akkumulierte Trägheit, Reversibilitätsqualität und die kognitiven Verzerrungen, die Sie derzeit daran hindern, ihr irreversibles Schadenspotenzial zu sehen.",
      bridge: "Zusammen beantworten sie, was keines allein beantworten kann: Angesichts dessen, wer Sie sind, und angesichts dessen, was diese Entscheidung ist — welche Verzerrungen verhindern am wahrscheinlichsten, dass Sie das sich schließende Anpassungsfenster sehen?",
    },
    sevenTitle: "Sieben Verzerrungen. Ein Mechanismus.",
    biases: [
      { name: "Sunk Cost", desc: "Vergangene Investitionen rechtfertigen weitere Verpflichtungen unabhängig vom zukünftigen Wert" },
      { name: "Übervertrauen", desc: "Überschätzung der Fähigkeit, Ergebnisse zu kontrollieren und Ausbreitung zu managen" },
      { name: "Normalitätsverzerrung", desc: "Warnsignale als vertraute handhabbare Variation interpretieren" },
      { name: "Eskalation", desc: "Zunehmende Verpflichtung zu einem scheiternden Kurs — Sunk Cost in Bewegung" },
      { name: "Gruppendenken", desc: "Kollektive Unterdrückung von Dissens erzeugt falschen Konsens über Risiko" },
      { name: "Planungsfehlschluss", desc: "Systematische Unterschätzung der Kosten und Zeit für den Ausstieg" },
      { name: "Status-quo-Verzerrung", desc: "Unterschätzung der Kosten der Untätigkeit im Vergleich zur Handlung" },
    ],
    groupsTitle: "Vier Fragegruppen",
    groups: [
      { num: "01", title: "Kopplungserkennung", desc: "Wie weit reicht ein Versagen in dieser Entscheidung — und wie schnell?" },
      { num: "02", title: "Trägheitsbewertung", desc: "Wo ist das Anpassungsfenster — und wie schnell schließt es sich?" },
      { num: "03", title: "Reversibilitätsanalyse", desc: "Ist der Ausstiegspfad real — oder angenommen?" },
      { num: "04", title: "Kognitive Verzerrungsprüfung", desc: "Welche Verzerrungen sind gerade aktiv — und wie verstärkt Ihr IRM-Profil sie?" },
    ],
    outputTitle: "Was Sie erhalten",
    outputs: [
      "Entscheidungsrisikoarchitektur: Kopplungs- · Trägheits- · Reversibilitätswerte",
      "Anpassungsfensterbewertung: aktuelle Phase und Zeitdruck",
      "Aktive Verzerrungskarte: welche der sieben derzeit aktiv sind",
      "Personalisiertes Interventionsprotokoll: kreuzreferenziert mit Ihrem IRM 01–04-Profil",
    ],
    warning: "Dieses Modul ist für Entscheidungen konzipiert, die sich verpflichtet, groß oder schwer zu hinterfragen anfühlen. Wenn alles in Ordnung zu sein scheint, könnte das das wichtigste Signal von allen sein.",
    cta: "IRM-05 beginnen",
    back: "← Zurück zu Mirror",
    time: "ca. 14 Min · 20 Fragen",
  },
  zh: {
    label: "IRM — 05",
    title: "决策风险架构",
    subtitle: "不是你作为决策者是谁。而是这个决策在结构上是什么。",
    distinction: {
      a: "IRM 01–04 绘制你的认知操作系统——你惯常的驱动力、盲区、信息过滤机制和行动触发条件。",
      b: "IRM-05 绘制一个具体决策的风险架构——它的耦合结构、已积累的惯性、可逆性质量，以及目前阻止你看见其不可逆伤害潜力的认知偏误。",
      bridge: "合在一起，它们回答了两者单独都无法回答的问题：鉴于你是谁，以及鉴于这个决策是什么——哪些偏误最有可能阻止你看见正在关闭的调整窗口？",
    },
    sevenTitle: "七种偏误。一个机制。",
    biases: [
      { name: "沉没成本", desc: "过去的投入为继续承诺提供正当性，不管未来价值如何" },
      { name: "过度自信", desc: "高估控制结果和管理传导效应的能力" },
      { name: "正常化偏误", desc: "把预警信号解读为熟悉的、可管理的正常波动" },
      { name: "承诺升级", desc: "对正在失败的方向不断加码——沉没成本在运动中的形态" },
      { name: "集体思维", desc: "集体压制异见，对风险产生虚假共识" },
      { name: "计划谬误", desc: "系统性地低估退出的成本和时间" },
      { name: "现状偏见", desc: "相对于行动，系统性地低估不行动的成本" },
    ],
    groupsTitle: "四个问题组",
    groups: [
      { num: "01", title: "耦合性侦测", desc: "这个决策的失效会传播多远——速度多快？" },
      { num: "02", title: "惯性评估", desc: "调整窗口现在在哪个阶段——它关闭的速度有多快？" },
      { num: "03", title: "可逆性分析", desc: "退出路径是真实的——还是假设性的？" },
      { num: "04", title: "认知偏误扫描", desc: "哪些偏误现在正在激活——你的IRM档案如何放大了它们？" },
    ],
    outputTitle: "你将获得",
    outputs: [
      "决策风险架构：耦合性 · 惯性 · 可逆性评分",
      "调整窗口评估：当前阶段和时间压力",
      "活跃偏误图谱：七种偏误中哪些当前正在运作",
      "个性化干预协议：与你的IRM 01–04档案交叉参考",
    ],
    warning: "这个模块专为那些感觉已经承诺了、规模大、或难以被质疑的决策而设计。如果一切感觉都很好——那可能正是最重要的信号。",
    cta: "开始 IRM-05",
    back: "← 返回 Mirror",
    time: "约 14 分钟 · 20 个问题",
  },
};

export default function IRM05IntroPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang)?(lang as Lang):"en";
  const t = content[safeLang];
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif";
  const mono = "'DM Mono',monospace";
  const IRM5 = "#B8860B";
  const IRM5L = "#FDF6E3";

  const biasColors = ["#8A5A3A","#6A5A8A","#5A7A6A","#8A3A3A","#3A5A8A","#7A8A3A","#6A6A8A"];

  return (
    <div style={{ background:"#0a0a0f", color:"#e8e6e0", minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .i5-f1{animation:fadeUp .7s ease both}
        .i5-f2{animation:fadeUp .7s .1s ease both}
        .i5-f3{animation:fadeUp .7s .2s ease both}
        .i5-f4{animation:fadeUp .7s .3s ease both}
        .i5-f5{animation:fadeUp .7s .4s ease both}
        .i5-group{display:grid;grid-template-columns:48px 1fr;gap:1.25rem;padding:1.5rem;border:1px solid #1a1a22;background:#0d0d14;transition:border-color .25s,background .25s;align-items:start}
        .i5-group:hover{border-color:rgba(184,134,11,.3);background:linear-gradient(135deg,#0f0d04,#0d0d14)}
        .i5-cta{display:inline-flex;align-items:center;gap:.6rem;padding:1rem 2.5rem;background:${IRM5};color:#0a0806;font-family:'DM Mono',monospace;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:500;text-decoration:none;transition:opacity .2s,transform .15s}
        .i5-cta:hover{opacity:.85;transform:translateY(-1px)}
        .i5-back{font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;color:#3a3a48;text-decoration:none;transition:color .2s}
        .i5-back:hover{color:${IRM5}}
        .i5-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px}
      `}</style>
      <div className="i5-noise" />

      <div style={{ maxWidth:900, margin:"0 auto", padding:"8rem 2rem 6rem" }}>

        {/* Back */}
        <div className="i5-f1" style={{ marginBottom:"3rem" }}>
          <Link href="/mirror" className="i5-back">{t.back}</Link>
        </div>

        {/* Hero */}
        <div className="i5-f2" style={{ marginBottom:"4rem" }}>
          <p style={{ fontFamily:mono, fontSize:".6rem", letterSpacing:".28em", color:IRM5, textTransform:"uppercase", marginBottom:"1rem" }}>{t.label}</p>
          <h1 style={{ fontFamily:serif, fontSize:"clamp(2.5rem,6vw,5rem)", fontWeight:200, letterSpacing:isZh?".02em":"-.03em", lineHeight:1.0, color:"#f0ede6", marginBottom:"1.25rem" }}>{t.title}</h1>
          <p style={{ fontFamily:serif, fontSize:"clamp(1rem,2vw,1.3rem)", fontWeight:300, color:"#5a5850", letterSpacing:isZh?".03em":"-.01em", lineHeight:1.5 }}>{t.subtitle}</p>
        </div>

        {/* Distinction box */}
        <div className="i5-f3" style={{ marginBottom:"4rem" }}>
          <div style={{ borderLeft:`2px solid ${IRM5}`, paddingLeft:"1.75rem", display:"flex", flexDirection:"column", gap:"1rem" }}>
            <p style={{ fontFamily:isZh?serif:mono, fontSize:".85rem", color:"#6a6860", lineHeight:1.85, letterSpacing:isZh?".04em":".02em" }}>{t.distinction.a}</p>
            <p style={{ fontFamily:isZh?serif:mono, fontSize:".85rem", color:"#6a6860", lineHeight:1.85, letterSpacing:isZh?".04em":".02em" }}>{t.distinction.b}</p>
            <div style={{ marginTop:".5rem", padding:"1.25rem 1.5rem", background:"#0d0d14", border:`1px solid rgba(184,134,11,.25)` }}>
              <p style={{ fontFamily:serif, fontSize:"1rem", fontWeight:300, color:IRM5, letterSpacing:isZh?".03em":"-.01em", lineHeight:1.6 }}>{t.distinction.bridge}</p>
            </div>
          </div>
        </div>

        <div className="i5-f4" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3rem", alignItems:"start" }}>
          {/* Left col */}
          <div>
            {/* Seven biases */}
            <p style={{ fontFamily:mono, fontSize:".6rem", letterSpacing:".22em", color:"#3a3a48", textTransform:"uppercase", marginBottom:"1.25rem" }}>{t.sevenTitle}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"2px", marginBottom:"3rem" }}>
              {t.biases.map((b,i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:"1rem", padding:".85rem 1rem", background:"#0d0d14", borderLeft:`2px solid ${biasColors[i]}` }}>
                  <div>
                    <p style={{ fontFamily:mono, fontSize:".62rem", color:biasColors[i], letterSpacing:".08em", marginBottom:".3rem" }}>{b.name}</p>
                    <p style={{ fontFamily:isZh?serif:mono, fontSize:".72rem", color:"#5a5850", lineHeight:1.6, letterSpacing:isZh?".03em":".01em" }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div style={{ padding:"1.25rem 1.5rem", border:"1px solid rgba(184,134,11,.2)", background:"rgba(184,134,11,.04)" }}>
              <p style={{ fontFamily:isZh?serif:mono, fontSize:".78rem", color:"#8a7a4a", lineHeight:1.7, letterSpacing:isZh?".03em":".01em", fontStyle:"italic" }}>{t.warning}</p>
            </div>
          </div>

          {/* Right col */}
          <div>
            {/* Groups */}
            <p style={{ fontFamily:mono, fontSize:".6rem", letterSpacing:".22em", color:"#3a3a48", textTransform:"uppercase", marginBottom:"1.25rem" }}>{t.groupsTitle}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"2px", marginBottom:"3rem" }}>
              {t.groups.map((g) => (
                <div key={g.num} className="i5-group">
                  <div style={{ fontFamily:mono, fontSize:".6rem", color:IRM5, letterSpacing:".1em", paddingTop:".2rem" }}>{g.num}</div>
                  <div>
                    <p style={{ fontFamily:serif, fontSize:"1rem", fontWeight:300, color:"#e8e6e0", letterSpacing:isZh?".02em":"-.01em", marginBottom:".4rem" }}>{g.title}</p>
                    <p style={{ fontFamily:isZh?serif:mono, fontSize:".72rem", color:"#5a5850", lineHeight:1.6, letterSpacing:isZh?".03em":".01em" }}>{g.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Outputs */}
            <p style={{ fontFamily:mono, fontSize:".6rem", letterSpacing:".22em", color:"#3a3a48", textTransform:"uppercase", marginBottom:"1.25rem" }}>{t.outputTitle}</p>
            <div style={{ border:"1px solid #1a1a22", padding:"1.5rem", background:"#0d0d14" }}>
              {t.outputs.map((o,i) => (
                <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:".75rem", padding:".75rem 0", borderBottom:i<t.outputs.length-1?"1px solid #131318":"none" }}>
                  <span style={{ fontFamily:mono, fontSize:".55rem", color:IRM5, flexShrink:0, marginTop:".2rem" }}>0{i+1}</span>
                  <span style={{ fontFamily:isZh?serif:mono, fontSize:".78rem", color:"#9a9890", lineHeight:1.6, letterSpacing:isZh?".03em":".01em" }}>{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="i5-f5" style={{ marginTop:"4rem", paddingTop:"3rem", borderTop:"1px solid #1a1a22", display:"flex", alignItems:"center", gap:"2rem" }}>
          <Link href="/mirror/irm-05/check" className="i5-cta">{t.cta} <span style={{ fontSize:"1rem" }}>→</span></Link>
          <p style={{ fontFamily:mono, fontSize:".62rem", color:"#2a2a38", letterSpacing:".12em" }}>{t.time}</p>
        </div>

      </div>
    </div>
  );
}


