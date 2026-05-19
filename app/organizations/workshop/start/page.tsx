"use client";
// app/organizations/workshop/start/page.tsx

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { createClient } from "@/lib/supabase/client";
import type { Lang } from "@/lib/lang";

const T = {
  zh: {
    back: "← Workshop",
    badge: "ORGANIZATIONS · WORKSHOP",
    title: "战略研讨会",
    subtitle: "结构化决策基础设施会议",
    setup_title: "研讨会设置",
    setup_desc: "在开始之前，描述您的组织和决策背景。此信息为所有六个阶段提供框架。",
    org_name: "组织名称（可选）",
    org_name_ph: "您的公司或团队名称",
    org_type: "组织类型",
    org_types: ["公司", "公共机构", "非政府组织/基金会", "初创企业", "团队/部门", "其他"],
    decision_type: "决策类型",
    decisions: [
      { id: "strategic", label: "战略转型", desc: "方向、定位或商业模式的根本性变化" },
      { id: "resource", label: "资源配置", desc: "重大投资、剥离或结构性资源转移" },
      { id: "structural", label: "结构性变革", desc: "组织设计、治理或流程转型" },
      { id: "market", label: "市场进入/退出", desc: "新地区、产品线或合作伙伴决策" },
      { id: "crisis", label: "危机响应", desc: "在时间和信息受限的压力下做出决策" },
      { id: "other", label: "其他", desc: "需要结构化分析的复杂组织决策" },
    ],
    challenge_label: "决策挑战",
    challenge_ph: "定义真实的组织挑战——而非其症状。组织实际面临什么结构性条件？必须做出什么决策，为什么是现在？",
    format_label: "研讨会格式",
    formats: [
      { id: "sprint", label: "Sprint", duration: "30分钟", desc: "问题定义 + 约束分析", stages: "阶段 1–3" },
      { id: "standard", label: "Standard", duration: "60分钟", desc: "完整分析周期", stages: "阶段 1–5" },
      { id: "full", label: "Full", duration: "90分钟", desc: "完整战略概念输出", stages: "全部阶段" },
    ],
    survival_title: "生存约束评估",
    survival_desc: "战略的首要目标是生存。在开始之前，评估您组织当前的生存余量。",
    survival_q: "当前组织的生存余量如何？",
    survival_opts: [
      { id: "critical", label: "临界", desc: "现金流/资源接近不可承受边界", color: "#f87171" },
      { id: "tight", label: "紧张", desc: "有压力但仍可运作，需要快速行动", color: "#fbbf24" },
      { id: "stable", label: "稳定", desc: "有足够缓冲，可以审慎决策", color: "#60a5fa" },
      { id: "strong", label: "充裕", desc: "资源充足，可以主动探索机会", color: "#34d399" },
    ],
    unknown_title: "未知成本意识",
    unknown_desc: "这个决策中，您认为有多少是您目前还看不见的风险？",
    unknown_opts: [
      { id: "high", label: "很多", desc: "市场/技术/地缘等外部变量高度不确定", color: "#f87171" },
      { id: "medium", label: "一些", desc: "主要风险已知，但仍有盲区", color: "#fbbf24" },
      { id: "low", label: "较少", desc: "风险结构相对清晰，主要变量已识别", color: "#34d399" },
    ],
    submit: "开始研讨会 →",
    submitting: "创建中...",
    required: "请填写决策挑战描述",
    required_type: "请选择决策类型",
  },
  en: {
    back: "← Workshop",
    badge: "ORGANIZATIONS · WORKSHOP",
    title: "Strategic Workshop",
    subtitle: "Structured Decision Infrastructure Session",
    setup_title: "Workshop Setup",
    setup_desc: "Before starting, describe your organization and decision context. This information frames all six stages.",
    org_name: "Organization Name (optional)",
    org_name_ph: "Your company or team name",
    org_type: "Organization Type",
    org_types: ["Company", "Public Institution", "NGO/Foundation", "Startup", "Team/Department", "Other"],
    decision_type: "Decision Type",
    decisions: [
      { id: "strategic", label: "Strategic Transformation", desc: "Fundamental change in direction, positioning, or business model" },
      { id: "resource", label: "Resource Allocation", desc: "Major investment, divestiture, or structural resource shift" },
      { id: "structural", label: "Structural Change", desc: "Organizational design, governance, or process transformation" },
      { id: "market", label: "Market Entry/Exit", desc: "New region, product line, or partnership decision" },
      { id: "crisis", label: "Crisis Response", desc: "Decision under time and information constraints" },
      { id: "other", label: "Other", desc: "Complex organizational decision requiring structured analysis" },
    ],
    challenge_label: "Decision Challenge",
    challenge_ph: "Define the real organizational challenge — not the symptom. What structural conditions does the organization actually face? What decision must be made, and why now?",
    format_label: "Workshop Format",
    formats: [
      { id: "sprint", label: "Sprint", duration: "30 min", desc: "Problem definition + constraint analysis", stages: "Stages 1–3" },
      { id: "standard", label: "Standard", duration: "60 min", desc: "Full analytical cycle", stages: "Stages 1–5" },
      { id: "full", label: "Full", duration: "90 min", desc: "Complete strategy concept output", stages: "All stages" },
    ],
    survival_title: "Survivability Assessment",
    survival_desc: "Strategy begins with survival. Before starting, assess your organization's current survival margin.",
    survival_q: "What is the organization's current survival margin?",
    survival_opts: [
      { id: "critical", label: "Critical", desc: "Cash flow / resources approaching unacceptable boundary", color: "#f87171" },
      { id: "tight", label: "Tight", desc: "Under pressure but operational, requires rapid action", color: "#fbbf24" },
      { id: "stable", label: "Stable", desc: "Sufficient buffer, can make deliberate decisions", color: "#60a5fa" },
      { id: "strong", label: "Strong", desc: "Ample resources, can proactively explore opportunities", color: "#34d399" },
    ],
    unknown_title: "Unknown Cost Awareness",
    unknown_desc: "In this decision, how much do you estimate is still invisible risk?",
    unknown_opts: [
      { id: "high", label: "High", desc: "Market / technology / geopolitical variables highly uncertain", color: "#f87171" },
      { id: "medium", label: "Medium", desc: "Key risks known, but blind spots remain", color: "#fbbf24" },
      { id: "low", label: "Low", desc: "Risk structure relatively clear, key variables identified", color: "#34d399" },
    ],
    submit: "Start Workshop →",
    submitting: "Creating...",
    required: "Please describe the decision challenge",
    required_type: "Please select a decision type",
  },
  de: {
    back: "← Workshop",
    badge: "ORGANISATIONEN · WORKSHOP",
    title: "Strategischer Workshop",
    subtitle: "Strukturierte Entscheidungsinfrastruktur-Session",
    setup_title: "Workshop-Einrichtung",
    setup_desc: "Beschreiben Sie Ihre Organisation und den Entscheidungskontext, bevor Sie beginnen.",
    org_name: "Organisationsname (optional)",
    org_name_ph: "Ihr Unternehmen oder Teamname",
    org_type: "Organisationstyp",
    org_types: ["Unternehmen", "Öffentliche Institution", "NGO/Stiftung", "Startup", "Team/Abteilung", "Sonstiges"],
    decision_type: "Entscheidungstyp",
    decisions: [
      { id: "strategic", label: "Strategische Transformation", desc: "Grundlegende Änderung der Ausrichtung oder des Geschäftsmodells" },
      { id: "resource", label: "Ressourcenallokation", desc: "Große Investition, Veräußerung oder strukturelle Ressourcenverschiebung" },
      { id: "structural", label: "Struktureller Wandel", desc: "Organisationsdesign, Governance oder Prozesstransformation" },
      { id: "market", label: "Markteintritt/-austritt", desc: "Neue Region, Produktlinie oder Partnerschaftsentscheidung" },
      { id: "crisis", label: "Krisenreaktion", desc: "Entscheidung unter Zeit- und Informationsbeschränkungen" },
      { id: "other", label: "Sonstiges", desc: "Komplexe Organisationsentscheidung" },
    ],
    challenge_label: "Entscheidungsherausforderung",
    challenge_ph: "Definieren Sie die echte Herausforderung — nicht das Symptom.",
    format_label: "Workshop-Format",
    formats: [
      { id: "sprint", label: "Sprint", duration: "30 Min", desc: "Problemdefinition + Constraint-Analyse", stages: "Phasen 1–3" },
      { id: "standard", label: "Standard", duration: "60 Min", desc: "Vollständiger analytischer Zyklus", stages: "Phasen 1–5" },
      { id: "full", label: "Full", duration: "90 Min", desc: "Vollständiger Strategy Concept Output", stages: "Alle Phasen" },
    ],
    survival_title: "Überlebensfähigkeitsbewertung",
    survival_desc: "Strategie beginnt mit Überleben. Bewerten Sie den aktuellen Überlebensspielraum Ihrer Organisation.",
    survival_q: "Wie ist der aktuelle Überlebensspielraum der Organisation?",
    survival_opts: [
      { id: "critical", label: "Kritisch", desc: "Cashflow / Ressourcen nähern sich der nicht tragbaren Grenze", color: "#f87171" },
      { id: "tight", label: "Angespannt", desc: "Unter Druck, aber betriebsfähig", color: "#fbbf24" },
      { id: "stable", label: "Stabil", desc: "Ausreichender Puffer für bedachte Entscheidungen", color: "#60a5fa" },
      { id: "strong", label: "Stark", desc: "Ausreichende Ressourcen für proaktive Erkundung", color: "#34d399" },
    ],
    unknown_title: "Unbekannte Kostenbewusstsein",
    unknown_desc: "Wie viel unsichtbares Risiko schätzen Sie in dieser Entscheidung?",
    unknown_opts: [
      { id: "high", label: "Hoch", desc: "Markt / Technologie / geopolitische Variablen sehr unsicher", color: "#f87171" },
      { id: "medium", label: "Mittel", desc: "Hauptrisiken bekannt, aber blinde Flecken bleiben", color: "#fbbf24" },
      { id: "low", label: "Niedrig", desc: "Risikostruktur relativ klar", color: "#34d399" },
    ],
    submit: "Workshop starten →",
    submitting: "Erstellen...",
    required: "Bitte beschreiben Sie die Entscheidungsherausforderung",
    required_type: "Bitte wählen Sie einen Entscheidungstyp",
  },
};

