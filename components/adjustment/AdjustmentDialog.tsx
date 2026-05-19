"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface CockpitData {
  phi: number;   // ∇Φ internal drive 0-100
  sigma: number; // Σ external pressure 0-100
  cap: number;   // ● capacity 0-100
  coreStable: boolean;
  summary: string;
}

interface Props {
  cockpitData: CockpitData | null;
  lang: "zh" | "en" | "de";
  userId: string;
}

const UI = {
  zh: {
    title: "Adjustment Engine",
    subtitle: "判断主权属于你。AI 是挑战者。",
    placeholder: "输入你的回应...",
    send: "发送",
    loading: "思考中...",
    round: "第",
    roundSuffix: "轮",
    rounds: ["clarify", "challenge", "conclude"],
    roundLabels: ["说清楚这个决策", "AI 挑战你的假设", "形成你的结论"],
    savePrompt: "是否将结论存入 Replay？",
    saveBtn: "存入 Replay",
    savedMsg: "已存入 Replay。",
    noCockpit: "未检测到 Cockpit 数据。建议先完成 Mirror 和 IRM 评估。",
    noCockpitCta: "前往 Cockpit →",
    stateLabel: "当前状态",
    phi: "∇Φ 内驱力",
    sigma: "Σ 外部压力",
    cap: "● 能力",
    core: "◈ 核心",
    stable: "稳定",
    unstable: "需关注",
    startBtn: "开始对话",
    startHint: "带着你的 Cockpit 状态进入。AI 不给答案，只提出你没想到的问题。",
  },
  en: {
    title: "Adjustment Engine",
    subtitle: "Decision sovereignty is yours. AI is the challenger.",
    placeholder: "Type your response...",
    send: "Send",
    loading: "Thinking...",
    round: "Round ",
    roundSuffix: "",
    rounds: ["clarify", "challenge", "conclude"],
    roundLabels: ["Name the decision", "AI challenges your assumption", "Form your conclusion"],
    savePrompt: "Save conclusion to Replay?",
    saveBtn: "Save to Replay",
    savedMsg: "Saved to Replay.",
    noCockpit: "No Cockpit data detected. Complete Mirror and IRM assessments first.",
    noCockpitCta: "Go to Cockpit →",
    stateLabel: "Current State",
    phi: "∇Φ Drive",
    sigma: "Σ Pressure",
    cap: "● Capacity",
    core: "◈ Core",
    stable: "Stable",
    unstable: "Needs attention",
    startBtn: "Begin",
    startHint: "Enter with your Cockpit state. AI gives no answers — only questions you haven't asked yourself.",
  },
  de: {
    title: "Adjustment Engine",
    subtitle: "Entscheidungssouveränität liegt bei Ihnen. KI ist der Herausforderer.",
    placeholder: "Ihre Antwort...",
    send: "Senden",
    loading: "Denkt...",
    round: "Runde ",
    roundSuffix: "",
    rounds: ["clarify", "challenge", "conclude"],
    roundLabels: ["Entscheidung benennen", "KI hinterfragt Ihre Annahme", "Schlussfolgerung bilden"],
    savePrompt: "Schlussfolgerung in Replay speichern?",
    saveBtn: "In Replay speichern",
    savedMsg: "In Replay gespeichert.",
    noCockpit: "Keine Cockpit-Daten erkannt. Bitte zuerst Mirror und IRM abschließen.",
    noCockpitCta: "Zum Cockpit →",
    stateLabel: "Aktueller Zustand",
    phi: "∇Φ Antrieb",
    sigma: "Σ Druck",
    cap: "● Kapazität",
    core: "◈ Kern",
    stable: "Stabil",
    unstable: "Aufmerksamkeit nötig",
    startBtn: "Beginnen",
    startHint: "Treten Sie mit Ihrem Cockpit-Zustand ein. KI gibt keine Antworten — nur Fragen, die Sie sich noch nicht gestellt haben.",
  },
};

