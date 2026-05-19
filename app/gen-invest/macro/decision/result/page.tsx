"use client";
// app/gen-invest/macro/decision/result/page.tsx
// MacroIRM — AI-powered coupling analysis result

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";

const DOMAIN_NAMES: Record<string, Record<Lang, string>> = {
  institutional: { zh: "制度耦合", en: "Institutional Coupling", de: "Institutionelle Kopplung" },
  talent:        { zh: "人才教育", en: "Talent & Education",     de: "Talent & Bildung" },
  narrative:     { zh: "叙事结构", en: "Narrative Structure",    de: "Narrativstruktur" },
  cognitive:     { zh: "认知资本", en: "Cognitive Capital",      de: "Kognitives Kapital" },
};

const WINDOW_LABELS: Record<string, Record<Lang, string>> = {
  open:      { zh: "开放", en: "Open", de: "Offen" },
  narrowing: { zh: "收窄中", en: "Narrowing", de: "Verengernd" },
  critical:  { zh: "临界", en: "Critical", de: "Kritisch" },
  closed:    { zh: "关闭", en: "Closed", de: "Geschlossen" },
};

const WINDOW_COLORS: Record<string, string> = {
  open: "#34d399", narrowing: "#fbbf24", critical: "#f97316", closed: "#f87171"
};

