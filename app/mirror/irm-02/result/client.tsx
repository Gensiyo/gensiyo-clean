"use client";

import { IRMSaveButton } from "@/components/irm/IRMSaveButton";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const knowledgeTypeData: Record<string, Record<Lang, { name: string; desc: string; strength: string; risk: string }>> = {
  explicit: {
    en: { name: "Explicit Knowledge Dominant", desc: "Your judgment is primarily built on articulated frameworks and systems. You can explain your reasoning clearly, trace your logic, and teach it to others.", strength: "High explainability and teachability. Consistent under familiar conditions. Strong foundation for structured training.", risk: "May undervalue tacit signals that resist articulation. Can become over-reliant on known frameworks in novel situations." },
    de: { name: "Explizites Wissen dominant", desc: "Ihr Urteil basiert hauptsächlich auf artikulierten Rahmen und Systemen. Sie können Ihre Überlegungen klar erklären, Ihre Logik nachverfolgen und sie anderen beibringen.", strength: "Hohe Erklärbarkeit und Lehrbarkeit. Konsistent unter vertrauten Bedingungen. Starke Grundlage für strukturiertes Training.", risk: "Kann implizite Signale, die sich der Artikulation widersetzen, unterbewertet. Kann in neuartigen Situationen zu stark von bekannten Rahmen abhängig werden." },
    zh: { name: "显性知识主导", desc: "你的判断主要建立在可表达的框架和系统上。你能清楚地解释推理过程，追溯逻辑，并把它教给别人。", strength: "高度可解释性和可传授性。在熟悉条件下保持一致。为结构化训练提供强大基础。", risk: "可能低估难以表达的隐性信号。在新颖情境中可能过度依赖已知框架。" },
  },
  tacit: {
    en: { name: "Tacit Knowledge Dominant", desc: "Your judgment is primarily built through experience, pattern recognition, and intuition that resists full articulation. You often know before you can say why.", strength: "Fast in familiar territory. Strong pattern detection. Often more accurate than explicit frameworks in complex situations.", risk: "Difficult to transfer to others. Hard to examine or update systematically. May be misapplied in structurally unfamiliar contexts." },
    de: { name: "Implizites Wissen dominant", desc: "Ihr Urteil basiert hauptsächlich auf Erfahrung, Mustererkennung und Intuition, die sich vollständiger Artikulation widersetzt. Sie wissen oft bevor Sie sagen können warum.", strength: "Schnell in vertrautem Terrain. Starke Mustererkennung. Oft genauer als explizite Rahmen in komplexen Situationen.", risk: "Schwer auf andere zu übertragen. Schwer systematisch zu untersuchen oder zu aktualisieren. Kann in strukturell unbekannten Kontexten falsch angewendet werden." },
    zh: { name: "隐性知识主导", desc: "你的判断主要通过经验、模式识别和难以完全表达的直觉建立。你往往在说清楚为什么之前就已经知道了。", strength: "在熟悉领域非常迅速。强大的模式识别。在复杂情境中通常比显性框架更准确。", risk: "难以传授给他人。难以系统性地检查或更新。在结构上不熟悉的情境中可能被错误应用。" },
  },
  balanced: {
    en: { name: "Balanced Knowledge Structure", desc: "Your judgment integrates both explicit frameworks and tacit experience. You can articulate the principles while also drawing on pattern recognition that resists full explanation.", strength: "Flexible across contexts. Can both explain and intuit. Strong foundation for meta-cognitive development.", risk: "May sometimes lack the depth of a specialist in either direction. Benefits most from deliberate development of each dimension." },
    de: { name: "Ausgeglichene Wissensstruktur", desc: "Ihr Urteil integriert sowohl explizite Rahmen als auch implizite Erfahrung. Sie können die Prinzipien artikulieren und gleichzeitig auf Mustererkennung zurückgreifen.", strength: "Flexibel über Kontexte. Kann sowohl erklären als auch intuieren. Starke Grundlage für metakognitive Entwicklung.", risk: "Kann manchmal die Tiefe eines Spezialisten in beide Richtungen fehlen. Profitiert am meisten von gezielter Entwicklung jeder Dimension." },
    zh: { name: "均衡知识结构", desc: "你的判断整合了显性框架和隐性经验。你既能表达原则，又能调用难以完全解释的模式识别。", strength: "跨情境灵活。既能解释又能直觉判断。为元认知发展提供强大基础。", risk: "有时可能在任何一个方向上都缺乏专家深度。从每个维度的刻意发展中获益最多。" },
  },
};

