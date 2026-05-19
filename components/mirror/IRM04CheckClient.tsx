// src/components/mirror/IRM04CheckClient.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang/clientLang";
import { upsertModule } from "@/lib/decision/cockpitBus";

type Lang = "zh" | "en" | "de";

const C: Record<Lang, {
  badge: string;
  title: string;
  subtitle: string;
  tagline: string;
  axiom: string;
  next_label: string;
  exit_label: string;
  check_label: string;
  next_placeholder: string;
  exit_placeholder: string;
  check_placeholder: string;
  next_hint: string;
  exit_hint: string;
  check_hint: string;
  submit: string;
  skip: string;
  warning_title: string;
  warning_body: string;
}> = {
  zh: {
    badge: "IRM-04 · 决策暂停层",
    title: "在不可逆之前，请定义你的下一步。",
    subtitle: "这不是评分。这是承诺。",
    tagline: "IRM-04 不问你做不做这个决策。它只问：如果你要做，你准备好了什么？",
    axiom: "公理 1：决策改变未来选择空间。在改变之前，先看见它。",
    next_label: "下一步行动",
    exit_label: "退出条件",
    check_label: "下一次检查时间",
    next_placeholder: "如果我决定推进，我会做的第一件具体的事是……",
    exit_placeholder: "如果发生了 X，我会停止并重新评估……",
    check_placeholder: "我会在什么时候重新审视这个决定……",
    next_hint: "用一句话描述最小的下一步。不是计划，而是第一个动作。",
    exit_hint: "定义让你退出的条件——不是感觉，而是可观察的事实。",
    check_hint: "设定一个具体的日期或触发条件，而不是「到时候再说」。",
    submit: "我理解这个结构，记录承诺",
    skip: "暂时跳过",
    warning_title: "这个决策有不可逆的成分。",
    warning_body: "填写下面三个字段，不是为了获得许可，而是为了让你在承诺之前看见自己在做什么。",
  },
  en: {
    badge: "IRM-04 · Decision Pause",
    title: "Before the irreversible, define your next step.",
    subtitle: "This is not a score. This is a commitment.",
    tagline: "IRM-04 does not ask whether you will make this decision. It only asks: if you do, what have you prepared?",
    axiom: "Axiom 1: Every decision reshapes the space of future options. Before you reshape it, see it.",
    next_label: "Next action",
    exit_label: "Exit condition",
    check_label: "Next check-in time",
    next_placeholder: "If I decide to proceed, the first concrete thing I will do is…",
    exit_placeholder: "If X happens, I will stop and re-evaluate…",
    check_placeholder: "I will revisit this decision at…",
    next_hint: "One sentence. The minimum viable next step — not a plan, but a first action.",
    exit_hint: "Define the conditions that would make you exit — not feelings, but observable facts.",
    check_hint: "Set a specific date or trigger condition, not 'when the time comes'.",
    submit: "I understand the structure. Record this commitment.",
    skip: "Skip for now",
    warning_title: "This decision has irreversible elements.",
    warning_body: "Complete the three fields below — not to get permission, but to see what you are doing before you commit.",
  },
  de: {
    badge: "IRM-04 · Entscheidungspause",
    title: "Vor dem Unumkehrbaren: Definiere deinen nächsten Schritt.",
    subtitle: "Das ist keine Bewertung. Das ist ein Commitment.",
    tagline: "IRM-04 fragt nicht, ob du diese Entscheidung treffen wirst. Es fragt nur: Wenn du es tust, was hast du vorbereitet?",
    axiom: "Axiom 1: Jede Entscheidung verändert den Raum zukünftiger Optionen. Bevor du ihn veränderst, sieh ihn.",
    next_label: "Nächste Handlung",
    exit_label: "Ausstiegsbedingung",
    check_label: "Nächster Check-in Zeitpunkt",
    next_placeholder: "Wenn ich mich entscheide fortzufahren, werde ich als erstes konkret…",
    exit_placeholder: "Wenn X passiert, werde ich stoppen und neu bewerten…",
    check_placeholder: "Ich werde diese Entscheidung erneut prüfen, wenn…",
    next_hint: "Ein Satz. Der minimale nächste Schritt — kein Plan, sondern eine erste Handlung.",
    exit_hint: "Definiere die Bedingungen für deinen Ausstieg — keine Gefühle, sondern beobachtbare Fakten.",
    check_hint: "Setze ein konkretes Datum oder einen Auslöser, nicht 'wenn die Zeit kommt'.",
    submit: "Ich verstehe die Struktur. Dieses Commitment festhalten.",
    skip: "Vorerst überspringen",
    warning_title: "Diese Entscheidung hat irreversible Elemente.",
    warning_body: "Fülle die drei Felder unten aus — nicht um Erlaubnis zu bekommen, sondern um zu sehen, was du tust, bevor du dich verpflichtest.",
  },
};