function buildPrompt(ctx: string, domains: string[], window_: string, horizon: number, purpose: number, lang: Lang): string {
  const horizonLabels = {
    zh: ["10年内", "10-30年", "30-50年", "50年以上"],
    en: ["Within 10 years", "10-30 years", "30-50 years", "50+ years"],
    de: ["Innerhalb von 10 Jahren", "10-30 Jahre", "30-50 Jahre", "50+ Jahre"],
  };
  const purposeLabels = {
    zh: ["政策研究", "战略规划", "投资判断", "学术研究", "个人理解"],
    en: ["Policy Research", "Strategic Planning", "Investment Judgment", "Academic Research", "Personal Understanding"],
    de: ["Politikforschung", "Strategische Planung", "Investitionsurteil", "Akademische Forschung", "Persönliches Verständnis"],
  };

  const domainNames = domains.map(d => DOMAIN_NAMES[d]?.[lang] ?? d).join("、");
  const windowLabel = WINDOW_LABELS[window_]?.[lang] ?? window_;
  const horizonLabel = horizonLabels[lang][horizon];
  const purposeLabel = purposeLabels[lang][purpose];

  if (lang === "zh") {
    return `你是 GENSIYO 的宏观耦合分析引擎。使用耦合框架对以下情境进行结构性分析。

**情境描述：**
${ctx}

**分析参数：**
- 分析维度：${domainNames}
- 用户判断的调整窗口状态：${windowLabel}
- 时间视野：${horizonLabel}
- 分析目的：${purposeLabel}

**耦合框架（必须使用）：**
耦合分析从四个维度评估系统：
1. 制度耦合：政策系统、监管框架、机构锁定
2. 人才教育耦合：能力管道、认知资本分配
3. 叙事耦合：主流叙事的盲区、框架失效
4. 认知资本分配：决策能力分配、治理质量

**严格要求：只输出 JSON，第一个字符必须是 {，最后一个字符必须是 }，不要有任何解释、标题、前缀或 markdown 标记：**
{
  "situation_title": "简短的情境标题（15字以内）",
  "coupling_domains": [
    {
      "domain": "domain_id（institutional/talent/narrative/cognitive之一）",
      "name": "中文名称",
      "coupling_level": "high/medium/low",
      "inertia_source": "惯性来源（1-2句）",
      "failure_signature": "失效信号（1-2句）",
      "adjustment_difficulty": "调整难度描述（1句）"
    }
  ],
  "window_assessment": {
    "current_phase": "open/narrowing/critical/closed",
    "phase_label": "中文标签",
    "reasoning": "调整窗口评估的理由（2-3句）",
    "forcing_events": ["可能触发调整的事件1", "可能触发调整的事件2"],
    "years_remaining": "估计剩余窗口时间（如'5-10年'或'已关闭'）"
  },
  "leverage_points": [
    {
      "domain": "domain_id",
      "intervention": "干预点描述（1-2句）",
      "feasibility": "high/medium/low",
      "timeframe": "干预的时间框架"
    }
  ],
  "structural_insight": "最核心的结构性洞察（2-3句，不是描述，是分析）",
  "blind_spots": ["主流分析可能忽视的盲区1", "盲区2"],
  "cognitive_signal": "对这个情境的认知信号——观察者容易在哪里产生确认偏误（1-2句）",
  "structural_positioning": {
    "best_fit_environment": "这个情境中的项目/组织最适合嵌入的制度环境——哪种国家结构或治理文化更支持长期稳定发展？（1-2句）",
    "geopolitical_risks": ["主要地缘政治耦合风险1", "风险2"],
    "long_term_relevance": "这个方向的长期结构性相关度——受益者需求是否稳定？制度匹配度如何？（1-2句）"
  },
  "innovation_emergence": [
    {
      "domain": "domain_id",
      "description": "在这个系统的耦合结构里，哪里正在松动？哪些新的可能性正在涌现？（1-2句）",
      "condition": "这种涌现依赖什么条件？"
    }
  ],
  "future_signals": [
    {
      "signal": "弱信号描述（1句）",
      "trigger_condition": "它在什么条件下可能变成主导趋势？",
      "strategic_implication": "对企业或政策的战略含义（1句）"
    }
  ]
}`;
  }

  return `You are GENSIYO's macro coupling analysis engine. Apply the coupling framework to structurally analyze the following situation.

**Situation:**
${ctx}

**Analysis parameters:**
- Domains: ${domainNames}
- User-assessed adjustment window: ${windowLabel}
- Time horizon: ${horizonLabel}
- Purpose: ${purposeLabel}

**Coupling framework:**
1. Institutional coupling: policy systems, regulatory frameworks, institutional lock-in
2. Talent & education coupling: capability pipelines, cognitive capital distribution
3. Narrative coupling: mainstream narrative blind spots, framework failure
4. Cognitive capital distribution: decision capacity, governance quality

**Output ONLY valid JSON, no other text:**
{
  "situation_title": "Short title (under 10 words)",
  "coupling_domains": [
    {
      "domain": "domain_id (institutional/talent/narrative/cognitive)",
      "name": "English name",
      "coupling_level": "high/medium/low",
      "inertia_source": "Source of inertia (1-2 sentences)",
      "failure_signature": "Failure signal (1-2 sentences)",
      "adjustment_difficulty": "Adjustment difficulty (1 sentence)"
    }
  ],
  "window_assessment": {
    "current_phase": "open/narrowing/critical/closed",
    "phase_label": "Phase label",
    "reasoning": "Window assessment reasoning (2-3 sentences)",
    "forcing_events": ["Forcing event 1", "Forcing event 2"],
    "years_remaining": "Estimated window remaining (e.g. '5-10 years' or 'closed')"
  },
  "leverage_points": [
    {
      "domain": "domain_id",
      "intervention": "Intervention description (1-2 sentences)",
      "feasibility": "high/medium/low",
      "timeframe": "Intervention timeframe"
    }
  ],
  "structural_insight": "The core structural insight (2-3 sentences — analysis, not description)",
  "blind_spots": ["Blind spot mainstream analysis likely misses 1", "Blind spot 2"],
  "cognitive_signal": "Cognitive signal — where observers are likely to develop confirmation bias (1-2 sentences)",
  "structural_positioning": {
    "best_fit_environment": "The institutional environment where projects/organizations in this situation are most likely to find long-term stable development — which national structure or governance culture better supports long-term stability? (1-2 sentences)",
    "geopolitical_risks": ["Main geopolitical coupling risk 1", "Risk 2"],
    "long_term_relevance": "Long-term structural relevance of this direction — is beneficiary demand stable? How is the institutional fit? (1-2 sentences)"
  },
  "innovation_emergence": [
    {
      "domain": "domain_id",
      "description": "Where is this system's coupling structure loosening? What new possibilities are emerging? (1-2 sentences)",
      "condition": "What conditions does this emergence depend on?"
    }
  ],
  "future_signals": [
    {
      "signal": "Weak signal description (1 sentence)",
      "trigger_condition": "Under what conditions could this become a dominant trend?",
      "strategic_implication": "Strategic implication for organizations or policy (1 sentence)"
    }
  ]
}`;
}