const blindZoneData: Record<string, Record<Lang, { name: string; desc: string; path: string }>> = {
  long_term: {
    en: { name: "Long-term Consequence Blind Spot", desc: "You systematically under-weight how current decisions compound over time. Your framework is optimized for near-term clarity.", path: "Sandbox scenarios with 3-10 year consequence horizons. Replay module: time-delayed outcome tracking." },
    de: { name: "Langzeitfolgen Blindspot", desc: "Sie untergewichten systematisch, wie aktuelle Entscheidungen sich über Zeit aufaddieren. Ihr Rahmen ist für kurzfristige Klarheit optimiert.", path: "Sandbox-Szenarien mit 3-10 Jahr Konseqenzhorizonten. Replay-Modul: zeitverzögerte Ergebnisverfolgung." },
    zh: { name: "长期后果盲区", desc: "你系统性地低估当前决策如何随时间复利。你的框架为近期清晰度而优化。", path: "具有3-10年后果视野的Sandbox场景。Replay模块：延迟时间的结果追踪。" },
  },
  human_factors: {
    en: { name: "Human Factor Blind Spot", desc: "Your framework is strong at systems and data, but under-weights the behavior, motivation, and irrationality of people in the equation.", path: "Sandbox scenarios focused on team dynamics and stakeholder behavior. IRM-01 cross-reference: relational driver patterns." },
    de: { name: "Menschliche Faktoren Blindspot", desc: "Ihr Rahmen ist stark in Systemen und Daten, untergewichtet aber Verhalten, Motivation und Irrationalität von Menschen.", path: "Sandbox-Szenarien zu Teamdynamik und Stakeholder-Verhalten. IRM-01 Quervergleich: relationale Treibermuster." },
    zh: { name: "人的因素盲区", desc: "你的框架在系统和数据方面很强，但低估了等式中人的行为、动机和非理性。", path: "聚焦团队动态和利益相关者行为的Sandbox场景。IRM-01交叉参考：关系性驱动力模式。" },
  },
  execution: {
    en: { name: "Execution Reality Blind Spot", desc: "Your framework operates well at the strategic or directional level, but under-weights the friction, constraints, and realities of actual implementation.", path: "Sandbox scenarios that require explicit execution planning. Growth tracking: implementation accuracy over time." },
    de: { name: "Ausführungsrealität Blindspot", desc: "Ihr Rahmen funktioniert gut auf strategischer Ebene, untergewichtet aber Reibung, Einschränkungen und Realitäten der tatsächlichen Implementierung.", path: "Sandbox-Szenarien, die explizite Ausführungsplanung erfordern. Wachstumsverfolgung: Implementierungsgenauigkeit über Zeit." },
    zh: { name: "执行现实盲区", desc: "你的框架在战略或方向层面运作良好，但低估了实际执行的摩擦、约束和现实。", path: "需要明确执行规划的Sandbox场景。成长追踪：随时间的执行准确性。" },
  },
  risk_cost: {
    en: { name: "Risk and Cost Blind Spot", desc: "Your framework is oriented toward opportunity and possibility — you systematically under-weight downside, cost, and irreversibility.", path: "C³R protocol training. Sandbox scenarios with explicit asymmetric risk. IRM-04 preparation: decision pattern analysis." },
    de: { name: "Risiko und Kosten Blindspot", desc: "Ihr Rahmen ist auf Chancen und Möglichkeiten ausgerichtet — Sie untergewichten systematisch Nachteile, Kosten und Irreversibilität.", path: "C³R-Protokoll-Training. Sandbox-Szenarien mit explizitem asymmetrischem Risiko. IRM-04 Vorbereitung: Entscheidungsmusteranalyse." },
    zh: { name: "风险与成本盲区", desc: "你的框架面向机会和可能性——你系统性地低估下行风险、成本和不可逆性。", path: "C³R协议训练。具有明确不对称风险的Sandbox场景。IRM-04准备：决策模式分析。" },
  },
  systemic: {
    en: { name: "Systemic View Blind Spot", desc: "You are strong in detail analysis but under-weight the emergent properties of systems — how components interact to produce outcomes that no single part explains.", path: "Sandbox scenarios requiring systems mapping. Growth tracking: complexity navigation over time." },
    de: { name: "Systemische Sicht Blindspot", desc: "Sie sind stark in der Detailanalyse, untergewichten aber emergente Eigenschaften von Systemen — wie Komponenten interagieren um Ergebnisse zu erzeugen.", path: "Sandbox-Szenarien, die Systemkartierung erfordern. Wachstumsverfolgung: Komplexitätsnavigation über Zeit." },
    zh: { name: "系统性视角盲区", desc: "你在细节分析上很强，但低估了系统的涌现属性——组件如何相互作用产生任何单一部分都无法解释的结果。", path: "需要系统映射的Sandbox场景。成长追踪：随时间的复杂性导航。" },
  },
};

