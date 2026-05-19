"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import { createClient } from "@/lib/supabase/client";

export default function WorkshopResultPage() {
  const params = useParams();
  const id = params?.id as string;
  const { lang } = useLang();
  const [session, setSession] = useState<any>(null);
  const [saveStatus, setSaveStatus] = useState<"idle"|"saving"|"done"|"error">("idle");

  const handleSaveToCockpit = async () => {
    if (!id || !session) return;
    setSaveStatus("saving");
    try {
      const supabase = createClient();
      await supabase.from("org_irm_sessions").update({
        status: "saved_to_cockpit",
        updated_at: new Date().toISOString(),
      }).eq("id", id);
      setSaveStatus("done");
    } catch {
      setSaveStatus("error");
    }
  };

  const mono  = "'DM Mono', monospace";
  const serif = "'Fraunces', Georgia, serif";
  const gold  = "#c8a96e";

  useEffect(() => {
    if (!id) return;
    const supabase = createClient();
    supabase.from("org_irm_sessions").select("*").eq("id", id).single()
      .then(({ data }) => setSession(data));
  }, [id]);

  const stageKeys = ["framing", "mapping", "constraints", "concept", "risks", "proposal"];
  const stageLabels: Record<string, Record<string, string>> = {
    framing:     { zh: "问题定义", en: "Problem Framing", de: "Problem Framing" },
    mapping:     { zh: "系统映射", en: "System Mapping", de: "System Mapping" },
    constraints: { zh: "约束分析", en: "Constraint Analysis", de: "Constraint-Analyse" },
    concept:     { zh: "概念构建", en: "Concept Building", de: "Concept Building" },
    risks:       { zh: "风险分析", en: "Risk Analysis", de: "Risikoanalyse" },
    proposal:    { zh: "战略提案", en: "Strategic Proposal", de: "Strategic Proposal" },
  };
  const stageColors = ["#60a5fa","#a78bfa","#c8a96e","#34d399","#f97316","#60a5fa"];

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@200;300;400&family=DM+Mono:wght@300;400&display=swap');`}</style>
      <div style={{ background: "#09090f", minHeight: "100vh", color: "#e8e6e0", fontFamily: mono }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "5rem 2rem 4rem" }}>

          <Link href="/organizations/workshop" style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#3a3a48", textDecoration: "none", display: "inline-block", marginBottom: "2.5rem" }}>
            ← {lang === "zh" ? "返回工作坊" : lang === "de" ? "Zurück zum Workshop" : "Back to Workshop"}
          </Link>

          <p style={{ fontSize: ".55rem", letterSpacing: ".25em", color: gold, textTransform: "uppercase", marginBottom: ".75rem" }}>
            {lang === "zh" ? "ORGANIZATIONS · WORKSHOP · 完成" : "ORGANIZATIONS · WORKSHOP · COMPLETE"}
          </p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 200, color: "#f0ede6", marginBottom: ".75rem", letterSpacing: "-.01em" }}>
            {lang === "zh" ? "战略概念输出" : lang === "de" ? "Strategisches Konzept" : "Strategy Concept Output"}
          </h1>
          <p style={{ fontSize: ".82rem", color: "#6b6860", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            {lang === "zh" ? "研讨会已完成。以下是结构化输出——可用于团队对齐、后续决策和 Meso Cockpit 记录。"
             : lang === "de" ? "Workshop abgeschlossen. Strukturierter Output für Teamentscheidungen."
             : "Workshop complete. Structured output for team alignment and decision records."}
          </p>

          {/* Session context */}
          {session && (
            <div style={{ padding: "1.25rem 1.5rem", border: "1px solid #1a1a22", background: "#0d0d14", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <p style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#4b5563", textTransform: "uppercase", marginBottom: ".3rem" }}>
                    {lang === "zh" ? "决策挑战" : "Decision Challenge"}
                  </p>
                  <p style={{ fontFamily: serif, fontSize: "1rem", fontWeight: 300, color: "#f0ede6", lineHeight: 1.5 }}>{session.title}</p>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {session.format && (
                    <span style={{ fontSize: ".58rem", color: gold, border: "1px solid rgba(200,169,110,.3)", padding: "2px 8px", borderRadius: 4 }}>
                      {session.format}
                    </span>
                  )}
                  <span style={{ fontSize: ".58rem", color: "#34d399", border: "1px solid rgba(52,211,153,.3)", padding: "2px 8px", borderRadius: 4 }}>
                    {lang === "zh" ? "已完成" : "Complete"}
                  </span>
                </div>
              </div>
              {session.description && (
                <p style={{ fontSize: ".72rem", color: "#5a5850", marginTop: ".75rem", lineHeight: 1.6, borderTop: "1px solid #1a1a22", paddingTop: ".75rem" }}>
                  {session.description}
                </p>
              )}
            </div>
          )}

          {/* Stage outputs */}
          {session?.output && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              {stageKeys.map((key, i) => {
                const content = session.output[key];
                const subContent = session.output[`sub_${key}`];
                if (!content && !subContent) return null;
                const color = stageColors[i];
                const label = stageLabels[key]?.[lang] ?? key;
                return (
                  <div key={key} style={{ padding: "1.25rem 1.5rem", border: "1px solid #1a1a22", background: "#0d0d14", borderLeft: `3px solid ${color}` }}>
                    <p style={{ fontSize: ".55rem", letterSpacing: ".15em", color: color, textTransform: "uppercase", marginBottom: ".75rem" }}>
                      {String(i+1).padStart(2,"0")} · {label}
                    </p>
                    {content && (
                      <p style={{ fontSize: ".78rem", color: "#c0bdb5", lineHeight: 1.8, whiteSpace: "pre-wrap", marginBottom: subContent ? ".75rem" : 0 }}>
                        {content}
                      </p>
                    )}
                    {subContent && (
                      <div style={{ paddingTop: ".75rem", borderTop: "1px solid #1a1a22" }}>
                        <p style={{ fontSize: ".58rem", letterSpacing: ".1em", color: "#4b5563", textTransform: "uppercase", marginBottom: ".4rem" }}>
                          {lang === "zh" ? "关键问题回应" : "Key Question Response"}
                        </p>
                        <p style={{ fontSize: ".73rem", color: "#6b6860", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{subContent}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* CTAs */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "2rem", borderTop: "1px solid #1a1a22" }}>
            <button
              onClick={handleSaveToCockpit}
              disabled={saveStatus === "saving" || saveStatus === "done"}
              style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", padding: ".75rem 1.75rem", background: saveStatus === "done" ? "#34d399" : saveStatus === "error" ? "#f87171" : gold, color: "#0a0806", border: "none", cursor: saveStatus === "saving" || saveStatus === "done" ? "not-allowed" : "pointer" }}>
              {saveStatus === "saving"
                ? (lang === "zh" ? "保存中..." : "Saving...")
                : saveStatus === "done"
                  ? (lang === "zh" ? "✓ 已保存到 Meso Cockpit" : "✓ Saved to Meso Cockpit")
                  : saveStatus === "error"
                    ? (lang === "zh" ? "保存失败，重试" : "Error, retry")
                    : (lang === "zh" ? "保存到 Meso Cockpit →" : "Save to Meso Cockpit →")}
            </button>
            {saveStatus === "done" && (
              <Link href="/cockpit/org" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#34d399", textDecoration: "none", border: "1px solid rgba(52,211,153,.3)", padding: ".75rem 1.5rem" }}>
                {lang === "zh" ? "查看 Meso Cockpit →" : "View Meso Cockpit →"}
              </Link>
            )}
            <Link href="/organizations/workshop/start" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#5a5850", textDecoration: "none", border: "1px solid #2a2a38", padding: ".75rem 1.5rem" }}>
              {lang === "zh" ? "新建研讨会" : "New Workshop"}
            </Link>
            <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".12em", color: "#a78bfa", textDecoration: "none", border: "1px solid rgba(167,139,250,.3)", padding: ".75rem 1.5rem" }}>
              {lang === "zh" ? "进入 IRM-09 深度分析 →" : "Enter IRM-09 →"}
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