export default function IRM04CheckClient() {
  const { lang: rawLang } = useLang();
  const lang: Lang = rawLang === "zh" || rawLang === "de" ? rawLang : "en";
  const t = C[lang];
  const router = useRouter();

  const [nextAction, setNextAction] = useState("");
  const [exitCondition, setExitCondition] = useState("");
  const [checkTime, setCheckTime] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = nextAction.trim().length > 0;

  const handleSubmit = () => {
    upsertModule("irm04", {
      locked: true,
      payload: {
        nextAction,
        exitCondition,
        checkTime,
        completedAt: new Date().toISOString(),
      },
    });
    setSubmitted(true);
    setTimeout(() => {
      router.push(
        `/mirror/irm-04/result?next=${encodeURIComponent(nextAction)}&exit=${encodeURIComponent(exitCondition)}&check=${encodeURIComponent(checkTime)}`
      );
    }, 400);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", color: "#f0f0f8", fontFamily: "'DM Sans', sans-serif", padding: "60px 24px 100px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        textarea{resize:vertical;}
        textarea:focus{outline:none;border-color:rgba(200,169,110,.45) !important;}
        @keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      <div style={{ maxWidth: "640px", margin: "0 auto", animation: "fade .3s ease" }}>

        {/* Badge */}
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "#c8a96e", marginBottom: "32px" }}>
          {t.badge}
        </div>

        {/* Title */}
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(22px,4vw,34px)", fontWeight: 800, letterSpacing: "-.02em", color: "#f0f0f8", lineHeight: 1.2, marginBottom: "10px" }}>
          {t.title}
        </h1>
        <p style={{ fontSize: "14px", color: "#9ca3af", marginBottom: "8px" }}>{t.subtitle}</p>
        <p style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.75, borderLeft: "2px solid rgba(200,169,110,.25)", paddingLeft: "14px", fontStyle: "italic", marginBottom: "28px" }}>
          {t.tagline}
        </p>

        {/* Axiom */}
        <div style={{ background: "#0e0e16", border: "1px solid rgba(200,169,110,.12)", borderRadius: "10px", padding: "14px 16px", marginBottom: "32px" }}>
          <p style={{ fontSize: "12px", color: "#c8a96e", lineHeight: 1.7, fontStyle: "italic" }}>{t.axiom}</p>
        </div>

        {/* Warning block */}
        <div style={{ background: "#0a0a08", border: "1px solid rgba(252,165,165,.15)", borderRadius: "12px", padding: "18px", marginBottom: "32px", position: "relative" as const, overflow: "hidden" as const }}>
          <div style={{ position: "absolute" as const, top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg,transparent,rgba(252,165,165,.4),transparent)" }} />
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#fca5a5", marginBottom: "8px" }}>
            {t.warning_title}
          </div>
          <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.75 }}>{t.warning_body}</p>
        </div>

        {/* Three input fields */}
        <div style={{ display: "flex", flexDirection: "column" as const, gap: "20px", marginBottom: "32px" }}>

          {/* Next action */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 800, color: "#c8a96e", background: "rgba(200,169,110,.1)", border: "1px solid rgba(200,169,110,.2)", padding: "2px 8px", borderRadius: "4px" }}>01</span>
              <label style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#f0f0f8", letterSpacing: ".04em" }}>{t.next_label}</label>
              <span style={{ fontSize: "11px", color: "#fca5a5", marginLeft: "auto" }}>*</span>
            </div>
            <textarea
              value={nextAction}
              onChange={e => setNextAction(e.target.value)}
              placeholder={t.next_placeholder}
              rows={3}
              style={{ width: "100%", background: "#111118", border: "1px solid rgba(255,255,255,.08)", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#f0f0f8", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.7, transition: "border-color .18s" }}
            />
            <p style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "6px", lineHeight: 1.6 }}>{t.next_hint}</p>
          </div>

          {/* Exit condition */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 800, color: "#60a5fa", background: "rgba(96,165,250,.1)", border: "1px solid rgba(96,165,250,.2)", padding: "2px 8px", borderRadius: "4px" }}>02</span>
              <label style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#f0f0f8", letterSpacing: ".04em" }}>{t.exit_label}</label>
              <span style={{ fontSize: "11px", color: "#6b7280", marginLeft: "auto" }}>{lang === "zh" ? "选填" : lang === "de" ? "optional" : "optional"}</span>
            </div>
            <textarea
              value={exitCondition}
              onChange={e => setExitCondition(e.target.value)}
              placeholder={t.exit_placeholder}
              rows={3}
              style={{ width: "100%", background: "#111118", border: "1px solid rgba(255,255,255,.08)", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#f0f0f8", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.7, transition: "border-color .18s" }}
            />
            <p style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "6px", lineHeight: 1.6 }}>{t.exit_hint}</p>
          </div>

          {/* Check time */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "11px", fontWeight: 800, color: "#34d399", background: "rgba(52,211,153,.1)", border: "1px solid rgba(52,211,153,.2)", padding: "2px 8px", borderRadius: "4px" }}>03</span>
              <label style={{ fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 700, color: "#f0f0f8", letterSpacing: ".04em" }}>{t.check_label}</label>
              <span style={{ fontSize: "11px", color: "#6b7280", marginLeft: "auto" }}>{lang === "zh" ? "选填" : lang === "de" ? "optional" : "optional"}</span>
            </div>
            <textarea
              value={checkTime}
              onChange={e => setCheckTime(e.target.value)}
              placeholder={t.check_placeholder}
              rows={2}
              style={{ width: "100%", background: "#111118", border: "1px solid rgba(255,255,255,.08)", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#f0f0f8", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.7, transition: "border-color .18s" }}
            />
            <p style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "6px", lineHeight: 1.6 }}>{t.check_hint}</p>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" as const }}>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitted}
            style={{
              fontFamily: "'Syne',sans-serif", fontSize: "13px", fontWeight: 700,
              color: canSubmit ? "#f0f0f8" : "#4b5563",
              background: canSubmit ? "rgba(200,169,110,.12)" : "rgba(255,255,255,.03)",
              border: `1px solid ${canSubmit ? "rgba(200,169,110,.3)" : "rgba(255,255,255,.06)"}`,
              padding: "14px 24px", borderRadius: "10px",
              cursor: canSubmit ? "pointer" : "not-allowed",
              transition: "all .18s", textAlign: "left" as const,
              lineHeight: 1.6,
            }}
          >
            {submitted ? (lang === "zh" ? "已记录 ✓" : lang === "de" ? "Gespeichert ✓" : "Recorded ✓") : t.submit}
          </button>

          <button
            onClick={() => router.push("/mirror")}
            style={{
              fontFamily: "'Syne',sans-serif", fontSize: "12px", fontWeight: 600,
              color: "#6b7280", background: "transparent",
              border: "1px solid rgba(255,255,255,.06)",
              padding: "11px 20px", borderRadius: "10px",
              cursor: "pointer", transition: "all .18s",
            }}
          >
            {t.skip}
          </button>
        </div>

      </div>
    </div>
  );
}
