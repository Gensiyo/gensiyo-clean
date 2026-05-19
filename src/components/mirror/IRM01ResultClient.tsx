// src/components/mirror/IRM01ResultClient.tsx
"use client";

import { IRMSaveButton } from "@/components/irm/IRMSaveButton";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";

const DRIVER_INFO = {
  zh: {
    structural:    { label:"结构性驱动", color:"#60a5fa", desc:"你在保护的是你的原则和逻辑一致性。决策由清晰的判断框架驱动，而不是情绪或关系压力。", strength:"判断稳定，不容易被外部压力改变方向", risk:"在高度不确定的场景下可能过度分析，失去整体感" },
    loss_aversion: { label:"损失规避", color:"#f87171", desc:"你在保护的是已有的东西——时间、资源、关系、地位。避免失去比获得更大的收益更重要。", strength:"对风险敏感，能提前识别危险信号", risk:"可能因为害怕失去而错过真正的机会，或者在沉没成本上投入过多" },
    opportunistic: { label:"机会性驱动", color:"#34d399", desc:"你在保护的是未来的可能性。对潜在收益非常敏感，决策由对机会的判断驱动。", strength:"行动力强，能快速识别和抓住机会", risk:"可能低估风险，在信息不足的情况下过快行动" },
    relational:    { label:"关系性驱动", color:"#a78bfa", desc:"你在保护的是重要的关系和他人对你的看法。归属感和认可对你的决策有重大影响。", strength:"对人际信号敏感，擅长团队协作和建立信任", risk:"在需要独立判断的情境下可能受到过多外部影响" },
    identity:      { label:"身份性驱动", color:"#fbbf24", desc:"你在保护的是自我形象和对自己的期待。决策与你如何定义自己深度相关。", strength:"有强烈的自我一致性，决策有价值导向", risk:"自我期待可能成为盲点，难以客观评估与自我认知冲突的信息" },
    emotional:     { label:"情绪性驱动", color:"#fb923c", desc:"你的决策受到当前情绪状态的显著影响。直觉和感受在判断中占有重要位置。", strength:"对情境有强烈的直觉感知", risk:"在压力下情绪驱动可能压过结构性判断" },
  },
  en: {
    structural:    { label:"Structural", color:"#60a5fa", desc:"You are protecting your principles and logical consistency. Decisions are driven by a clear judgment framework, not emotion or relational pressure.", strength:"Stable judgment, not easily deflected by external pressure", risk:"May over-analyse in highly uncertain scenarios, losing the overall picture" },
    loss_aversion: { label:"Loss aversion", color:"#f87171", desc:"You are protecting what you already have — time, resources, relationships, status. Avoiding loss matters more than gaining greater benefit.", strength:"Sensitive to risk, able to identify warning signals early", risk:"May miss real opportunities due to fear of loss, or over-invest in sunk costs" },
    opportunistic: { label:"Opportunistic", color:"#34d399", desc:"You are protecting future possibilities. Highly sensitive to potential gains, decisions driven by judgment about opportunities.", strength:"Strong action orientation, quick to identify and seize opportunities", risk:"May underestimate risk and act too quickly with insufficient information" },
    relational:    { label:"Relational", color:"#a78bfa", desc:"You are protecting important relationships and how others see you. Belonging and recognition have significant influence on your decisions.", strength:"Sensitive to interpersonal signals, skilled at teamwork and building trust", risk:"May be excessively influenced by external factors when independent judgment is needed" },
    identity:      { label:"Identity-driven", color:"#fbbf24", desc:"You are protecting your self-image and expectations of yourself. Decisions are deeply connected to how you define yourself.", strength:"Strong self-consistency, decisions are value-oriented", risk:"Self-expectations may become blind spots, making it hard to objectively assess information that conflicts with self-perception" },
    emotional:     { label:"Emotionally-driven", color:"#fb923c", desc:"Your decisions are significantly influenced by your current emotional state. Intuition and feeling hold important weight in judgment.", strength:"Strong intuitive perception of situations", risk:"Under pressure, emotional drive may override structural judgment" },
  },
  de: {
    structural:    { label:"Strukturell", color:"#60a5fa", desc:"Sie schützen Ihre Prinzipien und logische Konsistenz. Entscheidungen werden von einem klaren Urteilsrahmen angetrieben, nicht von Emotionen oder Beziehungsdruck.", strength:"Stabiles Urteil, nicht leicht durch äußeren Druck abgelenkt", risk:"Kann in hochgradig unsicheren Szenarien überanalysieren und das Gesamtbild verlieren" },
    loss_aversion: { label:"Verlustaversion", color:"#f87171", desc:"Sie schützen, was Sie bereits haben — Zeit, Ressourcen, Beziehungen, Status. Verlust vermeiden ist wichtiger als größeren Gewinn zu erzielen.", strength:"Risikosensibel, kann Warnsignale früh identifizieren", risk:"Kann aufgrund von Verlustangst echte Chancen verpassen oder zu viel in versunkene Kosten investieren" },
    opportunistic: { label:"Opportunistisch", color:"#34d399", desc:"Sie schützen zukünftige Möglichkeiten. Sehr sensibel für potenzielle Gewinne, Entscheidungen durch Chancenbeurteilung angetrieben.", strength:"Starke Handlungsorientierung, schnell bei der Identifikation und Nutzung von Chancen", risk:"Kann Risiken unterschätzen und bei unzureichenden Informationen zu schnell handeln" },
    relational:    { label:"Relational", color:"#a78bfa", desc:"Sie schützen wichtige Beziehungen und wie andere Sie sehen. Zugehörigkeit und Anerkennung haben erheblichen Einfluss auf Ihre Entscheidungen.", strength:"Sensibel für zwischenmenschliche Signale, geschickt in Teamarbeit und Vertrauensaufbau", risk:"Kann bei unabhängigem Urteil übermäßig von externen Faktoren beeinflusst werden" },
    identity:      { label:"Identitätsgetrieben", color:"#fbbf24", desc:"Sie schützen Ihr Selbstbild und Erwartungen an sich selbst. Entscheidungen sind tief mit Ihrer Selbstdefinition verbunden.", strength:"Starke Selbstkonsistenz, wertorientierte Entscheidungen", risk:"Selbsterwartungen können blinde Flecken werden" },
    emotional:     { label:"Emotional", color:"#fb923c", desc:"Ihre Entscheidungen werden erheblich von Ihrem aktuellen emotionalen Zustand beeinflusst.", strength:"Starke intuitive Wahrnehmung von Situationen", risk:"Unter Druck kann emotionaler Antrieb strukturelles Urteil überlagern" },
  },
};