export default function IRM02ResultClient() {
  const { lang } = useLang();
  const params = useSearchParams();
  const safeLang: Lang = (["en", "de", "zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC', Georgia, serif" : "'Fraunces', Georgia, serif";
  const mono = "'DM Mono', monospace";

  const knowledgeType = params.get("knowledgeType") || "balanced";
  const transferability = Number(params.get("transferability") || 60);
  const elasticity = Number(params.get("elasticity") || 60);
  const primaryBlind = params.get("primaryBlind") || "human_factors";

  const ktData = knowledgeTypeData[knowledgeType]?.[safeLang] || knowledgeTypeData.balanced[safeLang];
  const blindData = blindZoneData[primaryBlind]?.[safeLang] || blindZoneData.human_factors[safeLang];

  const elasticLabel = (n: number) => {
    if (n >= 75) return { en: "High", de: "Hoch", zh: "高" }[safeLang];
    if (n >= 50) return { en: "Moderate", de: "Mittel", zh: "中等" }[safeLang];
    return { en: "Low", de: "Niedrig", zh: "低" }[safeLang];
  };

  const transferLabel = (n: number) => {
    if (n >= 75) return { en: "Strong", de: "Stark", zh: "强" }[safeLang];
    if (n >= 50) return { en: "Moderate", de: "Mittel", zh: "中等" }[safeLang];
    return { en: "Limited", de: "Begrenzt", zh: "有限" }[safeLang];
  };

  const L = {
    en: { label: "IRM-02 — Result", primaryTitle: "Your knowledge structure", metricsTitle: "Framework metrics", transferTitle: "Cross-domain transferability", elasticTitle: "Framework elasticity", blindTitle: "Primary blind zone", strengthLabel: "Structural strength", riskLabel: "Blind spot risk", pathLabel: "Recommended path", next: "Continue to IRM-03 →", nextDesc: "Information Processing Blind Spots", cockpit: "View in Cockpit →", retake: "Retake IRM-02" },
    de: { label: "IRM-02 — Ergebnis", primaryTitle: "Ihre Wissensstruktur", metricsTitle: "Rahmen-Metriken", transferTitle: "Domänenübergreifende Übertragbarkeit", elasticTitle: "Rahmenelastizität", blindTitle: "Primärer Blindspot", strengthLabel: "Strukturelle Stärke", riskLabel: "Blindspot-Risiko", pathLabel: "Empfohlener Pfad", next: "Weiter zu IRM-03 →", nextDesc: "Informationsverarbeitungs-Blindspots", cockpit: "Im Cockpit ansehen →", retake: "IRM-02 wiederholen" },
    zh: { label: "IRM-02 — 结果", primaryTitle: "你的知识结构", metricsTitle: "框架指标", transferTitle: "跨领域可迁移性", elasticTitle: "框架弹性", blindTitle: "主要盲区", strengthLabel: "结构性优势", riskLabel: "盲区风险", pathLabel: "推荐路径", next: "继续 IRM-03 →", nextDesc: "信息处理盲区", cockpit: "在 Cockpit 中查看 →", retake: "重新完成 IRM-02" },
  }[safeLang];

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        .r2-f1{animation:fadeUp .7s ease both} .r2-f2{animation:fadeUp .7s .1s ease both} .r2-f3{animation:fadeUp .7s .2s ease both} .r2-f4{animation:fadeUp .7s .3s ease both} .r2-f5{animation:fadeUp .7s .4s ease both}
        .r2-bar{height:3px;background:#131318;position:relative;overflow:hidden;margin-top:.6rem}
        .r2-fill{height:100%;background:#c8a96e;transition:width 1s ease .5s}
        .r2-card{display:block;padding:1.5rem 1.75rem;border:1px solid #1a1a22;background:#0d0d14;text-decoration:none;transition:border-color .25s,background .25s;position:relative;overflow:hidden}
        .r2-card::before{content:'';position:absolute;top:0;left:0;width:2px;height:0;background:#c8a96e;transition:height .3s}
        .r2-card:hover::before{height:100%} .r2-card:hover{border-color:rgba(200,169,110,.3);background:linear-gradient(135deg,#100e06,#0d0d14)}
        .r2-ghost{display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1.5rem;background:transparent;color:#5a5850;border:1px solid #2a2a38;font-family:'DM Mono',monospace;font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:border-color .2s,color .2s}
        .r2-ghost:hover{border-color:#3a3a48;color:#9a9890}
        .r2-noise{position:fixed;inset:0;pointer-events:none;opacity:.018;z-index:9999;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px 200px;}
        .r2-grid{display:grid;grid-template-columns:1fr 1fr;gap:2px} @media(max-width:600px){.r2-grid{grid-template-columns:1fr}}
      `}</style>
      <div className="r2-noise" />

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "6rem 2rem 5rem" }}>

        <div className="r2-f1" style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".28em", color: "#c8a96e", textTransform: "uppercase" }}>{L.label}</p>
        </div>

        {/* Primary */}
        <div className="r2-f2" style={{ marginBottom: "3rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1rem" }}>{L.primaryTitle}</p>
          <div style={{ padding: "2.5rem", border: "1px solid rgba(200,169,110,.3)", background: "linear-gradient(160deg,#120f06,#0a0a0f)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#c8a96e,transparent)" }} />
            <h2 style={{ fontFamily: serif, fontSize: "clamp(1.6rem,3.5vw,2.5rem)", fontWeight: 200, letterSpacing: isZh ? ".02em" : "-.02em", color: "#f0ede6", marginBottom: "1.25rem", lineHeight: 1.1 }}>{ktData.name}</h2>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".85rem", color: "#9a9890", lineHeight: 1.85, letterSpacing: isZh ? ".04em" : ".02em", maxWidth: 560 }}>{ktData.desc}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="r2-f3 r2-grid" style={{ marginBottom: "3rem" }}>
          {[{ title: L.transferTitle, value: transferLabel(transferability), pct: transferability }, { title: L.elasticTitle, value: elasticLabel(elasticity), pct: elasticity }].map((m, i) => (
            <div key={i} style={{ padding: "1.5rem", border: "1px solid #1a1a22", background: "#0d0d14" }}>
              <p style={{ fontFamily: mono, fontSize: ".58rem", letterSpacing: ".18em", color: "#3a3a48", textTransform: "uppercase", marginBottom: ".5rem" }}>{m.title}</p>
              <p style={{ fontFamily: serif, fontSize: "1.6rem", fontWeight: 200, color: m.pct >= 65 ? "#c8a96e" : "#8a6a4a", letterSpacing: "-.01em" }}>{m.value}</p>
              <div className="r2-bar"><div className="r2-fill" style={{ width: `${m.pct}%` }} /></div>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div className="r2-f3" style={{ marginBottom: "3rem" }}>
          {[
            { label: L.strengthLabel, text: ktData.strength, color: "#4a8a5a" },
            { label: L.riskLabel, text: ktData.risk, color: "#8a5a3a" },
          ].map((item, i) => (
            <div key={i} style={{ padding: "1.25rem 1.5rem", background: "#0d0d14", border: "1px solid #1a1a22", borderLeft: `2px solid ${item.color}`, marginBottom: "2px" }}>
              <p style={{ fontFamily: mono, fontSize: ".56rem", letterSpacing: ".16em", color: item.color, textTransform: "uppercase", marginBottom: ".5rem" }}>{item.label}</p>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".8rem", color: "#7a7870", lineHeight: 1.7, letterSpacing: isZh ? ".03em" : ".01em" }}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Blind zone */}
        <div className="r2-f4" style={{ marginBottom: "3rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1rem" }}>{L.blindTitle}</p>
          <div style={{ padding: "1.75rem", border: "1px solid #2a2a38", background: "#0d0d14", borderLeft: "2px solid #8a5a3a" }}>
            <p style={{ fontFamily: serif, fontSize: "1.1rem", fontWeight: 300, color: "#c8c4bc", marginBottom: ".75rem", letterSpacing: isZh ? ".02em" : "-.01em" }}>{blindData.name}</p>
            <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".8rem", color: "#6a6860", lineHeight: 1.7, letterSpacing: isZh ? ".03em" : ".01em", marginBottom: "1rem" }}>{blindData.desc}</p>
            <p style={{ fontFamily: mono, fontSize: ".62rem", color: "#3a5a8a", letterSpacing: ".08em" }}>{blindData.path}</p>
          </div>
        </div>

        {/* Next */}
        <div className="r2-f5">
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: "#3a3a48", textTransform: "uppercase", marginBottom: "1rem" }}>
            {isZh ? "下一步" : safeLang === "de" ? "Nächste Schritte" : "Next steps"}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "1.5rem" }}>
            <Link href="/mirror/irm-03" className="r2-card">
              <p style={{ fontFamily: mono, fontSize: ".58rem", letterSpacing: ".18em", color: "#c8a96e", textTransform: "uppercase", marginBottom: ".5rem" }}>{L.next}</p>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".78rem", color: "#5a5850", letterSpacing: isZh ? ".03em" : ".01em" }}>{L.nextDesc}</p>
            </Link>
            <Link href="/cockpit" className="r2-card">
              <p style={{ fontFamily: mono, fontSize: ".58rem", letterSpacing: ".18em", color: "#3a5a8a", textTransform: "uppercase", marginBottom: ".5rem" }}>{L.cockpit}</p>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".78rem", color: "#5a5850", letterSpacing: isZh ? ".03em" : ".01em" }}>
                {isZh ? "保存到你的认知档案" : safeLang === "de" ? "In Ihr kognitives Profil speichern" : "Save to your cognitive profile"}
              </p>
            </Link>
          </div>
          <div style={{marginBottom:"1rem"}}>
            <IRMSaveButton
              module="irm-02"
              data={{
                explicit: knowledgeType === "explicit" ? 2 : knowledgeType === "balanced" ? 1 : 0,
                implicit: knowledgeType === "tacit" ? 2 : knowledgeType === "balanced" ? 1 : 0,
                flexible: elasticity > 60 ? 2 : elasticity > 40 ? 1 : 0,
                defensive: elasticity < 40 ? 1 : 0,
              }}
              vectorJson={{
                blindspot: primaryBlind,
                update: transferability > 60 ? "high" : transferability > 40 ? "medium" : "low",
              }}
              lang={safeLang}
              isZh={isZh}
              serif={serif}
              mono={mono}
            />
          </div>
          <Link href="/mirror/irm-02/check" className="r2-ghost">{L.retake}</Link>
        </div>

        <p style={{ marginTop: "4rem", fontFamily: mono, fontSize: ".58rem", color: "#1e1e28", letterSpacing: ".15em" }}>GENSIYO · IRM-02 · Knowledge Framework Analysis</p>
      </div>
    </div>
  );
}


