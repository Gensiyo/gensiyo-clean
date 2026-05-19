// src/components/mirror/IRM04ResultClient.tsx
"use client";
import React from "react";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";

type Lang = "zh" | "en" | "de";

const C: Record<Lang, {
  badge: string;
  title: string;
  recorded: string;
  next_label: string;
  exit_label: string;
  check_label: string;
  empty: string;
  insight: string;
  irm09_prompt: string;
  irm09_link: string;
  mirror_prompt: string;
  mirror_link: string;
  restart: string;
}> = {
  zh: {
    badge: "IRM-04 · 承诺已记录",
    title: "结构可见了。",
    recorded: "你定义了自己的承诺边界。",
    next_label: "下一步行动",
    exit_label: "退出条件",
    check_label: "下一次检查",
    empty: "（未填写）",
    insight: "IRM-04 不评判这个决策是否正确。它记录的是：在承诺之前，你看见了什么。",
    irm09_prompt: "想分析这个决策的结构特征？",
    irm09_link: "进入 IRM-09 →",
    mirror_prompt: "想了解驱动这个决策的内在因素？",
    mirror_link: "返回 Mirror →",
    restart: "重新填写",
    cockpit_link: "查看 Cockpit →",
  },
  en: {
    badge: "IRM-04 · Commitment Recorded",
    title: "The structure is now visible.",
    recorded: "You have defined the boundaries of your commitment.",
    next_label: "Next action",
    exit_label: "Exit condition",
    check_label: "Next check-in",
    empty: "(not filled)",
    insight: "IRM-04 does not judge whether this decision is correct. What it records is: what you saw before you committed.",
    irm09_prompt: "Want to analyse the structural characteristics of this decision?",
    irm09_link: "Enter IRM-09 →",
    mirror_prompt: "Want to understand the inner drivers behind this decision?",
    mirror_link: "Return to Mirror →",
    restart: "Fill in again",
    cockpit_link: "View Cockpit →",
  },
  de: {
    badge: "IRM-04 · Commitment festgehalten",
    title: "Die Struktur ist jetzt sichtbar.",
    recorded: "Du hast die Grenzen deines Commitments definiert.",
    next_label: "Nächste Handlung",
    exit_label: "Ausstiegsbedingung",
    check_label: "Nächster Check-in",
    empty: "(nicht ausgefüllt)",
    insight: "IRM-04 beurteilt nicht, ob diese Entscheidung richtig ist. Es hält fest: Was du gesehen hast, bevor du dich verpflichtet hast.",
    irm09_prompt: "Möchtest du die Strukturmerkmale dieser Entscheidung analysieren?",
    irm09_link: "IRM-09 betreten →",
    mirror_prompt: "Möchtest du die inneren Treiber hinter dieser Entscheidung verstehen?",
    mirror_link: "Zurück zu Mirror →",
    restart: "Neu ausfüllen",
  },
};

export default function IRM04ResultClient() {
  React.useEffect(() => {
    if (!sessionStorage.getItem("irm-04_saved")) {
      sessionStorage.setItem("irm-04_saved", "1");
      fetch("/api/mirror/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module: "irm-04",
          riskLevel: null,
          answers: {},
          vector: {},
          topDrivers: [],
          signals: [],
        }),
      }).catch(() => {});
    }
  }, []);
  const { lang: rawLang } = useLang();
  const lang: Lang = rawLang === "zh" || rawLang === "de" ? rawLang : "en";
  const t = C[lang];
  const params = useSearchParams();

  const nextAction = params.get("next") ?? "";
  const exitCondition = params.get("exit") ?? "";
  const checkTime = params.get("check") ?? "";

  const items = [
    { label: t.next_label, value: nextAction, color: "#c8a96e" },
    { label: t.exit_label, value: exitCondition, color: "#60a5fa" },
    { label: t.check_label, value: checkTime, color: "#34d399" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", color: "#f0f0f8", fontFamily: "'DM Sans', sans-serif", padding: "60px 24px 100px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        @keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      <div style={{ maxWidth: "640px", margin: "0 auto", animation: "fade .3s ease" }}>

        {/* Badge */}
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "#34d399", marginBottom: "32px" }}>
          {t.badge}
        </div>

        {/* Title */}
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-.02em", color: "#f0f0f8", lineHeight: 1.15, marginBottom: "8px" }}>
          {t.title}
        </h1>
        <p style={{ fontSize: "14px", color: "#9ca3af", marginBottom: "32px" }}>{t.recorded}</p>

        {/* Commitment items */}
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px", marginBottom: "28px" }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: "#111118", border: `1px solid ${item.color}22`, borderRadius: "12px", padding: "16px 18px" }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" as const, color: item.color, marginBottom: "8px" }}>
                {String(i + 1).padStart(2, "0")} · {item.label}
              </div>
              <p style={{ fontSize: "13px", color: item.value ? "#d1d5db" : "#4b5563", lineHeight: 1.75, fontStyle: item.value ? "normal" : "italic" }}>
                {item.value || t.empty}
              </p>
            </div>
          ))}
        </div>

        {/* Insight */}
        <div style={{ background: "#0e0e16", border: "1px solid rgba(200,169,110,.1)", borderRadius: "12px", padding: "16px 18px", marginBottom: "32px" }}>
          <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.85, fontStyle: "italic" }}>{t.insight}</p>
        </div>

        {/* Exit links */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px" }}>
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: "12px", padding: "16px" }}>
            <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: 1.6, marginBottom: "10px" }}>{t.irm09_prompt}</p>
            <Link href="/gen-invest/irm/irm-09" style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", padding: "7px 14px", borderRadius: "8px", display: "inline-block" }}>
              {t.irm09_link}
            </Link>
          </div>
          <div style={{ background: "#111118", border: "1px solid rgba(255,255,255,.07)", borderRadius: "12px", padding: "16px" }}>
            <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: 1.6, marginBottom: "10px" }}>{t.mirror_prompt}</p>
            <Link href="/mirror" style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#34d399", textDecoration: "none", border: "1px solid rgba(52,211,153,.3)", padding: "7px 14px", borderRadius: "8px", display: "inline-block" }}>
              {t.mirror_link}
            </Link>
          </div>
        </div>

        <Link href="/cockpit" style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#c8a96e", textDecoration: "none", border: "1px solid rgba(200,169,110,.3)", background: "rgba(200,169,110,.08)", padding: "10px 20px", borderRadius: "10px", display: "block", textAlign: "center" as const, marginBottom: "10px" }}>
          {t.cockpit_link}
        </Link>
        <Link href="/mirror/irm-04/check" style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 600, color: "#6b7280", textDecoration: "none", border: "1px solid rgba(255,255,255,.07)", padding: "10px 20px", borderRadius: "10px", display: "block", textAlign: "center" as const }}>
          {t.restart}
        </Link>

      </div>
    </div>
  );
}