function MacroResultContent() {
  const params = useSearchParams();
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? lang as Lang : "zh";

  const ctx     = decodeURIComponent(params.get("ctx") ?? "");
  const domains = (params.get("domains") ?? "institutional").split(",");
  const window_ = params.get("window") ?? "narrowing";
  const horizon = Number(params.get("horizon") ?? 0);
  const purpose = Number(params.get("purpose") ?? 0);

  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [saveStatus, setSaveStatus] = useState<"idle"|"saving"|"done"|"error">("idle");

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";

  const handleSaveToMacro = async () => {
    if (!analysis) return;
    setSaveStatus("saving");
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const id = `macro_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;
      const { error: err } = await supabase.from("macro_analyses").insert({
        id,
        user_id: user?.id ?? null,
        context: ctx,
        context_title: analysis.situation_title ?? ctx.slice(0,40),
        domains,
        window_phase: analysis.window_assessment?.current_phase ?? window_,
        horizon,
        purpose,
        analysis_json: analysis,
      });
      if (err) throw err;
      setSaveStatus("done");
    } catch (e: any) {
      console.error("[macro save]", e);
      setSaveStatus("error");
    }
  };

  useEffect(() => {
    if (!ctx) { setError("No context provided"); setLoading(false); return; }
    generateAnalysis();
  }, [ctx]);

  async function generateAnalysis() {
    setLoading(true);
    try {
      const prompt = buildPrompt(ctx, domains, window_, horizon, purpose, safeLang);

      const response = await fetch("/api/macro-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message ?? JSON.stringify(data.error));
      const text = data.content?.map((c: any) => c.text || "").join("") ?? "";
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("No JSON in response: " + text.slice(0, 100));
      const clean = jsonMatch[0];
      const parsed = JSON.parse(clean);
      setAnalysis(parsed);
    } catch (e: any) {
      console.error("[macro] error:", e.message);
      setError(e.message ?? (safeLang === "zh" ? "分析生成失败，请重试" : "Analysis failed, please try again"));
    } finally {
      setLoading(false);
    }
  }

  const windowColor = WINDOW_COLORS[analysis?.window_assessment?.current_phase ?? window_] ?? "#fbbf24";

  const couplingColor = (level: string) =>
    level === "high" ? "#f87171" : level === "medium" ? "#fbbf24" : "#34d399";

  const feasibilityColor = (f: string) =>
    f === "high" ? "#34d399" : f === "medium" ? "#fbbf24" : "#f87171";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');
        @keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:1} }
        .loading-dot { animation: pulse 1.4s ease infinite; }
        .loading-dot:nth-child(2) { animation-delay:.2s }
        .loading-dot:nth-child(3) { animation-delay:.4s }
      `}</style>

      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/gen-invest/macro/decision" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            ← {safeLang === "zh" ? "重新分析" : safeLang === "de" ? "Erneut analysieren" : "New Analysis"}
          </Link>

          {loading ? (
            <div style={{ padding: "4rem 0", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: ".5rem", marginBottom: "1.5rem" }}>
                {[0,1,2].map(i => (
                  <div key={i} className="loading-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: gold }} />
                ))}
              </div>
              <p style={{ fontSize: ".65rem", letterSpacing: ".15em", color: "#4b5563" }}>
                {safeLang === "zh" ? "耦合结构分析中..." : safeLang === "de" ? "Kopplungsstruktur wird analysiert..." : "Analyzing coupling structure..."}
              </p>
              <p style={{ fontSize: ".6rem", color: "#2a2a38", marginTop: ".5rem" }}>
                {safeLang === "zh" ? "通常需要10-20秒" : "Usually takes 10-20 seconds"}
              </p>
            </div>
          ) : error ? (
            <div style={{ padding: "2rem", border: "1px solid #f87171", background: "rgba(248,113,113,.06)" }}>
              <p style={{ color: "#f87171", fontSize: ".78rem" }}>{error}</p>
              <button onClick={generateAnalysis} style={{ marginTop: "1rem", fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: gold, background: "transparent", border: `1px solid ${gold}`, padding: ".6rem 1.5rem", cursor: "pointer" }}>
                {safeLang === "zh" ? "重试" : "Retry"}
              </button>
            </div>
          ) : analysis ? (
            <>
              {/* Header */}
              <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: ".5rem" }}>
                MacroIRM · {safeLang === "zh" ? "耦合分析" : safeLang === "de" ? "Kopplungsanalyse" : "Coupling Analysis"}
              </p>
              <h1 style={{ fontFamily: serif, fontSize: "clamp(1.5rem,3vw,2.2rem)", fontWeight: 200, color: "#f0ede6", marginBottom: "1rem", letterSpacing: "-.01em", lineHeight: 1.3 }}>
                {analysis.situation_title}
              </h1>

              {/* Context summary */}
              <div style={{ padding: ".85rem 1.25rem", borderLeft: "2px solid #2a2a38", marginBottom: "3rem" }}>
                <p style={{ fontSize: ".72rem", color: "#5a5850", lineHeight: 1.7 }}>{ctx.slice(0, 200)}{ctx.length > 200 ? "..." : ""}</p>
              </div>

              {/* Structural insight */}
              <div style={{ padding: "1.5rem 1.75rem", border: `1px solid ${gold}33`, background: `${gold}06`, marginBottom: "2.5rem" }}>
                <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: gold, textTransform: "uppercase", marginBottom: ".75rem" }}>
                  {safeLang === "zh" ? "核心结构洞察" : safeLang === "de" ? "Kernstruktureller Einblick" : "Core Structural Insight"}
                </p>
                <p style={{ fontFamily: serif, fontSize: "1.05rem", fontWeight: 300, color: "#f0ede6", lineHeight: 1.8, fontStyle: "italic" }}>
                  {analysis.structural_insight}
                </p>
              </div>

              {/* Coupling domains */}
              <div style={{ marginBottom: "2.5rem" }}>
                <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: "#5a5850", textTransform: "uppercase", marginBottom: "1rem" }}>
                  {safeLang === "zh" ? "耦合域分析" : safeLang === "de" ? "Kopplungsdomänen-Analyse" : "Coupling Domain Analysis"}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {(analysis.coupling_domains ?? []).map((d: any, i: number) => {
                    const cc = couplingColor(d.coupling_level);
                    return (
                      <div key={i} style={{ padding: "1.25rem 1.5rem", border: "1px solid #1a1a22", background: "#0d0d14", borderLeft: `3px solid ${cc}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".75rem" }}>
                          <div>
                            <span style={{ fontSize: ".6rem", letterSpacing: ".15em", color: cc, textTransform: "uppercase" }}>{d.name}</span>
                          </div>
                          <span style={{ fontSize: ".58rem", letterSpacing: ".1em", color: cc, border: `1px solid ${cc}44`, padding: "2px 8px", background: `${cc}10` }}>
                            {safeLang === "zh" ? (d.coupling_level === "high" ? "高耦合" : d.coupling_level === "medium" ? "中等耦合" : "低耦合") :
                             d.coupling_level === "high" ? "High Coupling" : d.coupling_level === "medium" ? "Medium" : "Low"}
                          </span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                          <div>
                            <p style={{ fontSize: ".55rem", letterSpacing: ".12em", color: "#3a3a48", textTransform: "uppercase", marginBottom: ".3rem" }}>
                              {safeLang === "zh" ? "惯性来源" : "Inertia Source"}
                            </p>
                            <p style={{ fontSize: ".73rem", color: "#9a9890", lineHeight: 1.6 }}>{d.inertia_source}</p>
                          </div>
                          <div>
                            <p style={{ fontSize: ".55rem", letterSpacing: ".12em", color: "#3a3a48", textTransform: "uppercase", marginBottom: ".3rem" }}>
                              {safeLang === "zh" ? "失效信号" : "Failure Signal"}
                            </p>
                            <p style={{ fontSize: ".73rem", color: "#9a9890", lineHeight: 1.6 }}>{d.failure_signature}</p>
                          </div>
                        </div>
                        <div style={{ marginTop: ".75rem", paddingTop: ".75rem", borderTop: "1px solid #1a1a22" }}>
                          <p style={{ fontSize: ".68rem", color: "#5a5850", lineHeight: 1.5 }}>{d.adjustment_difficulty}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Window assessment */}
              <div style={{ padding: "1.5rem 1.75rem", border: `1px solid ${windowColor}33`, background: `${windowColor}06`, marginBottom: "2.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: "#5a5850", textTransform: "uppercase" }}>
                    {safeLang === "zh" ? "调整窗口评估" : safeLang === "de" ? "Anpassungsfensterbewertung" : "Adjustment Window Assessment"}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: windowColor }} />
                    <span style={{ fontSize: ".65rem", color: windowColor, letterSpacing: ".1em" }}>
                      {analysis.window_assessment?.phase_label}
                    </span>
                    <span style={{ fontSize: ".6rem", color: "#4b5563" }}>
                      · {analysis.window_assessment?.years_remaining}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: ".78rem", color: "#b0aca4", lineHeight: 1.8, marginBottom: "1rem" }}>
                  {analysis.window_assessment?.reasoning}
                </p>
                {(analysis.window_assessment?.forcing_events ?? []).length > 0 && (
                  <div>
                    <p style={{ fontSize: ".55rem", letterSpacing: ".12em", color: "#3a3a48", textTransform: "uppercase", marginBottom: ".5rem" }}>
                      {safeLang === "zh" ? "可能触发调整的事件" : "Potential Forcing Events"}
                    </p>
                    {(analysis.window_assessment?.forcing_events ?? []).map((e: string, i: number) => (
                      <div key={i} style={{ display: "flex", gap: ".6rem", marginBottom: ".35rem" }}>
                        <span style={{ color: windowColor, fontSize: ".6rem", flexShrink: 0 }}>→</span>
                        <span style={{ fontSize: ".72rem", color: "#6b6860", lineHeight: 1.6 }}>{e}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Leverage points */}
              <div style={{ marginBottom: "2.5rem" }}>
                <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: "#5a5850", textTransform: "uppercase", marginBottom: "1rem" }}>
                  {safeLang === "zh" ? "杠杆点" : safeLang === "de" ? "Hebelpunkte" : "Leverage Points"}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
                  {(analysis.leverage_points ?? []).map((lp: any, i: number) => {
                    const fc = feasibilityColor(lp.feasibility);
                    return (
                      <div key={i} style={{ display: "flex", gap: "1rem", padding: "1rem 1.25rem", border: "1px solid #1a1a22", background: "#0d0d14" }}>
                        <div style={{ width: 4, background: fc, flexShrink: 0, borderRadius: 2 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".4rem" }}>
                            <span style={{ fontSize: ".6rem", color: "#5a5850", letterSpacing: ".1em" }}>
                              {DOMAIN_NAMES[lp.domain]?.[safeLang] ?? lp.domain}
                            </span>
                            <span style={{ fontSize: ".58rem", color: fc }}>
                              {safeLang === "zh" ? (lp.feasibility === "high" ? "可行性高" : lp.feasibility === "medium" ? "可行性中" : "可行性低") :
                               lp.feasibility === "high" ? "High feasibility" : lp.feasibility === "medium" ? "Medium" : "Low feasibility"}
                              {" · "}{lp.timeframe}
                            </span>
                          </div>
                          <p style={{ fontSize: ".75rem", color: "#9a9890", lineHeight: 1.6 }}>{lp.intervention}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Blind spots */}
              {(analysis.blind_spots ?? []).length > 0 && (
                <div style={{ padding: "1.25rem 1.5rem", border: "1px solid #2a2a38", background: "#0d0d14", marginBottom: "2rem" }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".2em", color: "#3a3a48", textTransform: "uppercase", marginBottom: ".75rem" }}>
                    {safeLang === "zh" ? "主流分析盲区" : "Mainstream Analysis Blind Spots"}
                  </p>
                  {(analysis.blind_spots ?? []).map((bs: string, i: number) => (
                    <div key={i} style={{ display: "flex", gap: ".6rem", marginBottom: ".4rem" }}>
                      <span style={{ color: "#3a3a48", fontSize: ".6rem", flexShrink: 0 }}>○</span>
                      <span style={{ fontSize: ".73rem", color: "#6b6860", lineHeight: 1.6 }}>{bs}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Cognitive signal */}
              {analysis.cognitive_signal && (
                <div style={{ padding: "1rem 1.25rem", borderLeft: "2px solid #a78bfa", marginBottom: "2.5rem" }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".15em", color: "#a78bfa", textTransform: "uppercase", marginBottom: ".5rem" }}>
                    {safeLang === "zh" ? "认知信号" : "Cognitive Signal"}
                  </p>
                  <p style={{ fontSize: ".75rem", color: "#7a7870", lineHeight: 1.7, fontStyle: "italic" }}>
                    {analysis.cognitive_signal}
                  </p>
                </div>
              )}

              {/* Structural Positioning */}
              {analysis.structural_positioning && (
                <div style={{ background: "rgba(96,165,250,.04)", border: "1px solid rgba(96,165,250,.15)", borderRadius: 10, padding: "14px 18px", marginBottom: 16 }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".15em", color: "#60a5fa", textTransform: "uppercase", marginBottom: 12 }}>
                    {safeLang === "zh" ? "结构性位置判断" : "Structural Positioning"}
                  </p>
                  {analysis.structural_positioning.best_fit_environment && (
                    <div style={{ borderLeft: "2px solid rgba(96,165,250,.3)", paddingLeft: 12, marginBottom: 10 }}>
                      <p style={{ fontSize: ".65rem", letterSpacing: ".1em", color: "#4b5563", textTransform: "uppercase", marginBottom: 4 }}>
                        {safeLang === "zh" ? "最适合嵌入的制度环境" : "Best-fit institutional environment"}
                      </p>
                      <p style={{ fontSize: ".75rem", color: "#bfdbfe", lineHeight: 1.7 }}>{analysis.structural_positioning.best_fit_environment}</p>
                    </div>
                  )}
                  {(analysis.structural_positioning.geopolitical_risks ?? []).length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <p style={{ fontSize: ".65rem", letterSpacing: ".1em", color: "#4b5563", textTransform: "uppercase", marginBottom: 6 }}>
                        {safeLang === "zh" ? "地缘政治耦合风险" : "Geopolitical coupling risks"}
                      </p>
                      {(analysis.structural_positioning.geopolitical_risks ?? []).map((r: string, i: number) => (
                        <div key={i} style={{ display: "flex", gap: 6, marginBottom: 4 }}>
                          <span style={{ color: "#60a5fa", fontSize: 10, flexShrink: 0 }}>→</span>
                          <span style={{ fontSize: ".72rem", color: "#6b7280", lineHeight: 1.6 }}>{r}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {analysis.structural_positioning.long_term_relevance && (
                    <p style={{ fontSize: ".72rem", color: "#4b5563", lineHeight: 1.7, fontStyle: "italic", borderTop: "1px solid rgba(96,165,250,.1)", paddingTop: 8 }}>
                      {analysis.structural_positioning.long_term_relevance}
                    </p>
                  )}
                </div>
              )}

              {/* Innovation Emergence */}
              {(analysis.innovation_emergence ?? []).length > 0 && (
                <div style={{ background: "rgba(52,211,153,.04)", border: "1px solid rgba(52,211,153,.15)", borderRadius: 10, padding: "14px 18px", marginBottom: 16 }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".15em", color: "#34d399", textTransform: "uppercase", marginBottom: 12 }}>
                    {safeLang === "zh" ? "创新涌现点" : "Innovation Emergence"}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {(analysis.innovation_emergence ?? []).map((item: any, i: number) => (
                      <div key={i} style={{ borderLeft: "2px solid rgba(52,211,153,.3)", paddingLeft: 12 }}>
                        <p style={{ fontSize: ".72rem", color: "#d1fae5", lineHeight: 1.7, marginBottom: 4 }}>{item.description}</p>
                        {item.condition && (
                          <p style={{ fontSize: ".65rem", color: "#4b5563", lineHeight: 1.6 }}>
                            {safeLang === "zh" ? "条件：" : "Condition: "}{item.condition}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Future Signals */}
              {(analysis.future_signals ?? []).length > 0 && (
                <div style={{ background: "rgba(251,191,36,.04)", border: "1px solid rgba(251,191,36,.15)", borderRadius: 10, padding: "14px 18px", marginBottom: 16 }}>
                  <p style={{ fontSize: ".55rem", letterSpacing: ".15em", color: "#fbbf24", textTransform: "uppercase", marginBottom: 12 }}>
                    {safeLang === "zh" ? "未来趋势信号" : "Future Trend Signals"}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {(analysis.future_signals ?? []).map((item: any, i: number) => (
                      <div key={i} style={{ borderLeft: "2px solid rgba(251,191,36,.3)", paddingLeft: 12 }}>
                        <p style={{ fontSize: ".72rem", color: "#fef3c7", lineHeight: 1.7, marginBottom: 4 }}>◎ {item.signal}</p>
                        {item.trigger_condition && (
                          <p style={{ fontSize: ".65rem", color: "#4b5563", lineHeight: 1.6, marginBottom: 2 }}>
                            {safeLang === "zh" ? "触发条件：" : "Trigger: "}{item.trigger_condition}
                          </p>
                        )}
                        {item.strategic_implication && (
                          <p style={{ fontSize: ".65rem", color: "#78350f", lineHeight: 1.6 }}>
                            {safeLang === "zh" ? "战略含义：" : "Implication: "}{item.strategic_implication}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "2rem", borderTop: "1px solid #1a1a22" }}>
                <button
                  onClick={saveStatus === "done" ? undefined : handleSaveToMacro}
                  disabled={saveStatus === "saving"}
                  style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", padding: ".75rem 1.75rem", background: saveStatus === "done" ? "#34d399" : saveStatus === "error" ? "#f87171" : gold, color: "#0a0806", border: "none", cursor: saveStatus === "saving" ? "not-allowed" : "pointer" }}>
                  {saveStatus === "saving"
                    ? (safeLang === "zh" ? "保存中..." : "Saving...")
                    : saveStatus === "done"
                      ? (safeLang === "zh" ? "✓ 已保存到 Macro Cockpit" : "✓ Saved to Macro Cockpit")
                      : saveStatus === "error"
                        ? (safeLang === "zh" ? "保存失败，重试" : "Error, retry")
                        : (safeLang === "zh" ? "保存到 Macro Cockpit →" : safeLang === "de" ? "Im Makro-Cockpit speichern →" : "Save to Macro Cockpit →")}
                </button>
                {saveStatus === "done" && (
                  <Link href="/cockpit/macro" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#34d399", textDecoration: "none", border: "1px solid rgba(52,211,153,.3)", padding: ".75rem 1.5rem" }}>
                    {safeLang === "zh" ? "查看 Macro Cockpit →" : "View Macro Cockpit →"}
                  </Link>
                )}
                <Link href="/gen-invest/macro/decision" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#5a5850", textDecoration: "none", border: "1px solid #2a2a38", padding: ".75rem 1.5rem" }}>
                  {safeLang === "zh" ? "新建分析" : "New Analysis"}
                </Link>
              </div>
            </>
          ) : null}

        </div>
      </div>
    </>
  );
}

export default function MacroResultPage() {
  return (
    <Suspense fallback={
      <div style={{ background: "#09090f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontFamily: "'DM Mono',monospace", fontSize: ".6rem", color: "#3a3a48", letterSpacing: ".15em" }}>Loading...</p>
      </div>
    }>
      <MacroResultContent />
    </Suspense>
  );
}