export default function WorkshopStartPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";
  const t = T[safeLang];
  const router = useRouter();

  const [orgName, setOrgName]         = useState("");
  const [orgType, setOrgType]         = useState(0);
  const [decisionType, setDecision]   = useState("");
  const [challenge, setChallenge]     = useState("");
  const [format, setFormat]           = useState("standard");
  const [survival, setSurvival]       = useState("stable");
  const [unknownCost, setUnknown]     = useState("medium");
  const [loading, setLoading]         = useState(false);
  const [errors, setErrors]           = useState<string[]>([]);

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";

  const handleSubmit = async () => {
    const errs: string[] = [];
    if (!challenge.trim()) errs.push(t.required);
    if (!decisionType) errs.push(t.required_type);
    if (errs.length > 0) { setErrors(errs); return; }

    setLoading(true);
    setErrors([]);

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      const id = `ws_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;

      const { error } = await supabase.from("org_irm_sessions").insert({
        id,
        org_id: null,
        created_by: user?.id ?? null,
        title: orgName.trim() || `${t.decisions.find(d=>d.id===decisionType)?.label ?? decisionType}`,
        description: challenge.trim(),
        decision_context: JSON.stringify({
          orgType: t.org_types[orgType],
          decisionType,
          format,
          survivalMargin: survival,
          unknownCostLevel: unknownCost,
        }),
        format,
        status: "active",
        stage: 1,
        stage_data: {},
        participants: [],
        output: {},
      });

      if (error) throw error;
      router.push(`/organizations/workshop/session/${id}`);
    } catch (e: any) {
      setErrors([e.message ?? "Error creating session"]);
      setLoading(false);
    }
  };

  const survivalColor = t.survival_opts.find(o => o.id === survival)?.color ?? gold;
  const unknownColor  = t.unknown_opts.find(o => o.id === unknownCost)?.color ?? gold;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        .ws-opt { transition: border-color .15s, background .15s; cursor: pointer; }
        .ws-opt:hover { border-color: rgba(200,169,110,.35) !important; }
        textarea:focus, input:focus { outline: none; border-color: rgba(200,169,110,.5) !important; }
        select:focus { outline: none; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/organizations/workshop" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            {t.back}
          </Link>

          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: ".5rem" }}>{t.badge}</p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 200, color: "#f0ede6", marginBottom: ".5rem", letterSpacing: "-.01em" }}>{t.title}</h1>
          <p style={{ fontSize: ".88rem", color: "#6b6860", lineHeight: 1.8, marginBottom: "3rem" }}>{t.subtitle}</p>

          {/* Setup section */}
          <div style={{ padding: "1.5rem 1.75rem", border: "1px solid #1a1a22", background: "#0d0d14", marginBottom: "2rem" }}>
            <p style={{ fontSize: ".6rem", letterSpacing: ".2em", color: gold, textTransform: "uppercase", marginBottom: ".5rem" }}>{t.setup_title}</p>
            <p style={{ fontSize: ".75rem", color: "#5a5850", lineHeight: 1.7, marginBottom: "1.5rem" }}>{t.setup_desc}</p>

            {/* Org name */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".12em", color: "#6b6860", textTransform: "uppercase", marginBottom: ".5rem" }}>{t.org_name}</label>
              <input type="text" value={orgName} onChange={e => setOrgName(e.target.value)} placeholder={t.org_name_ph}
                style={{ width: "100%", padding: ".75rem 1rem", background: "#09090f", border: "1px solid #1a1a22", color: "#e8e6e0", fontFamily: mono, fontSize: ".78rem", boxSizing: "border-box" }} />
            </div>

            {/* Org type */}
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".12em", color: "#6b6860", textTransform: "uppercase", marginBottom: ".5rem" }}>{t.org_type}</label>
              <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                {t.org_types.map((ot, i) => (
                  <button key={i} onClick={() => setOrgType(i)}
                    style={{ fontSize: ".68rem", padding: ".4rem .9rem", background: orgType===i ? "rgba(200,169,110,.1)" : "#09090f", border: `1px solid ${orgType===i ? gold : "#1a1a22"}`, color: orgType===i ? gold : "#5a5850", cursor: "pointer", transition: "all .15s" }}>
                    {ot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Decision type */}
          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".12em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".75rem" }}>{t.decision_type}</label>
            <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
              {t.decisions.map(d => {
                const sel = decisionType === d.id;
                return (
                  <button key={d.id} onClick={() => setDecision(d.id)} className="ws-opt"
                    style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: ".9rem 1.25rem", background: sel ? "rgba(200,169,110,.06)" : "#0d0d14", border: `1px solid ${sel ? gold : "#1a1a22"}`, textAlign: "left" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sel ? gold : "#2a2a38", flexShrink: 0, marginTop: 4 }} />
                    <div>
                      <div style={{ fontSize: ".72rem", color: sel ? gold : "#9a9890", marginBottom: ".2rem", fontWeight: sel ? 600 : 400 }}>{d.label}</div>
                      <div style={{ fontSize: ".68rem", color: "#4b5563", lineHeight: 1.5 }}>{d.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Challenge */}
          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".12em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".5rem" }}>{t.challenge_label}</label>
            <textarea value={challenge} onChange={e => setChallenge(e.target.value)} placeholder={t.challenge_ph} rows={5}
              style={{ width: "100%", padding: "1rem 1.25rem", background: "#0d0d14", border: "1px solid #1a1a22", color: "#e8e6e0", fontFamily: mono, fontSize: ".78rem", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box" }} />
          </div>

          {/* Format */}
          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: ".58rem", letterSpacing: ".12em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".75rem" }}>{t.format_label}</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: ".5rem" }}>
              {t.formats.map(f => {
                const sel = format === f.id;
                return (
                  <button key={f.id} onClick={() => setFormat(f.id)}
                    style={{ padding: "1rem", background: sel ? "rgba(200,169,110,.08)" : "#0d0d14", border: `1px solid ${sel ? gold : "#1a1a22"}`, textAlign: "left", cursor: "pointer" }}>
                    <div style={{ fontFamily: serif, fontSize: "1.1rem", fontWeight: 200, color: sel ? gold : "#5a5850", marginBottom: ".25rem" }}>{f.duration}</div>
                    <div style={{ fontSize: ".68rem", color: sel ? gold : "#4b5563", fontWeight: sel ? 600 : 400, marginBottom: ".25rem" }}>{f.label}</div>
                    <div style={{ fontSize: ".62rem", color: "#3a3a48", lineHeight: 1.5 }}>{f.stages}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Survival margin */}
          <div style={{ padding: "1.5rem 1.75rem", border: `1px solid ${survivalColor}22`, background: `${survivalColor}06`, marginBottom: "1.5rem" }}>
            <p style={{ fontSize: ".58rem", letterSpacing: ".2em", color: survivalColor, textTransform: "uppercase", marginBottom: ".4rem" }}>{t.survival_title}</p>
            <p style={{ fontSize: ".72rem", color: "#5a5850", lineHeight: 1.6, marginBottom: "1rem" }}>{t.survival_desc}</p>
            <p style={{ fontSize: ".72rem", color: "#9a9890", marginBottom: ".75rem" }}>{t.survival_q}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".5rem" }}>
              {t.survival_opts.map(o => {
                const sel = survival === o.id;
                return (
                  <button key={o.id} onClick={() => setSurvival(o.id)}
                    style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", padding: ".85rem 1rem", background: sel ? `${o.color}08` : "#09090f", border: `1px solid ${sel ? o.color : "#1a1a22"}`, textAlign: "left", cursor: "pointer" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sel ? o.color : "#2a2a38", flexShrink: 0, marginTop: 3 }} />
                    <div>
                      <div style={{ fontSize: ".68rem", color: sel ? o.color : "#6b6860", marginBottom: ".2rem", fontWeight: sel ? 600 : 400 }}>{o.label}</div>
                      <div style={{ fontSize: ".62rem", color: "#3a3a48", lineHeight: 1.4 }}>{o.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unknown cost */}
          <div style={{ padding: "1.5rem 1.75rem", border: `1px solid ${unknownColor}22`, background: `${unknownColor}06`, marginBottom: "2.5rem" }}>
            <p style={{ fontSize: ".58rem", letterSpacing: ".2em", color: unknownColor, textTransform: "uppercase", marginBottom: ".4rem" }}>{t.unknown_title}</p>
            <p style={{ fontSize: ".72rem", color: "#5a5850", lineHeight: 1.6, marginBottom: "1rem" }}>{t.unknown_desc}</p>
            <div style={{ display: "flex", gap: ".5rem" }}>
              {t.unknown_opts.map(o => {
                const sel = unknownCost === o.id;
                return (
                  <button key={o.id} onClick={() => setUnknown(o.id)}
                    style={{ flex: 1, display: "flex", flexDirection: "column", gap: ".3rem", padding: ".85rem 1rem", background: sel ? `${o.color}08` : "#09090f", border: `1px solid ${sel ? o.color : "#1a1a22"}`, textAlign: "left", cursor: "pointer" }}>
                    <div style={{ fontSize: ".68rem", color: sel ? o.color : "#6b6860", fontWeight: sel ? 600 : 400 }}>{o.label}</div>
                    <div style={{ fontSize: ".62rem", color: "#3a3a48", lineHeight: 1.4 }}>{o.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div style={{ padding: ".75rem 1rem", border: "1px solid #f87171", background: "rgba(248,113,113,.06)", marginBottom: "1.5rem" }}>
              {errors.map((e, i) => <p key={i} style={{ fontSize: ".7rem", color: "#f87171" }}>{e}</p>)}
            </div>
          )}

          {/* Submit */}
          <button onClick={handleSubmit} disabled={loading}
            style={{ display: "inline-flex", alignItems: "center", gap: ".75rem", padding: ".9rem 2.5rem", background: loading ? "#1a1a22" : gold, color: loading ? "#3a3a48" : "#0a0806", fontFamily: mono, fontSize: ".7rem", letterSpacing: ".15em", textTransform: "uppercase", border: "none", cursor: loading ? "not-allowed" : "pointer", transition: "all .2s" }}>
            {loading ? t.submitting : t.submit}
          </button>

        </div>
      </div>
    </>
  );
}