function ForceBar({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
        <span style={{ fontSize: "10px", color: "rgba(232,228,220,0.5)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}>{label}</span>
        <span style={{ fontSize: "10px", color, fontFamily: "'DM Mono', monospace" }}>{value}</span>
      </div>
      <div style={{ height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "1px" }}>
        <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: "1px", transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

export default function AdjustmentDialog({ cockpitData, lang, userId }: Props) {
  const t = UI[lang];
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [round, setRound] = useState(0); // 0=clarify, 1=challenge, 2=conclude
  const [showSave, setShowSave] = useState(false);
  const [saved, setSaved] = useState(false);
  const [conclusion, setConclusion] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const buildCockpitContext = () => {
    if (!cockpitData) return null;
    return `∇Φ (Internal Drive): ${cockpitData.phi}/100
Σ (External Pressure): ${cockpitData.sigma}/100
● (Capacity): ${cockpitData.cap}/100
◈ Core Stability: ${cockpitData.coreStable ? "Stable" : "Needs attention"}
Summary: ${cockpitData.summary}`;
  };

  const handleStart = async () => {
    setStarted(true);
    setLoading(true);
    const cockpitContext = buildCockpitContext();
    try {
      const res = await fetch("/api/adjustment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [], cockpitContext, lang }),
      });
      const data = await res.json();
      setMessages([{ role: "assistant", content: data.message }]);
    } catch {
      setMessages([{ role: "assistant", content: "Connection error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // Advance round after user responds
    const nextRound = Math.min(round + 1, 2);
    if (nextRound !== round) setRound(nextRound);

    try {
      const res = await fetch("/api/adjustment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          cockpitContext: buildCockpitContext(),
          lang,
        }),
      });
      const data = await res.json();
      const assistantMsg: Message = { role: "assistant", content: data.message };
      setMessages(prev => [...prev, assistantMsg]);

      // After round 2 (conclude), show save prompt
      if (nextRound === 2 && newMessages.length >= 4) {
        setShowSave(true);
        setConclusion(input.trim());
      }
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await fetch("/api/replay/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          source: "adjustment_engine",
          conclusion,
          messages,
          cockpitSnapshot: cockpitData,
          timestamp: new Date().toISOString(),
        }),
      });
      setSaved(true);
    } catch {
      setSaved(true); // fail silently, don't block UX
    }
  };

  // ── Pre-start screen ──────────────────────────────────────────────────────
  if (!started) {
    return (
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>

        {/* State panel */}
        {cockpitData ? (
          <div style={{
            background: "#0d0d14",
            border: "1px solid #1a1a22",
            padding: "24px",
            marginBottom: "32px",
          }}>
            <p style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "10px", letterSpacing: "0.2em",
              color: "#4a4840", textTransform: "uppercase",
              marginBottom: "20px",
            }}>
              {t.stateLabel}
            </p>
            <ForceBar value={cockpitData.phi} label={t.phi} color="#c8a96e" />
            <ForceBar value={cockpitData.sigma} label={t.sigma} color="#f87171" />
            <ForceBar value={cockpitData.cap} label={t.cap} color="#34d399" />
            <div style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "10px", color: "rgba(232,228,220,0.4)", fontFamily: "'DM Mono', monospace" }}>{t.core}</span>
              <span style={{
                fontSize: "10px", letterSpacing: "0.1em",
                fontFamily: "'DM Mono', monospace",
                color: cockpitData.coreStable ? "#34d399" : "#f87171",
                border: `1px solid ${cockpitData.coreStable ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
                padding: "2px 8px",
              }}>
                {cockpitData.coreStable ? t.stable : t.unstable}
              </span>
            </div>
          </div>
        ) : (
          <div style={{
            background: "#0d0d14", border: "1px solid #1a1a22",
            padding: "24px", marginBottom: "32px",
          }}>
            <p style={{ fontSize: "13px", color: "rgba(232,228,220,0.5)", fontFamily: "'DM Mono', monospace", lineHeight: 1.7, marginBottom: "16px" }}>
              {t.noCockpit}
            </p>
            <a href="/cockpit" style={{
              fontSize: "11px", color: "#c8a96e",
              fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em",
              textDecoration: "none",
            }}>
              {t.noCockpitCta}
            </a>
          </div>
        )}

        {/* Round indicators */}
        <div style={{ display: "flex", gap: "0", marginBottom: "32px", borderTop: "1px solid #1a1a22" }}>
          {t.roundLabels.map((label, i) => (
            <div key={i} style={{
              flex: 1, padding: "12px 0",
              borderRight: i < 2 ? "1px solid #1a1a22" : "none",
              borderBottom: "1px solid #1a1a22",
            }}>
              <span style={{
                display: "block", textAlign: "center",
                fontSize: "9px", letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(200,169,110,0.35)",
                fontFamily: "'DM Mono', monospace",
              }}>
                {String(i + 1).padStart(2, "0")} · {label}
              </span>
            </div>
          ))}
        </div>

        <p style={{
          fontSize: "13px", color: "rgba(232,228,220,0.45)",
          fontFamily: "'DM Mono', monospace", lineHeight: 1.8,
          marginBottom: "32px", letterSpacing: "0.02em",
        }}>
          {t.startHint}
        </p>

        <button
          onClick={handleStart}
          style={{
            background: "#c8a96e", color: "#0a0806",
            border: "none", padding: "12px 32px",
            fontFamily: "'DM Mono', monospace",
            fontSize: "11px", letterSpacing: "0.14em",
            textTransform: "uppercase", cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          {t.startBtn}
        </button>
      </div>
    );
  }

  // ── Dialog screen ─────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: "680px", margin: "0 auto" }}>

      {/* Round progress */}
      <div style={{ display: "flex", gap: "0", marginBottom: "32px", borderTop: "1px solid #1a1a22" }}>
        {t.roundLabels.map((label, i) => (
          <div key={i} style={{
            flex: 1, padding: "12px 0",
            borderRight: i < 2 ? "1px solid #1a1a22" : "none",
            borderBottom: `1px solid ${i === round ? "rgba(200,169,110,0.6)" : "#1a1a22"}`,
            transition: "border-color 0.3s",
          }}>
            <span style={{
              display: "block", textAlign: "center",
              fontSize: "9px", letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: i === round ? "#c8a96e" : i < round ? "rgba(200,169,110,0.4)" : "rgba(200,169,110,0.2)",
              fontFamily: "'DM Mono', monospace",
              transition: "color 0.3s",
            }}>
              {String(i + 1).padStart(2, "0")} · {label}
            </span>
          </div>
        ))}
      </div>

      {/* Messages */}
      <div style={{
        minHeight: "320px", maxHeight: "480px",
        overflowY: "auto", marginBottom: "24px",
        display: "flex", flexDirection: "column", gap: "16px",
        paddingRight: "8px",
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: "flex",
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
          }}>
            <div style={{
              maxWidth: "85%",
              padding: msg.role === "assistant" ? "0" : "12px 16px",
              background: msg.role === "user" ? "rgba(200,169,110,0.08)" : "transparent",
              border: msg.role === "user" ? "1px solid rgba(200,169,110,0.15)" : "none",
            }}>
              {msg.role === "assistant" && (
                <span style={{
                  display: "block", fontSize: "9px",
                  color: "#c8a96e", letterSpacing: "0.15em",
                  fontFamily: "'DM Mono', monospace",
                  marginBottom: "8px", textTransform: "uppercase",
                }}>
                  AE ·
                </span>
              )}
              <p style={{
                fontSize: "13px", lineHeight: 1.85,
                color: msg.role === "assistant" ? "rgba(232,228,220,0.85)" : "rgba(232,228,220,0.7)",
                fontFamily: "'DM Mono', monospace",
                letterSpacing: "0.02em",
              }}>
                {msg.content}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "9px", color: "#c8a96e", fontFamily: "'DM Mono', monospace", letterSpacing: "0.15em" }}>
              {t.loading}
            </span>
            <span style={{ animation: "ae-pulse 1.2s ease-in-out infinite", color: "#c8a96e", fontSize: "16px" }}>·</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Save prompt */}
      {showSave && !saved && (
        <div style={{
          border: "1px solid rgba(200,169,110,0.2)",
          padding: "16px 20px",
          marginBottom: "20px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          background: "rgba(200,169,110,0.03)",
        }}>
          <span style={{ fontSize: "12px", color: "rgba(232,228,220,0.6)", fontFamily: "'DM Mono', monospace" }}>
            {t.savePrompt}
          </span>
          <button onClick={handleSave} style={{
            background: "transparent",
            border: "1px solid rgba(200,169,110,0.4)",
            color: "#c8a96e", padding: "6px 16px",
            fontFamily: "'DM Mono', monospace",
            fontSize: "10px", letterSpacing: "0.12em",
            cursor: "pointer",
          }}>
            {t.saveBtn}
          </button>
        </div>
      )}

      {saved && (
        <p style={{
          fontSize: "11px", color: "rgba(52,211,153,0.7)",
          fontFamily: "'DM Mono', monospace",
          letterSpacing: "0.1em", marginBottom: "20px",
        }}>
          ✓ {t.savedMsg}
        </p>
      )}

      {/* Input */}
      <div style={{ display: "flex", gap: "0", borderTop: "1px solid #1a1a22", paddingTop: "20px" }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          placeholder={t.placeholder}
          rows={3}
          style={{
            flex: 1, background: "#0d0d14",
            border: "1px solid #1a1a22",
            borderRight: "none",
            color: "#e8e4dc", padding: "12px 16px",
            fontFamily: "'DM Mono', monospace",
            fontSize: "13px", lineHeight: 1.6,
            resize: "none", outline: "none",
            letterSpacing: "0.02em",
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            background: loading || !input.trim() ? "#1a1a22" : "#c8a96e",
            color: loading || !input.trim() ? "#4a4840" : "#0a0806",
            border: "none", padding: "0 20px",
            fontFamily: "'DM Mono', monospace",
            fontSize: "11px", letterSpacing: "0.12em",
            cursor: loading || !input.trim() ? "default" : "pointer",
            transition: "all 0.2s", minWidth: "72px",
          }}
        >
          {loading ? "···" : t.send}
        </button>
      </div>

      <style>{`
        @keyframes ae-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        textarea::placeholder { color: rgba(232,228,220,0.2); }
        div::-webkit-scrollbar { width: 3px; }
        div::-webkit-scrollbar-track { background: transparent; }
        div::-webkit-scrollbar-thumb { background: rgba(200,169,110,0.2); }
      `}</style>
    </div>
  );
}