const PRESSURE_INFO = {
  zh: {
    over_analysis: { label:"过度分析倾向", desc:"在压力下你会陷入细节，暂时失去整体判断。这在高复杂度场景中消耗大量时间。" },
    rigid:         { label:"固执倾向", desc:"在压力下你会变得更固执，不愿意听取新信息。可能错过修正的机会。" },
    relational_distraction: { label:"关系分散注意力", desc:"压力下你的注意力会转向别人的反应，而不是问题本身。" },
    hasty:         { label:"决策加速倾向", desc:"压力下你会加快决策，想尽快结束不确定状态。可能降低决策质量。" },
    cautious:      { label:"过度谨慎倾向", desc:"压力下你会推迟决策，等到更有把握。在时间敏感场景下是风险。" },
  },
  en: {
    over_analysis: { label:"Over-analysis tendency", desc:"Under pressure you get lost in details and temporarily lose the overall picture. This consumes significant time in high-complexity scenarios." },
    rigid:         { label:"Rigidity tendency", desc:"Under pressure you become more stubborn and unwilling to take in new information. May miss opportunities for correction." },
    relational_distraction: { label:"Relational distraction", desc:"Under pressure your attention shifts to others' reactions rather than the problem itself." },
    hasty:         { label:"Decision acceleration tendency", desc:"Under pressure you speed up decisions to end uncertainty quickly. May reduce decision quality." },
    cautious:      { label:"Excessive caution tendency", desc:"Under pressure you delay decisions until more certain. This is a risk in time-sensitive scenarios." },
  },
  de: {
    over_analysis: { label:"Überanalyse-Tendenz", desc:"Unter Druck verlieren Sie sich in Details und verlieren vorübergehend das Gesamtbild." },
    rigid:         { label:"Starrheits-Tendenz", desc:"Unter Druck werden Sie starrer und nehmen neue Informationen weniger auf." },
    relational_distraction: { label:"Relationale Ablenkung", desc:"Unter Druck richtet sich Ihre Aufmerksamkeit auf die Reaktionen anderer statt auf das Problem selbst." },
    hasty:         { label:"Entschleunigungstendenz", desc:"Unter Druck beschleunigen Sie Entscheidungen, um Unsicherheit schnell zu beenden." },
    cautious:      { label:"Übermäßige Vorsicht", desc:"Unter Druck verzögern Sie Entscheidungen bis mehr Sicherheit besteht." },
  },
};

