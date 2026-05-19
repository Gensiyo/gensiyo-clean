// app/method/cod-5/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

async function getLang() {
  try { const c = await cookies(); const v = c.get("lang")?.value; if(v==="en"||v==="de"||v==="zh") return v; } catch {}
  return "zh";
}

const T = {
  zh: {
    back: "← Method",
    badge: "GENSIYO · COD-5",
    title: "COD-5",
    subtitle: "人机协同决策系统的治理架构",
    tagline1: "AI 的未来不在模型能力，",
    tagline2: "而在人机协同设计能力。",
    problem_label: "缺失的那一层",
    problem_title: "AI 能力在扩张。治理结构不存在。",
    problem_body: "大多数组织的 AI 部署失败，不是因为模型不够强，而是因为缺少结构回答这些问题：",
    problem_items: [
      "AI 应该在决策流程的哪一步介入？",
      "谁负责挑战 AI 的输出？",
      "何时必须人工接管？",
      "出错之后谁承担后果？",
      "如何防止对 AI 的盲目信任？",
    ],
    problem_close: "这五个问题的缺位，会让 AI 的增强能力直接转化为脆弱性的加速器。",
    framework_label: "框架",
    framework_title: "五层治理架构",
    framework_subtitle: "COD-5 定义了人与 AI 协同工作的结构性规范。",
    layers: [
      {
        id: "01",
        name: "Workflow Embedding",
        zh_name: "工作流嵌入",
        principle: "AI 不该随机出现，而应在正确节点介入。",
        body: "关键问题不是要不要用 AI，而是 AI 应该出现在决策流程的哪一步。信息收集、方案扩展、风险扫描、反方挑战、复盘总结——每个节点的嵌入逻辑不同，风险也不同。",
        gensiyo: "学习路径 → Mirror → Sandbox → Cockpit → Adjustment Engine",
        color: "#c8a96e",
      },
      {
        id: "02",
        name: "Challenge Standardization",
        zh_name: "挑战机制标准化",
        principle: "反思可以是自发的，挑战必须是制度化的。",
        body: "高质量协同必须有固定的 challenge layer：假设检验、失败模式分析、可逆性检查、激励扭曲检查。这些不能依赖某人今天状态好，必须成为强制协议。",
        gensiyo: "Adjustment Engine · 三轮结构对话",
        color: "#a78bfa",
      },
      {
        id: "03",
        name: "Human Override Protocol",
        zh_name: "人工接管协议",
        principle: "AI 可以建议继续，只有人可以授权不可逆后果。",
        body: "所有高后果场景都必须明确：何时必须人工介入。不可逆阈值、高不确定性、价值伦理冲突——这三类触发器定义了 AI 必须停止、人必须接管的边界。",
        gensiyo: "Method C³R · Repairability 检查",
        color: "#f87171",
      },
      {
        id: "04",
        name: "Accountability Architecture",
        zh_name: "责任架构",
        principle: "AI 可以影响决策路径，责任必须终止于人类个体或制度。",
        body: "没有责任结构，人机协同会滑向 nobody owns the consequence。必须定义：谁批准、谁承担后果、谁复盘错误、谁拥有 final authority。",
        gensiyo: "Replay 双轨记录 · Decision Ledger",
        color: "#34d399",
      },
      {
        id: "05",
        name: "Automation Bias Safeguard",
        zh_name: "自动化偏差防护",
        principle: "AI 防护的目的，不只是减少机器错误，更是保护人的抵抗性思维。",
        body: "最危险的不是 AI 犯错，而是人逐渐失去质疑能力。必须制度化：置信度显示、强制反方视角、延迟确认机制、第二人复核。",
        gensiyo: "Mirror · Sandbox · Adjustment Engine challenge flow",
        color: "#60a5fa",
      },
    ],
    impl_label: "GENSIYO 如何实现 COD-5",
    impl_title: "GENSIYO 是 COD-5 的第一个完整实现。",
    impl_body: "每一层治理结构，在 GENSIYO 里都有对应的功能模块。这不是两个独立的体系，而是同一套思想在不同层面的表达。",
    impl_items: [
      { layer: "Workflow", gensiyo: "学习路径 · 真实决策 → Mirror → Sandbox → Cockpit → Adjustment Engine" },
      { layer: "Challenge", gensiyo: "Adjustment Engine · 三轮结构化对话 · AI 挑战假设" },
      { layer: "Override", gensiyo: "Method C³R · 冷却 · 清晰 · 代价 · 可修复性" },
      { layer: "Accountability", gensiyo: "Replay 双轨记录 · 结构性复盘" },
      { layer: "Bias Safeguard", gensiyo: "Mirror 认知状态 · Sandbox 能力校准 · Cockpit 三力场" },
    ],
    enterprise_label: "企业部署",
    enterprise_title: "不是部署 AI 工具，而是部署决策治理结构。",
    enterprise_body: "企业不该自动化决策，而应治理人与 AI 如何共同决策。COD-5 进入的是关键决策系统，而不是效率工具层。",
    enterprise_domains: ["战略规划", "风险控制", "医疗路径", "并购决策", "公共政策", "关键基础设施"],
    closing: "GENSIYO 不是 AI 工具。它是人机决策系统的治理层。",
    cta_primary: "进入 Adjustment Engine →",
    cta_primary_href: "/adjustment",
    cta_secondary: "了解 Method →",
    cta_secondary_href: "/method",
    cta_workshop: "企业 Workshop →",
    cta_workshop_href: "/organizations/workshop",
  },

  en: {
    back: "← Method",
    badge: "GENSIYO · COD-5",
    title: "COD-5",
    subtitle: "Governance Architecture for Human–AI Decision Systems",
    tagline1: "The future of AI is not model capability.",
    tagline2: "It is co-orchestration design.",
    problem_label: "The Missing Layer",
    problem_title: "AI capability is scaling. Governance structure does not exist.",
    problem_body: "Most AI adoption failures are not caused by weak models. They come from the absence of structure to answer these questions:",
    problem_items: [
      "Where in the decision workflow should AI intervene?",
      "Who is responsible for challenging AI output?",
      "When must humans reclaim control?",
      "Who owns consequences when things go wrong?",
      "How do we prevent blind trust in AI?",
    ],
    problem_close: "Without answers to these five questions, AI capability directly accelerates fragility.",
    framework_label: "Framework",
    framework_title: "Five Governance Layers",
    framework_subtitle: "COD-5 defines the structural specification for human–AI collaboration.",
    layers: [
      {
        id: "01",
        name: "Workflow Embedding",
        zh_name: "Workflow Embedding",
        principle: "AI should not appear randomly. It should enter at the right decision node.",
        body: "The question is not whether to use AI, but where AI should appear in the decision process. Signal intake, option expansion, risk scanning, challenge, review — each node has different embedding logic and different risk.",
        gensiyo: "Learning Path → Mirror → Sandbox → Cockpit → Adjustment Engine",
        color: "#c8a96e",
      },
      {
        id: "02",
        name: "Challenge Standardization",
        zh_name: "Challenge Standardization",
        principle: "Reflection may be voluntary. Challenge must be protocolized.",
        body: "High-quality co-orchestration requires a mandatory challenge layer: assumption testing, failure mode analysis, reversibility check, incentive distortion check. These cannot depend on someone being in a good state today. They must become mandatory protocols.",
        gensiyo: "Adjustment Engine · Three-round structured dialogue",
        color: "#a78bfa",
      },
      {
        id: "03",
        name: "Human Override Protocol",
        zh_name: "Human Override Protocol",
        principle: "AI may recommend continuation. Only humans may authorize irreversibility.",
        body: "All high-consequence scenarios must define: when human intervention is mandatory. Irreversibility threshold, high uncertainty, value-ethics conflict — these three triggers define the boundary where AI must stop and humans must take over.",
        gensiyo: "Method C³R · Repairability check",
        color: "#f87171",
      },
      {
        id: "04",
        name: "Accountability Architecture",
        zh_name: "Accountability Architecture",
        principle: "AI may influence the decision path. Responsibility must always terminate in a human institution.",
        body: "Without accountability structure, co-orchestration drifts toward nobody owning the consequence. Must define: who authorizes, who bears consequences, who reviews errors, who holds final authority.",
        gensiyo: "Replay dual-track record · Decision Ledger",
        color: "#34d399",
      },
      {
        id: "05",
        name: "Automation Bias Safeguard",
        zh_name: "Automation Bias Safeguard",
        principle: "The purpose of AI safeguard is not to reduce machine error. It is to preserve human resistance.",
        body: "The greatest danger is not AI making mistakes, but humans gradually losing the capacity to question. Must institutionalize: confidence display, mandatory counterview, delayed confirmation, second-look review.",
        gensiyo: "Mirror · Sandbox · Adjustment Engine challenge flow",
        color: "#60a5fa",
      },
    ],
    impl_label: "How GENSIYO Implements COD-5",
    impl_title: "GENSIYO is the first complete implementation of COD-5.",
    impl_body: "Every governance layer has a corresponding functional module in GENSIYO. These are not two separate systems — they are the same thinking expressed at different levels.",
    impl_items: [
      { layer: "Workflow", gensiyo: "Learning Path · Real Decision → Mirror → Sandbox → Cockpit → Adjustment Engine" },
      { layer: "Challenge", gensiyo: "Adjustment Engine · Three-round structured dialogue · AI challenges assumptions" },
      { layer: "Override", gensiyo: "Method C³R · Calm · Clarity · Cost · Repairability" },
      { layer: "Accountability", gensiyo: "Replay dual-track record · Structural review" },
      { layer: "Bias Safeguard", gensiyo: "Mirror cognitive state · Sandbox capability calibration · Cockpit three force fields" },
    ],
    enterprise_label: "Enterprise Deployment",
    enterprise_title: "Don't deploy AI tools. Deploy decision governance structure.",
    enterprise_body: "Organizations should not automate decisions. They should govern how humans and AI decide together. COD-5 enters critical decision systems, not efficiency tool layers.",
    enterprise_domains: ["Strategic Planning", "Risk Control", "Healthcare Pathways", "M&A Decisions", "Public Policy", "Critical Infrastructure"],
    closing: "GENSIYO is not an AI tool. It is the governance layer for human–AI decision systems.",
    cta_primary: "Enter Adjustment Engine →",
    cta_primary_href: "/adjustment",
    cta_secondary: "Explore Method →",
    cta_secondary_href: "/method",
    cta_workshop: "Enterprise Workshop →",
    cta_workshop_href: "/organizations/workshop",
  },

  de: {
    back: "← Method",
    badge: "GENSIYO · COD-5",
    title: "COD-5",
    subtitle: "Governance-Architektur für Mensch-KI-Entscheidungssysteme",
    tagline1: "Die Zukunft der KI liegt nicht in der Modellleistung,",
    tagline2: "sondern im Co-Orchestration-Design.",
    problem_label: "Die fehlende Schicht",
    problem_title: "KI-Fähigkeiten skalieren. Governance-Strukturen existieren nicht.",
    problem_body: "Die meisten KI-Einführungsfehler entstehen nicht durch schwache Modelle, sondern durch das Fehlen von Strukturen, die diese Fragen beantworten:",
    problem_items: [
      "Wo im Entscheidungsworkflow soll KI eingreifen?",
      "Wer ist verantwortlich für die Herausforderung von KI-Ausgaben?",
      "Wann müssen Menschen die Kontrolle zurückgewinnen?",
      "Wer trägt die Konsequenzen, wenn etwas schiefgeht?",
      "Wie verhindern wir blindes Vertrauen in KI?",
    ],
    problem_close: "Ohne Antworten auf diese fünf Fragen beschleunigt KI-Fähigkeit direkt die Fragilität.",
    framework_label: "Framework",
    framework_title: "Fünf Governance-Schichten",
    framework_subtitle: "COD-5 definiert die strukturelle Spezifikation für die Zusammenarbeit zwischen Mensch und KI.",
    layers: [
      {
        id: "01",
        name: "Workflow Embedding",
        zh_name: "Workflow Embedding",
        principle: "KI sollte nicht zufällig erscheinen, sondern am richtigen Entscheidungsknoten eintreten.",
        body: "Die Frage ist nicht, ob KI eingesetzt werden soll, sondern wo KI im Entscheidungsprozess erscheinen soll. Signalaufnahme, Optionserweiterung, Risikoscanning, Herausforderung, Rückblick — jeder Knoten hat eine andere Einbettungslogik.",
        gensiyo: "Lernpfad → Mirror → Sandbox → Cockpit → Adjustment Engine",
        color: "#c8a96e",
      },
      {
        id: "02",
        name: "Challenge Standardization",
        zh_name: "Challenge Standardization",
        principle: "Reflexion kann freiwillig sein. Herausforderung muss protokolliert werden.",
        body: "Hochwertige Co-Orchestration erfordert eine obligatorische Herausforderungsschicht: Annahmentests, Fehlermodusanalyse, Reversibilitätsprüfung, Anreizverzerrungsprüfung.",
        gensiyo: "Adjustment Engine · Dreirunden-strukturierter Dialog",
        color: "#a78bfa",
      },
      {
        id: "03",
        name: "Human Override Protocol",
        zh_name: "Human Override Protocol",
        principle: "KI kann die Fortsetzung empfehlen. Nur Menschen können Irreversibilität autorisieren.",
        body: "Alle hochriskanten Szenarien müssen definieren: wann menschliches Eingreifen zwingend ist. Irreversibilitätsschwelle, hohe Unsicherheit, Werte-Ethik-Konflikt — diese drei Auslöser definieren die Grenze.",
        gensiyo: "Method C³R · Reversibilitätsprüfung",
        color: "#f87171",
      },
      {
        id: "04",
        name: "Accountability Architecture",
        zh_name: "Accountability Architecture",
        principle: "KI kann den Entscheidungsweg beeinflussen. Verantwortung muss immer in einer menschlichen Institution enden.",
        body: "Ohne Verantwortungsstruktur driftet Co-Orchestration in Richtung «niemand besitzt die Konsequenz». Muss definieren: wer autorisiert, wer Konsequenzen trägt, wer Fehler überprüft.",
        gensiyo: "Replay Zweispurige Aufzeichnung · Decision Ledger",
        color: "#34d399",
      },
      {
        id: "05",
        name: "Automation Bias Safeguard",
        zh_name: "Automation Bias Safeguard",
        principle: "Der Zweck von KI-Schutzmaßnahmen ist nicht, Maschinenfehler zu reduzieren, sondern den menschlichen Widerstand zu erhalten.",
        body: "Die größte Gefahr ist nicht, dass KI Fehler macht, sondern dass Menschen allmählich die Fähigkeit verlieren, zu hinterfragen. Muss institutionalisieren: Konfidenzanzeige, obligatorische Gegenperspektive, verzögerte Bestätigung.",
        gensiyo: "Mirror · Sandbox · Adjustment Engine Challenge-Flow",
        color: "#60a5fa",
      },
    ],
    impl_label: "Wie GENSIYO COD-5 implementiert",
    impl_title: "GENSIYO ist die erste vollständige Implementierung von COD-5.",
    impl_body: "Jede Governance-Schicht hat ein entsprechendes Funktionsmodul in GENSIYO. Dies sind keine zwei getrennten Systeme — sie sind dasselbe Denken auf verschiedenen Ebenen.",
    impl_items: [
      { layer: "Workflow", gensiyo: "Lernpfad · Echte Entscheidung → Mirror → Sandbox → Cockpit → Adjustment Engine" },
      { layer: "Challenge", gensiyo: "Adjustment Engine · Dreirunden-Dialog · KI hinterfragt Annahmen" },
      { layer: "Override", gensiyo: "Method C³R · Ruhe · Klarheit · Kosten · Reversibilität" },
      { layer: "Accountability", gensiyo: "Replay Zweispurige Aufzeichnung · Struktureller Rückblick" },
      { layer: "Bias Safeguard", gensiyo: "Mirror kognitiver Zustand · Sandbox Fähigkeitskalibrierung · Cockpit drei Kraftfelder" },
    ],
    enterprise_label: "Unternehmenseinsatz",
    enterprise_title: "Nicht KI-Tools einsetzen. Entscheidungs-Governance-Strukturen einsetzen.",
    enterprise_body: "Organisationen sollten keine Entscheidungen automatisieren. Sie sollten steuern, wie Menschen und KI gemeinsam entscheiden. COD-5 tritt in kritische Entscheidungssysteme ein.",
    enterprise_domains: ["Strategieplanung", "Risikokontrolle", "Medizinische Pfade", "M&A-Entscheidungen", "Öffentliche Politik", "Kritische Infrastruktur"],
    closing: "GENSIYO ist kein KI-Tool. Es ist die Governance-Schicht für Mensch-KI-Entscheidungssysteme.",
    cta_primary: "Adjustment Engine öffnen →",
    cta_primary_href: "/adjustment",
    cta_secondary: "Method erkunden →",
    cta_secondary_href: "/method",
    cta_workshop: "Enterprise Workshop →",
    cta_workshop_href: "/organizations/workshop",
  },
};

