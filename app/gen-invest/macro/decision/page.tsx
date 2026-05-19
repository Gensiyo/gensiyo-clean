"use client";
// app/gen-invest/macro/decision/page.tsx
// MacroIRM — Systemic Coupling Analysis Tool

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const T = {
  zh: {
    back: "← Gen-Invest · Macro",
    badge: "MacroIRM · 系统耦合分析",
    title: "宏观结构分析",
    subtitle: "超越叙事——看清系统的耦合结构与调整窗口",
    desc: "描述你想分析的宏观情境。MacroIRM 将用耦合框架分析其结构性约束、调整窗口状态和杠杆点。",
    context_label: "情境描述",
    context_ph: "例如：欧盟AI监管框架对欧洲科技行业的长期结构影响\n或：中国人口结构变化与教育系统的耦合风险\n或：美联储货币政策的路径依赖与调整窗口\n\n描述越具体，分析越深入。",
    domains_label: "分析维度",
    domains_desc: "选择最相关的耦合域（可多选）",
    domains: [
      { id: "institutional",  label: "制度耦合",   desc: "政策系统、监管框架、机构锁定" },
      { id: "talent",         label: "人才教育",   desc: "能力管道、认知资本分配、技能错配" },
      { id: "narrative",      label: "叙事结构",   desc: "主流叙事的盲区、极化机制、框架失效" },
      { id: "cognitive",      label: "认知资本",   desc: "决策能力分配、治理质量、认知不平等" },
      { id: "geopolitical",   label: "地缘政治",   desc: "国家间耦合、供应链风险、制度匹配度、资本逻辑差异" },
      { id: "structural_fit", label: "结构性位置", desc: "项目/组织与制度环境的长期匹配度——应该嵌入哪里？" },
    ],
    window_label: "调整窗口评估",
    window_desc: "你认为这个情境的调整窗口目前处于哪个阶段？",
    windows: [
      { id: "open",     label: "开放",   desc: "干预仍然可行，惯性尚未形成" },
      { id: "narrowing",label: "收窄中", desc: "调整成本上升，窗口正在关闭" },
      { id: "critical", label: "临界",   desc: "需要重大事件才能触发调整" },
      { id: "closed",   label: "关闭",   desc: "代际尺度的变化，无法在当代政治框架内解决" },
    ],
    horizon_label: "时间视野",
    horizons: ["10年内", "10-30年", "30-50年", "50年以上"],
    purpose_label: "分析目的",
    purposes: ["政策研究", "战略规划", "投资判断", "学术研究", "个人理解", "真实情境分析"],
    submit: "生成耦合分析 →",
    submitting: "分析生成中...",
    required: "请填写情境描述",
  },
  en: {
    back: "← Gen-Invest · Macro",
    badge: "MacroIRM · Systemic Coupling Analysis",
    title: "Macro Structural Analysis",
    subtitle: "Beyond narrative — see the coupling structure and adjustment window of a system",
    desc: "Describe the macro situation you want to analyze. MacroIRM will apply the coupling framework to assess structural constraints, adjustment window status, and leverage points.",
    context_label: "Situation Description",
    context_ph: "E.g.: The long-term structural impact of EU AI regulation on European tech industry\nOr: US-China technology decoupling — coupling structure and adjustment window\nOr: Path dependency in Fed monetary policy — what would force a genuine structural change?\n\nMore specific descriptions produce deeper analysis.",
    domains_label: "Analysis Dimensions",
    domains_desc: "Select the most relevant coupling domains (multiple)",
    domains: [
      { id: "institutional",  label: "Institutional Coupling",  desc: "Policy systems, regulatory frameworks, institutional lock-in" },
      { id: "talent",         label: "Talent & Education",      desc: "Capability pipelines, cognitive capital distribution, skills mismatch" },
      { id: "narrative",      label: "Narrative Structure",     desc: "Mainstream narrative blind spots, polarization mechanics, framework failure" },
      { id: "cognitive",      label: "Cognitive Capital",       desc: "Decision capacity distribution, governance quality, cognitive inequality" },
      { id: "geopolitical",   label: "Geopolitical Coupling",   desc: "Cross-national coupling, supply chain risk, institutional fit, capital logic differences" },
      { id: "structural_fit", label: "Structural Positioning",  desc: "Long-term fit between project/org and institutional environment — where to embed?" },
    ],
    window_label: "Adjustment Window Assessment",
    window_desc: "Where do you believe this situation's adjustment window currently is?",
    windows: [
      { id: "open",      label: "Open",     desc: "Intervention still viable, inertia not yet locked in" },
      { id: "narrowing", label: "Narrowing", desc: "Adjustment costs rising, window closing" },
      { id: "critical",  label: "Critical",  desc: "Requires a major forcing event to trigger adjustment" },
      { id: "closed",    label: "Closed",    desc: "Generational-scale change, unsolvable within current political generation" },
    ],
    horizon_label: "Time Horizon",
    horizons: ["Within 10 years", "10-30 years", "30-50 years", "50+ years"],
    purpose_label: "Analysis Purpose",
    purposes: ["Policy Research", "Strategic Planning", "Investment Judgment", "Academic Research", "Personal Understanding", "Real Situation Analysis"],
    submit: "Generate Coupling Analysis →",
    submitting: "Generating analysis...",
    required: "Please provide a situation description",
  },
  de: {
    back: "← Gen-Invest · Makro",
    badge: "MacroIRM · Systemische Kopplungsanalyse",
    title: "Makrostrukturelle Analyse",
    subtitle: "Jenseits der Narrative — die Kopplungsstruktur und das Anpassungsfenster eines Systems erkennen",
    desc: "Beschreiben Sie die Makrosituation, die Sie analysieren möchten.",
    context_label: "Situationsbeschreibung",
    context_ph: "z.B.: Die langfristigen strukturellen Auswirkungen der EU-KI-Regulierung auf die europäische Technologiebranche\n\nJe spezifischer die Beschreibung, desto tiefer die Analyse.",
    domains_label: "Analysedimensionen",
    domains_desc: "Wählen Sie die relevantesten Kopplungsdomänen (Mehrfachauswahl)",
    domains: [
      { id: "institutional",  label: "Institutionelle Kopplung",    desc: "Politiksysteme, Regulierungsrahmen, institutionelle Einschließung" },
      { id: "talent",         label: "Talent & Bildung",           desc: "Fähigkeitspipeline, kognitive Kapitalverteilung, Kompetenzfehlanpassung" },
      { id: "narrative",      label: "Narrativstruktur",           desc: "Blinde Flecken des Mainstream-Narrativs, Polarisierungsmechanismen" },
      { id: "cognitive",      label: "Kognitives Kapital",         desc: "Entscheidungskapazitätsverteilung, Governance-Qualität" },
      { id: "geopolitical",   label: "Geopolitische Kopplung",     desc: "Länderübergreifende Kopplung, Lieferkettenrisiken, institutionelle Passform" },
      { id: "structural_fit", label: "Strukturelle Positionierung",desc: "Langfristige Passung zwischen Projekt/Org und institutionellem Umfeld" },],
    window_label: "Anpassungsfensterbewertung",
    window_desc: "Wo befindet sich Ihrer Meinung nach das Anpassungsfenster dieser Situation?",
    windows: [
      { id: "open",      label: "Offen",         desc: "Eingriff noch möglich, Trägheit noch nicht gesperrt" },
      { id: "narrowing", label: "Verengernd",     desc: "Anpassungskosten steigen, Fenster schließt sich" },
      { id: "critical",  label: "Kritisch",       desc: "Erfordert ein großes Ereignis zum Auslösen" },
      { id: "closed",    label: "Geschlossen",    desc: "Generationaler Wandel, unlösbar im aktuellen politischen Rahmen" },
    ],
    horizon_label: "Zeithorizont",
    horizons: ["Innerhalb von 10 Jahren", "10-30 Jahre", "30-50 Jahre", "50+ Jahre"],
    purpose_label: "Analysezweck",
    purposes: ["Politikforschung", "Strategische Planung", "Investitionsurteil", "Akademische Forschung", "Persönliches Verständnis", "Reale Situationsanalyse"],
    submit: "Kopplungsanalyse generieren →",
    submitting: "Analyse wird generiert...",
    required: "Bitte geben Sie eine Situationsbeschreibung ein",
  },
};