const STABILITY_LABELS = {
  zh: { high:"强——压力下基本保持清醒", medium:"中等——能够调整回来", low:"较低——有时会后悔压力下的反应", none:"待提升——难以客观自我评估" },
  en: { high:"Strong — basically maintained clarity under pressure", medium:"Medium — able to adjust back", low:"Lower — sometimes regret reactions under pressure", none:"Developing — hard to objectively self-assess" },
  de: { high:"Stark — grundsätzlich Klarheit unter Druck behalten", medium:"Mittel — kann sich wieder anpassen", low:"Niedriger — bedauert manchmal Reaktionen unter Druck", none:"In Entwicklung — schwer sich objektiv selbst einzuschätzen" },
};

const SANDBOX_RECS = {
  zh: {
    structural:    "结构性决策训练——强化你已有的框架，扩展到模糊场景",
    loss_aversion: "反事实思考训练——识别沉没成本陷阱，区分真实风险和感知风险",
    opportunistic: "风险评估训练——在快速行动前建立结构性检查",
    relational:    "独立判断训练——在社会压力下保持认知清醒",
    identity:      "假设审计训练——识别自我认知盲区",
    emotional:     "C³R · Calm 模块——在情绪高峰期建立暂停机制",
  },
  en: {
    structural:    "Structural decision training — strengthen your existing framework, extend to ambiguous scenarios",
    loss_aversion: "Counterfactual thinking training — identify sunk cost traps, distinguish real from perceived risk",
    opportunistic: "Risk assessment training — build structural checks before rapid action",
    relational:    "Independent judgment training — maintain cognitive clarity under social pressure",
    identity:      "Assumption audit training — identify self-perception blind spots",
    emotional:     "C³R · Calm module — build pause mechanisms at emotional peaks",
  },
  de: {
    structural:    "Strukturelles Entscheidungstraining — vorhandenen Rahmen stärken, auf unklare Szenarien ausweiten",
    loss_aversion: "Kontrafaktisches Denken Training — versunkene Kosten-Fallen identifizieren",
    opportunistic: "Risikobewertungstraining — strukturelle Prüfungen vor schnellem Handeln aufbauen",
    relational:    "Unabhängiges Urteilstraining — kognitive Klarheit unter sozialem Druck",
    identity:      "Annahmen-Audit-Training — Selbstwahrnehmungs-Blindflecken identifizieren",
    emotional:     "C³R · Calm Modul — Pausenmechanismen bei emotionalen Höhepunkten aufbauen",
  },
};

const PRESSURE_Q8_MAP = ["over_analysis","rigid","relational_distraction","hasty","cautious"];