export default async function COD5Page() {
  const lang = await getLang() as "zh" | "en" | "de";
  const t = T[lang];
  const isZh = lang === "zh";

  return (
    <>
      <style>{CSS}</style>
      <div className="cod-root">
        <div className="cod-inner">

          <Link href="/method" className="cod-back">{t.back}</Link>

          {/* Header */}
          <div className="cod-header">
            <span className="cod-badge">{t.badge}</span>
            <h1 className="cod-title">{t.title}</h1>
            <p className="cod-subtitle">{t.subtitle}</p>
            <div className="cod-tagline">
              <p className="cod-tagline1">{t.tagline1}</p>
              <p className="cod-tagline2">{t.tagline2}</p>
            </div>
          </div>

          <div className="cod-divider" />

          {/* Problem */}
          <section className="cod-section">
            <p className="cod-section-label">{t.problem_label}</p>
            <h2 className="cod-section-title">{t.problem_title}</h2>
            <p className="cod-body">{t.problem_body}</p>
            <ul className="cod-list">
              {t.problem_items.map((item, i) => (
                <li key={i} className="cod-list-item">
                  <span className="cod-list-num">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="cod-body cod-close">{t.problem_close}</p>
          </section>

          <div className="cod-divider" />

          {/* Five Layers */}
          <section className="cod-section">
            <p className="cod-section-label">{t.framework_label}</p>
            <h2 className="cod-section-title">{t.framework_title}</h2>
            <p className="cod-body" style={{ marginBottom: "2.5rem" }}>{t.framework_subtitle}</p>

            <div className="cod-layers">
              {t.layers.map((layer) => (
                <div key={layer.id} className="cod-layer">
                  <div className="cod-layer-head">
                    <span className="cod-layer-id" style={{ color: layer.color }}>{layer.id}</span>
                    <div>
                      <h3 className="cod-layer-name">{layer.name}</h3>
                      {isZh && layer.zh_name !== layer.name && (
                        <span className="cod-layer-zh">{layer.zh_name}</span>
                      )}
                    </div>
                  </div>
                  <p className="cod-layer-principle" style={{ borderLeftColor: layer.color }}>
                    {layer.principle}
                  </p>
                  <p className="cod-layer-body">{layer.body}</p>
                  <div className="cod-layer-gensiyo">
                    <span className="cod-layer-gensiyo-label">GENSIYO →</span>
                    <span className="cod-layer-gensiyo-val">{layer.gensiyo}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="cod-divider" />

          {/* Implementation */}
          <section className="cod-section">
            <p className="cod-section-label">{t.impl_label}</p>
            <h2 className="cod-section-title">{t.impl_title}</h2>
            <p className="cod-body" style={{ marginBottom: "2rem" }}>{t.impl_body}</p>

            <div className="cod-impl-grid">
              {t.impl_items.map((item, i) => (
                <div key={i} className="cod-impl-row">
                  <span className="cod-impl-layer">{item.layer}</span>
                  <span className="cod-impl-arrow">→</span>
                  <span className="cod-impl-val">{item.gensiyo}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="cod-divider" />

          {/* Enterprise */}
          <section className="cod-section">
            <p className="cod-section-label">{t.enterprise_label}</p>
            <h2 className="cod-section-title">{t.enterprise_title}</h2>
            <p className="cod-body" style={{ marginBottom: "2rem" }}>{t.enterprise_body}</p>
            <div className="cod-domains">
              {t.enterprise_domains.map((d, i) => (
                <span key={i} className="cod-domain">{d}</span>
              ))}
            </div>
          </section>

          {/* Closing */}
          <div className="cod-closing">
            <div className="cod-closing-bar" />
            <p className="cod-closing-text">{t.closing}</p>
          </div>

          {/* CTAs */}
          <div className="cod-ctas">
            <Link href={t.cta_primary_href} className="cod-btn-gold">{t.cta_primary}</Link>
            <Link href={t.cta_secondary_href} className="cod-btn-ghost">{t.cta_secondary}</Link>
            <Link href={t.cta_workshop_href} className="cod-btn-ghost">{t.cta_workshop}</Link>
          </div>

        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,200;9..144,300;9..144,400&family=DM+Mono:wght@300;400&family=Noto+Serif+SC:wght@200;300;400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.cod-root{min-height:100vh;background:#09090f;color:#e8e4dc;font-family:'DM Mono',monospace;padding:60px 24px 120px}
.cod-inner{max-width:760px;margin:0 auto}

.cod-back{font-size:11px;color:#3a3a48;text-decoration:none;display:inline-block;margin-bottom:48px;letter-spacing:.1em;transition:color .2s}
.cod-back:hover{color:#c8a96e}

.cod-header{margin-bottom:0}
.cod-badge{display:inline-block;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#c8a96e;background:rgba(200,169,110,.07);border:1px solid rgba(200,169,110,.2);padding:4px 14px;margin-bottom:20px}
.cod-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(40px,8vw,80px);font-weight:200;letter-spacing:-.03em;color:#f0ece4;line-height:1.0;margin-bottom:12px}
.cod-subtitle{font-size:14px;color:rgba(232,228,220,.55);letter-spacing:.04em;margin-bottom:28px;line-height:1.6}
.cod-tagline{border-left:2px solid rgba(200,169,110,.3);padding-left:18px}
.cod-tagline1{font-size:15px;color:#e8e4dc;line-height:1.6;margin-bottom:4px}
.cod-tagline2{font-size:15px;color:#c8a96e;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:300;line-height:1.6}

.cod-divider{height:1px;background:linear-gradient(90deg,rgba(200,169,110,.15),rgba(200,169,110,.03),transparent);margin:48px 0}

.cod-section{margin-bottom:0}
.cod-section-label{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#4a4840;margin-bottom:16px}
.cod-section-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(20px,3.5vw,28px);font-weight:300;color:#f0ece4;line-height:1.25;margin-bottom:20px;letter-spacing:-.01em}
.cod-body{font-size:13px;color:rgba(232,228,220,.6);line-height:1.85;letter-spacing:.025em}
.cod-close{margin-top:16px;color:rgba(232,228,220,.45)}

.cod-list{list-style:none;margin:20px 0;display:flex;flex-direction:column;gap:8px}
.cod-list-item{display:flex;align-items:baseline;gap:16px;font-size:13px;color:rgba(232,228,220,.72);line-height:1.7;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.cod-list-item:last-child{border-bottom:none}
.cod-list-num{font-size:10px;color:#c8a96e;letter-spacing:.15em;flex-shrink:0;min-width:20px}

/* Layers */
.cod-layers{display:flex;flex-direction:column;gap:0;border-top:1px solid #1a1a22}
.cod-layer{padding:28px 0;border-bottom:1px solid #1a1a22}
.cod-layer-head{display:flex;align-items:flex-start;gap:20px;margin-bottom:14px}
.cod-layer-id{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.15em;flex-shrink:0;padding-top:3px}
.cod-layer-name{font-family:'Fraunces',Georgia,serif;font-size:19px;font-weight:300;color:#f0ece4;letter-spacing:-.01em}
.cod-layer-zh{font-size:11px;color:rgba(200,169,110,.5);letter-spacing:.08em;display:block;margin-top:3px}
.cod-layer-principle{font-size:12px;color:rgba(232,228,220,.55);line-height:1.7;border-left:2px solid;padding-left:14px;margin-bottom:14px;letter-spacing:.02em;font-style:italic}
.cod-layer-body{font-size:13px;color:rgba(232,228,220,.6);line-height:1.85;letter-spacing:.02em;margin-bottom:14px}
.cod-layer-gensiyo{display:flex;align-items:baseline;gap:10px;padding:8px 12px;background:rgba(200,169,110,.04);border:1px solid rgba(200,169,110,.1)}
.cod-layer-gensiyo-label{font-size:9px;color:#c8a96e;letter-spacing:.18em;text-transform:uppercase;flex-shrink:0}
.cod-layer-gensiyo-val{font-size:11px;color:rgba(232,228,220,.45);letter-spacing:.03em;line-height:1.6}

/* Implementation */
.cod-impl-grid{display:flex;flex-direction:column;gap:0;border-top:1px solid #1a1a22}
.cod-impl-row{display:grid;grid-template-columns:120px 20px 1fr;gap:0 12px;align-items:baseline;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.cod-impl-layer{font-family:'Fraunces',Georgia,serif;font-size:14px;font-weight:300;color:#f0ece4}
.cod-impl-arrow{color:rgba(200,169,110,.4);font-size:11px}
.cod-impl-val{font-size:12px;color:rgba(232,228,220,.5);line-height:1.7;letter-spacing:.02em}

/* Enterprise */
.cod-domains{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.cod-domain{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.08em;color:rgba(232,228,220,.5);border:1px solid rgba(255,255,255,.08);padding:5px 14px;transition:all .2s}
.cod-domain:hover{border-color:rgba(200,169,110,.3);color:#c8a96e}

/* Closing */
.cod-closing{display:flex;align-items:flex-start;gap:20px;margin:48px 0 36px;padding:24px 0;border-top:1px solid rgba(200,169,110,.15)}
.cod-closing-bar{width:3px;min-height:48px;background:linear-gradient(to bottom,#c8a96e,transparent);flex-shrink:0}
.cod-closing-text{font-family:'Fraunces',Georgia,serif;font-size:clamp(15px,2.5vw,20px);font-weight:300;color:#c8a96e;font-style:italic;line-height:1.6}

/* CTAs */
.cod-ctas{display:flex;gap:12px;flex-wrap:wrap}
.cod-btn-gold{display:inline-block;padding:12px 28px;background:#c8a96e;color:#0a0806;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;transition:opacity .2s,transform .2s}
.cod-btn-gold:hover{opacity:.85;transform:translateY(-1px)}
.cod-btn-ghost{display:inline-block;padding:12px 28px;background:transparent;color:#6a6860;border:1px solid #2a2a38;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;transition:all .2s}
.cod-btn-ghost:hover{border-color:rgba(200,169,110,.4);color:#c8a96e}

@media(max-width:480px){
  .cod-impl-row{grid-template-columns:90px 16px 1fr}
  .cod-ctas{flex-direction:column}
}
`;