export default function MacroAnalysisPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";
  const router = useRouter();
  const t = T[safeLang];

  const [context, setContext]     = useState("");
  const [domains, setDomains]     = useState<string[]>(["institutional"]);
  const [window_, setWindow]      = useState("narrowing");
  const [horizon, setHorizon]     = useState(0);
  const [purpose, setPurpose]     = useState(0);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";

  const toggleDomain = (id: string) => {
    setDomains(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!context.trim()) { setError(t.required); return; }
    setError("");
    setLoading(true);

    try {
      // Build analysis prompt
      const prompt = encodeURIComponent(context.trim());
      const domainsParam = domains.join(",");
      const windowParam = window_;
      const horizonParam = horizon;
      const purposeParam = purpose;
      const langParam = safeLang;

      router.push(
        `/gen-invest/macro/decision/result?ctx=${prompt}&domains=${domainsParam}&window=${windowParam}&horizon=${horizonParam}&purpose=${purposeParam}&lang=${langParam}`
      );
    } catch {
      setError("Error");
      setLoading(false);
    }
  };

  const windowColors: Record<string, string> = {
    open: "#34d399", narrowing: "#fbbf24", critical: "#f97316", closed: "#f87171"
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        .mi-opt { transition: border-color .15s, background .15s; cursor: pointer; }
        .mi-opt:hover { border-color: rgba(200,169,110,.4) !important; }
        .mi-opt.selected { border-color: var(--c) !important; background: rgba(var(--cr),.08) !important; }
        textarea:focus { outline: none; border-color: rgba(200,169,110,.5) !important; }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/gen-invest/macro" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "3rem" }}>
            {t.back}
          </Link>

          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: ".75rem" }}>
            {t.badge}
          </p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 200, color: "#f0ede6", marginBottom: ".75rem", letterSpacing: "-.01em" }}>
            {t.title}
          </h1>
          <p style={{ fontSize: ".88rem", color: "#6b6860", lineHeight: 1.8, marginBottom: "3rem" }}>
            {t.subtitle}
          </p>

          {/* Context input */}
          <div style={{ marginBottom: "2.5rem" }}>
            <label style={{ display: "block", fontSize: ".6rem", letterSpacing: ".15em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".75rem" }}>
              {t.context_label}
            </label>
            <textarea
              value={context}
              onChange={e => setContext(e.target.value)}
              placeholder={t.context_ph}
              rows={6}
              style={{ width: "100%", padding: "1rem 1.25rem", background: "#0d0d14", border: "1px solid #1a1a22", color: "#e8e6e0", fontFamily: mono, fontSize: ".78rem", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box" }}
            />
            {error && <p style={{ fontSize: ".65rem", color: "#f87171", marginTop: ".5rem" }}>{error}</p>}
          </div>

          {/* Domains */}
          <div style={{ marginBottom: "2.5rem" }}>
            <label style={{ display: "block", fontSize: ".6rem", letterSpacing: ".15em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".3rem" }}>
              {t.domains_label}
            </label>
            <p style={{ fontSize: ".72rem", color: "#4b5563", marginBottom: "1rem" }}>{t.domains_desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
              {t.domains.map(d => {
                const sel = domains.includes(d.id);
                return (
                  <button key={d.id} onClick={() => toggleDomain(d.id)}
                    className={`mi-opt${sel?" selected":""}`}
                    style={{ padding: "1rem 1.25rem", background: sel ? "rgba(200,169,110,.06)" : "#0d0d14", border: `1px solid ${sel ? gold : "#1a1a22"}`, textAlign: "left", "--c": gold, "--cr": "200,169,110" } as React.CSSProperties}>
                    <div style={{ fontSize: ".65rem", letterSpacing: ".1em", color: sel ? gold : "#5a5850", marginBottom: ".3rem", fontWeight: sel ? 600 : 400 }}>{d.label}</div>
                    <div style={{ fontSize: ".68rem", color: "#4b5563", lineHeight: 1.5 }}>{d.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Adjustment window */}
          <div style={{ marginBottom: "2.5rem" }}>
            <label style={{ display: "block", fontSize: ".6rem", letterSpacing: ".15em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".3rem" }}>
              {t.window_label}
            </label>
            <p style={{ fontSize: ".72rem", color: "#4b5563", marginBottom: "1rem" }}>{t.window_desc}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
              {t.windows.map(w => {
                const sel = window_ === w.id;
                const c = windowColors[w.id];
                return (
                  <button key={w.id} onClick={() => setWindow(w.id)}
                    className={`mi-opt${sel?" selected":""}`}
                    style={{ display: "flex", alignItems: "center", gap: "1rem", padding: ".85rem 1.25rem", background: sel ? `${c}08` : "#0d0d14", border: `1px solid ${sel ? c : "#1a1a22"}`, textAlign: "left" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sel ? c : "#2a2a38", flexShrink: 0, transition: "background .2s" }} />
                    <div>
                      <div style={{ fontSize: ".65rem", letterSpacing: ".1em", color: sel ? c : "#5a5850", marginBottom: ".2rem", fontWeight: sel ? 600 : 400 }}>{w.label}</div>
                      <div style={{ fontSize: ".68rem", color: "#4b5563", lineHeight: 1.5 }}>{w.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizon + Purpose */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "3rem" }}>
            <div>
              <label style={{ display: "block", fontSize: ".6rem", letterSpacing: ".15em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".75rem" }}>
                {t.horizon_label}
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: ".4rem" }}>
                {t.horizons.map((h, i) => (
                  <button key={i} onClick={() => setHorizon(i)}
                    style={{ padding: ".6rem 1rem", background: horizon===i ? "rgba(200,169,110,.08)" : "#0d0d14", border: `1px solid ${horizon===i ? gold : "#1a1a22"}`, textAlign: "left", fontSize: ".72rem", color: horizon===i ? gold : "#5a5850", cursor: "pointer", transition: "all .15s" }}>
                    {h}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: ".6rem", letterSpacing: ".15em", color: "#9a9890", textTransform: "uppercase", marginBottom: ".75rem" }}>
                {t.purpose_label}
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: ".4rem" }}>
                {t.purposes.map((p, i) => (
                  <button key={i} onClick={() => setPurpose(i)}
                    style={{ padding: ".6rem 1rem", background: purpose===i ? "rgba(200,169,110,.08)" : "#0d0d14", border: `1px solid ${purpose===i ? gold : "#1a1a22"}`, textAlign: "left", fontSize: ".72rem", color: purpose===i ? gold : "#5a5850", cursor: "pointer", transition: "all .15s" }}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading || !context.trim()}
            style={{ display: "inline-flex", alignItems: "center", gap: ".75rem", padding: ".9rem 2.5rem", background: loading || !context.trim() ? "#1a1a22" : gold, color: loading || !context.trim() ? "#3a3a48" : "#0a0806", fontFamily: mono, fontSize: ".7rem", letterSpacing: ".15em", textTransform: "uppercase", border: "none", cursor: loading || !context.trim() ? "not-allowed" : "pointer", transition: "all .2s" }}>
            {loading ? t.submitting : t.submit}
          </button>

        </div>
      </div>
    </>
  );
}