export default function IRM01ResultClient() {
  const searchParams = useSearchParams();
  const { lang } = useLang();
  const safeLang = (lang === "en" || lang === "de" || lang === "zh") ? lang as Lang : "zh";

  const [saved, setSaved] = useState(false);

  const driver = (searchParams.get("driver") ?? "structural") as keyof typeof DRIVER_INFO["zh"];
  const stability = searchParams.get("stability") ?? "medium";
  const metacognition = searchParams.get("metacognition") ?? "medium";
  const growth = searchParams.get("growth") ?? "growth";
  const scoresRaw = searchParams.get("scores");
  let scores: Record<string, number> = {};
  try { if (scoresRaw) scores = JSON.parse(scoresRaw); } catch {}

  const driverInfo = DRIVER_INFO[safeLang][driver] ?? DRIVER_INFO[safeLang]["structural"];
  const pressureKey = PRESSURE_Q8_MAP[2] as keyof typeof PRESSURE_INFO["zh"];
  const pressureInfo = PRESSURE_INFO[safeLang][pressureKey];
  const stabilityLabel = STABILITY_LABELS[safeLang][stability as keyof typeof STABILITY_LABELS["zh"]] ?? "";
  const sandboxRec = SANDBOX_RECS[safeLang][driver] ?? SANDBOX_RECS[safeLang]["structural"];

  const T = {
    zh: {
      badge:"IRM-01 · 认知驱动力诊断结果",
      title:"你的驱动力图谱",
      primary:"主要驱动力",
      pressure_title:"压力下的变形模式",
      stability_title:"内核稳定性",
      metacognition_title:"自我认知清晰度",
      metacognition_levels:{ high:"高——你通常清楚自己的决策原因", medium:"中等——有时事后才明白", low:"较低——常在事后才理解", vlow:"待提升——很少深入分析" },
      insight_title:"系统洞察",
      insight_body:"你的主要驱动力是结构性判断——这是一种强大的认知资产。但系统检测到在压力下损失规避会介入。这不是弱点，而是一个现在可以被看见和工程化的模式。",
      sandbox_title:"推荐训练路径",
      irm02_title:"下一步：IRM-02",
      irm02_body:"看见你的知识框架如何影响你的驱动力",
      irm02_link:"进入 IRM-02 →",
      cockpit_link:"查看 Cockpit →",
      retry_link:"重新诊断",
      growth_label:"成长方向",
    },
    en: {
      badge:"IRM-01 · Cognitive Driver Diagnosis Results",
      title:"Your Driver Profile",
      primary:"Primary driver",
      pressure_title:"Deformation pattern under pressure",
      stability_title:"Core stability",
      metacognition_title:"Self-awareness clarity",
      metacognition_levels:{ high:"High — you usually know your decision reasons clearly", medium:"Medium — sometimes only understand later", low:"Lower — often understand only after the fact", vlow:"Developing — rarely deeply analyse" },
      insight_title:"System insight",
      insight_body:"Your primary driver is structural judgment — a powerful cognitive asset. But the system detects that loss aversion can intervene under pressure. This is not a weakness — it is a pattern that can now be seen and engineered.",
      sandbox_title:"Recommended training path",
      irm02_title:"Next step: IRM-02",
      irm02_body:"See how your knowledge framework influences your drivers",
      irm02_link:"Go to IRM-02 →",
      cockpit_link:"View Cockpit →",
      retry_link:"Retake diagnosis",
      growth_label:"Growth direction",
    },
    de: {
      badge:"IRM-01 · Ergebnisse der kognitiven Treiber-Diagnose",
      title:"Ihr Treiber-Profil",
      primary:"Haupttreiber",
      pressure_title:"Deformationsmuster unter Druck",
      stability_title:"Kernstabilität",
      metacognition_title:"Selbstwahrnehmungsklarheit",
      metacognition_levels:{ high:"Hoch — Sie kennen normalerweise Ihre Entscheidungsgründe klar", medium:"Mittel — manchmal verstehen Sie es erst im Nachhinein", low:"Niedriger — verstehen oft erst im Nachhinein", vlow:"In Entwicklung — analysieren selten tiefgehend" },
      insight_title:"Systemeinblick",
      insight_body:"Ihr Haupttreiber ist strukturelles Urteil — ein starkes kognitives Asset. Aber das System erkennt, dass Verlustaversion unter Druck eingreifen kann. Dies ist keine Schwäche — es ist ein Muster, das jetzt gesehen und ingenieurmäßig bearbeitet werden kann.",
      sandbox_title:"Empfohlener Trainingspfad",
      irm02_title:"Nächster Schritt: IRM-02",
      irm02_body:"Sehen Sie wie Ihr Wissensrahmen Ihre Treiber beeinflusst",
      irm02_link:"Zu IRM-02 →",
      cockpit_link:"Cockpit ansehen →",
      retry_link:"Diagnose wiederholen",
      growth_label:"Wachstumsrichtung",
    },
  };

  const t = T[safeLang];
  const metacognitionLabel = t.metacognition_levels[metacognition as keyof typeof t.metacognition_levels] ?? "";

  useEffect(() => {
    if (!saved && !sessionStorage.getItem("irm-01_saved_v2")) {
      sessionStorage.setItem("irm-01_saved_v2", "1");
      setSaved(true);
      fetch("/api/mirror/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: "irm-01",
          riskLevel: stability === "low" || stability === "none" ? "high" : stability === "medium" ? "medium" : "low",
          answers: scores,
          vector: { primaryDriver: driver, stability, metacognition, growth },
          topDrivers: [driver],
          signals: [],
        }),
      }).catch(() => {});
    }
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div className="r1-root">
        <div className="r1-inner">
          <div className="r1-badge">{t.badge}</div>
          <h1 className="r1-title">{t.title}</h1>

          {/* Primary driver */}
          <div className="r1-primary" style={{ borderColor: driverInfo.color + "44" }}>
            <div className="r1-primary-label" style={{ color: driverInfo.color }}>{t.primary}</div>
            <div className="r1-primary-name" style={{ color: driverInfo.color }}>{driverInfo.label}</div>
            <p className="r1-primary-desc">{driverInfo.desc}</p>
            <div className="r1-primary-meta">
              <div className="r1-meta-item">
                <span className="r1-meta-label" style={{ color: driverInfo.color }}>✓</span>
                <span>{driverInfo.strength}</span>
              </div>
              <div className="r1-meta-item">
                <span className="r1-meta-label" style={{ color:"#f87171" }}>△</span>
                <span>{driverInfo.risk}</span>
              </div>
            </div>
          </div>

          {/* Driver bar chart */}
          {Object.keys(scores).length > 0 && (
            <div className="r1-bars">
              {Object.entries(scores).sort(([,a],[,b]) => b-a).map(([key, val]) => {
                const info = DRIVER_INFO[safeLang][key as keyof typeof DRIVER_INFO["zh"]];
                if (!info) return null;
                const max = Math.max(...Object.values(scores));
                return (
                  <div key={key} className="r1-bar-row">
                    <div className="r1-bar-label" style={{ color: info.color }}>{info.label}</div>
                    <div className="r1-bar-track">
                      <div className="r1-bar-fill" style={{ width: `${max > 0 ? (val/max)*100 : 0}%`, background: info.color }} />
                    </div>
                    <div className="r1-bar-val" style={{ color: info.color }}>{val}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pressure + Stability */}
          <div className="r1-row2">
            <div className="r1-card">
              <div className="r1-card-label">{t.pressure_title}</div>
              <div className="r1-card-value">{pressureInfo?.label}</div>
              <p className="r1-card-desc">{pressureInfo?.desc}</p>
            </div>
            <div className="r1-card">
              <div className="r1-card-label">{t.stability_title}</div>
              <div className="r1-card-value">{stabilityLabel}</div>
              <div className="r1-card-label" style={{marginTop:"12px"}}>{t.metacognition_title}</div>
              <div className="r1-card-value">{metacognitionLabel}</div>
            </div>
          </div>

          {/* Insight */}
          <div className="r1-insight">
            <div className="r1-insight-label">{t.insight_title}</div>
            <p className="r1-insight-body">{t.insight_body}</p>
          </div>

          {/* Sandbox rec */}
          <div className="r1-sandbox">
            <div className="r1-sandbox-label">{t.sandbox_title}</div>
            <a href="/sandbox" className="r1-sandbox-body" style={{display:"block",textDecoration:"none",cursor:"pointer"}}>→ {sandboxRec} <span style={{color:"#34d399",marginLeft:"4px"}}>↗</span></a>
          </div>

          {/* Actions */}
          <div className="r1-actions">
            <Link href="/mirror/irm-02" className="r1-irm02-btn">
              <div className="r1-irm02-title">{t.irm02_title}</div>
              <div className="r1-irm02-body">{t.irm02_body}</div>
              <div className="r1-irm02-link">{t.irm02_link}</div>
            </Link>
            <div className="r1-secondary-actions">
              <Link href="/cockpit" className="r1-cockpit">{t.cockpit_link}</Link>
              <div style={{marginBottom:"1rem"}}>
                <IRMSaveButton
                  module="irm-01"
                  data={{ primaryDriver: driver, stability, metacognition, growth }}
                  vectorJson={{ primaryDriver: driver, level: stability }}
                  lang={lang as any}
                  isZh={lang === "zh"}
                  serif={lang === "zh" ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif"}
                  mono="'DM Mono',monospace"
                />
              </div>
              <Link href="/mirror/irm-01/check" className="r1-retry">{t.retry_link}</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.r1-root{min-height:100vh;background:#09090f;color:#f0f0f8;font-family:'DM Sans',sans-serif;padding:60px 24px 100px}
.r1-inner{max-width:680px;margin:0 auto}
.r1-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#60a5fa;margin-bottom:14px}
.r1-title{font-family:'Syne',sans-serif;font-size:clamp(24px,4vw,36px);font-weight:800;letter-spacing:-.02em;color:#f0f0f8;margin-bottom:28px;line-height:1.15}
.r1-primary{background:#0e0e16;border:1px solid;border-radius:16px;padding:22px;margin-bottom:20px}
.r1-primary-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}
.r1-primary-name{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;margin-bottom:10px;line-height:1.2}
.r1-primary-desc{font-size:13px;color:#d1d5db;line-height:1.85;margin-bottom:14px}
.r1-primary-meta{display:flex;flex-direction:column;gap:7px}
.r1-meta-item{display:flex;gap:8px;font-size:12px;color:#9ca3af;line-height:1.6}
.r1-meta-label{flex-shrink:0;font-weight:700}
.r1-bars{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:18px;margin-bottom:20px;display:flex;flex-direction:column;gap:10px}
.r1-bar-row{display:flex;align-items:center;gap:10px}
.r1-bar-label{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;width:90px;flex-shrink:0}
.r1-bar-track{flex:1;height:5px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden}
.r1-bar-fill{height:100%;border-radius:3px;transition:width .6s}
.r1-bar-val{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;width:16px;text-align:right;flex-shrink:0}
.r1-row2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px}
@media(max-width:540px){.r1-row2{grid-template-columns:1fr}}
.r1-card{background:#111118;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:16px}
.r1-card-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6b7280;margin-bottom:6px}
.r1-card-value{font-size:13px;color:#f0f0f8;line-height:1.6;margin-bottom:6px}
.r1-card-desc{font-size:12px;color:#6b7280;line-height:1.65}
.r1-insight{background:#0e0e16;border:1px solid rgba(96,165,250,.15);border-radius:14px;padding:18px;margin-bottom:20px}
.r1-insight-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#60a5fa;margin-bottom:8px}
.r1-insight-body{font-size:13px;color:#d1d5db;line-height:1.85;font-style:italic}
.r1-sandbox{background:#111118;border:1px solid rgba(52,211,153,.15);border-radius:12px;padding:16px;margin-bottom:28px}
.r1-sandbox-label{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#34d399;margin-bottom:8px}
.r1-sandbox-body{font-size:13px;color:#d1d5db;line-height:1.7}
.r1-actions{display:flex;flex-direction:column;gap:10px}
.r1-irm02-btn{background:#111118;border:1px solid rgba(96,165,250,.25);border-radius:14px;padding:18px;text-decoration:none;display:block}
.r1-irm02-btn:hover{border-color:rgba(96,165,250,.5)}
.r1-irm02-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#f0f0f8;margin-bottom:4px}
.r1-irm02-body{font-size:12px;color:#6b7280;margin-bottom:8px}
.r1-irm02-link{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#60a5fa}
.r1-secondary-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.r1-cockpit{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#c8a96e;text-decoration:none;border:1px solid rgba(200,169,110,.3);background:rgba(200,169,110,.08);padding:11px 16px;border-radius:10px;text-align:center;display:block}
.r1-retry{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:#6b7280;text-decoration:none;border:1px solid rgba(255,255,255,.08);padding:11px 16px;border-radius:10px;text-align:center;display:block}
.r1-retry:hover{color:#f0f0f8}
`;
