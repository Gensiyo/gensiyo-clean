"use client";
// app/gen-invest/macro/result/page.tsx
// MacroIRM — AI-powered coupling analysis result

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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

**请用以下 JSON 格式输出，不要有任何其他文字：**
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
  "cognitive_signal": "对这个情境的认知信号——观察者容易在哪里产生确认偏误（1-2句）"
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
  "cognitive_signal": "Cognitive signal — where observers are likely to develop confirmation bias (1-2 sentences)"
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

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";

  useEffect(() => {
    if (!ctx) { setError("No context provided"); setLoading(false); return; }
    generateAnalysis();
  }, [ctx]);

  async function generateAnalysis() {
    setLoading(true);
    try {
      const prompt = buildPrompt(ctx, domains, window_, horizon, purpose, safeLang);

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((c: any) => c.text || "").join("") ?? "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setAnalysis(parsed);
    } catch (e) {
      setError(safeLang === "zh" ? "分析生成失败，请重试" : "Analysis failed, please try again");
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

          <Link href="/gen-invest/macro/analysis" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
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

              {/* CTA */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "2rem", borderTop: "1px solid #1a1a22" }}>
                <Link href="/cockpit/macro" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", textDecoration: "none", padding: ".75rem 1.75rem", background: gold, color: "#0a0806" }}>
                  {safeLang === "zh" ? "保存到 Macro Cockpit →" : safeLang === "de" ? "Im Makro-Cockpit speichern →" : "Save to Macro Cockpit →"}
                </Link>
                <Link href="/gen-invest/macro/analysis" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#5a5850", textDecoration: "none", border: "1px solid #2a2a38", padding: ".75rem 1.5rem" }}>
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


