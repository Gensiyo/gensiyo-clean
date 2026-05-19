// ─────────────────────────────────────────────────────────────────────────────
// FILE 4: app/replay/records/page.tsx
// Replay records — reads from Supabase (auth) or localStorage (fallback)
// ─────────────────────────────────────────────────────────────────────────────

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang/clientLang";
import type { Lang } from "@/lib/lang";
import {
  getReplayEntries,
  localGetEntries,
  deleteReplayEntry,
  localDeleteEntry,
  updateDecisionTitle,
  localUpdateTitle,
  supabase,
  type ReplayEntry,
} from "@/lib/db/gensiyo";

// ── Helpers ───────────────────────────────────────────────────────────────────
const windowColor = (s: number) =>
  s >= 18 ? "#8A3A3A" : s >= 15 ? "#8A5A3A" : s >= 11 ? "#B8860B" : "#4A8A5A";

function windowLabel(s: number, l: Lang) {
  const i = s >= 18 ? 3 : s >= 15 ? 2 : s >= 11 ? 1 : 0;
  return (["Open","Narrowing","Closing","Closed"] as const)[i];
}

function couplingLabel(s: number, l: Lang) {
  return s >= 18 ? {en:"Tight",de:"Eng",zh:"紧密"}[l]
    : s >= 11 ? {en:"Moderate",de:"Mittel",zh:"中等"}[l]
    : {en:"Loose",de:"Locker",zh:"松散"}[l];
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function ReplayRecordsPage() {
  const { lang } = useLang();
  const safeLang: Lang = (["en","de","zh"] as Lang[]).includes(lang as Lang) ? (lang as Lang) : "en";
  const isZh = safeLang === "zh";
  const serif = isZh ? "'Noto Serif SC',Georgia,serif" : "'Fraunces',Georgia,serif";
  const mono  = "'DM Mono',monospace";
  const TA    = "#6A5A8A";
  const TB    = "#4A7A6A";

  const [entries, setEntries]     = useState<ReplayEntry[]>([]);
  const [loading, setLoading]     = useState(true);
  const [userId, setUserId]       = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [tab, setTab]             = useState<"all"|"pending"|"complete">("all");

  // Load entries — Supabase if authenticated, localStorage otherwise
  const loadEntries = useCallback(async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserId(user.id);
      const data = await getReplayEntries(user.id);
      setEntries(data);
    } else {
      setUserId(null);
      setEntries(localGetEntries());
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadEntries(); }, [loadEntries]);

  const handleDelete = async (id: string) => {
    if (userId) {
      await deleteReplayEntry(id);
    } else {
      localDeleteEntry(id);
    }
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const handleRenameSubmit = async (id: string) => {
    if (userId) {
      await updateDecisionTitle(id, editTitle);
    } else {
      localUpdateTitle(id, editTitle);
    }
    setEntries(prev => prev.map(e => e.id === id ? { ...e, decision_title: editTitle } : e));
    setEditingId(null);
  };

  const L = {
    en: { label:"REPLAY", title:"Decision Records", subtitle:"Track B entries await Track A completion. The delta is your cognitive capital.", tabs:{all:"All",pending:"Awaiting Track A",complete:"Complete"}, empty:"No records yet.", emptyDesc:"Run IRM-05 on a real decision and save it as a Track B record.", toIRM5:"Run IRM-05 →", addTrackA:"Complete Track A →", viewDelta:"View Delta →", tbLabel:"Track B recorded", taLabel:"Complete", del:"Delete", editTitle:"Name this decision", save:"Save", coupling:"Coupling", window:"Window", bias:"Bias", pending:"Awaiting Track A evaluation" },
    de: { label:"REPLAY", title:"Entscheidungsaufzeichnungen", subtitle:"Spur-B-Einträge warten auf Spur-A-Abschluss. Das Delta ist Ihr kognitives Kapital.", tabs:{all:"Alle",pending:"Wartet auf Spur A",complete:"Vollständig"}, empty:"Noch keine Aufzeichnungen.", emptyDesc:"Führen Sie IRM-05 für eine echte Entscheidung aus.", toIRM5:"IRM-05 ausführen →", addTrackA:"Spur A abschließen →", viewDelta:"Delta ansehen →", tbLabel:"Spur B aufgezeichnet", taLabel:"Vollständig", del:"Löschen", editTitle:"Diese Entscheidung benennen", save:"Speichern", coupling:"Kopplung", window:"Fenster", bias:"Verzerrung", pending:"Wartet auf Spur-A-Bewertung" },
    zh: { label:"REPLAY", title:"决策记录", subtitle:"Track B 条目等待 Track A 完成。差距就是你的认知资本。", tabs:{all:"全部",pending:"等待 Track A",complete:"完整"}, empty:"还没有记录。", emptyDesc:"对一个真实决策运行 IRM-05 并保存为 Track B 记录。", toIRM5:"运行 IRM-05 →", addTrackA:"完成 Track A →", viewDelta:"查看 Delta →", tbLabel:"Track B 已记录", taLabel:"完整", del:"删除", editTitle:"为这个决策命名", save:"保存", coupling:"耦合性", window:"窗口", bias:"偏误", pending:"等待 Track A 评估" },
  }[safeLang];

  const filtered = entries
    .filter(e => tab === "all" ? true : tab === "pending" ? e.status === "track_b_only" : e.status === "complete")
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const pending  = entries.filter(e => e.status === "track_b_only").length;
  const complete = entries.filter(e => e.status === "complete").length;

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(
      safeLang === "de" ? "de-DE" : safeLang === "zh" ? "zh-CN" : "en-US",
      { year: "numeric", month: "short", day: "numeric" }
    );

  return (
    <div style={{ background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400&family=Fraunces:opsz,wght@9..144,200;9..144,300&family=Noto+Serif+SC:wght@200;300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .rr-in { animation: fadeUp .45s ease both; }
        .rr-tab { padding:.5rem 1.25rem; font-family:'DM Mono',monospace; font-size:.62rem; letter-spacing:.1em; text-transform:uppercase; background:transparent; border:1px solid #1a1a22; color:#5a5850; cursor:pointer; transition:all .2s; }
        .rr-tab.on { border-color:#c8a96e; color:#c8a96e; background:#0d0d14; }
        .rr-tab:hover:not(.on) { border-color:#2a2a38; color:#9a9890; }
        .rr-card { background:#0d0d14; border:1px solid #1a1a22; padding:1.5rem; transition:border-color .2s; }
        .rr-card:hover { border-color:#2a2a38; }
        .rr-btn { font-family:'DM Mono',monospace; font-size:.62rem; letter-spacing:.1em; text-transform:uppercase; background:transparent; border:1px solid #2a2a38; color:#5a5850; padding:.45rem 1rem; cursor:pointer; transition:all .2s; text-decoration:none; display:inline-flex; align-items:center; gap:.4rem; }
        .rr-btn:hover { border-color:#3a3a48; color:#9a9890; }
        .rr-btn.hi { border-color:rgba(200,169,110,.35); color:#c8a96e; }
        .rr-btn.hi:hover { border-color:#c8a96e; background:rgba(200,169,110,.05); }
        .rr-input { background:#131318; border:1px solid #2a2a38; color:#e8e6e0; padding:.5rem .75rem; font-family:'DM Mono',monospace; font-size:.75rem; outline:none; width:220px; }
        .rr-input:focus { border-color:rgba(200,169,110,.4); }
        .rr-noise { position:fixed; inset:0; pointer-events:none; opacity:.018; z-index:9999; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:200px 200px; }
      `}</style>
      <div className="rr-noise" />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "6rem 2rem 5rem" }}>

        {/* Header */}
        <div className="rr-in" style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".28em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "1rem" }}>{L.label}</p>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap" }}>
            <div>
              <h1 style={{ fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 200, letterSpacing: isZh ? ".02em" : "-.02em", color: "#f0ede6", lineHeight: 1.1, marginBottom: ".6rem" }}>{L.title}</h1>
              <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".8rem", color: "#c8c4bc", lineHeight: 1.65, letterSpacing: isZh ? ".03em" : ".02em" }}>{L.subtitle}</p>
            </div>
            <Link href="/mirror/irm-05" className="rr-btn hi" style={{ flexShrink: 0 }}>{L.toIRM5}</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="rr-in" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2px", marginBottom: "2rem" }}>
          {[
            { label: isZh ? "总记录" : safeLang === "de" ? "Gesamt" : "Total", val: entries.length, color: "#c8a96e" },
            { label: L.tabs.pending, val: pending, color: TA },
            { label: L.tabs.complete, val: complete, color: TB },
          ].map((s, i) => (
            <div key={i} style={{ padding: "1.1rem", background: "#0d0d14", border: "1px solid #1a1a22" }}>
              <p style={{ fontFamily: mono, fontSize: ".52rem", letterSpacing: ".14em", color: "#7a7a88", textTransform: "uppercase", marginBottom: ".35rem" }}>{s.label}</p>
              <p style={{ fontFamily: serif, fontSize: "2rem", fontWeight: 200, color: s.color, lineHeight: 1 }}>{loading ? "—" : s.val}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="rr-in" style={{ display: "flex", gap: "2px", marginBottom: "2rem" }}>
          {(["all", "pending", "complete"] as const).map(t => (
            <button key={t} className={`rr-tab${tab === t ? " on" : ""}`} onClick={() => setTab(t)}>
              {L.tabs[t]}{t === "pending" && pending > 0 ? ` (${pending})` : ""}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ padding: "3rem", textAlign: "center" }}>
            <p style={{ fontFamily: mono, fontSize: ".65rem", color: "#4a4a58", letterSpacing: ".15em" }}>
              {isZh ? "加载中..." : safeLang === "de" ? "Laden..." : "Loading..."}
            </p>
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="rr-in" style={{ padding: "4rem 2rem", textAlign: "center", border: "1px solid #131318", background: "#0d0d14" }}>
            <p style={{ fontFamily: serif, fontSize: "1.15rem", fontWeight: 200, color: "#7a7a88", marginBottom: ".75rem" }}>{L.empty}</p>
            {tab === "all" && (
              <>
                <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".75rem", color: "#4a4a58", lineHeight: 1.7, marginBottom: "1.5rem" }}>{L.emptyDesc}</p>
                <Link href="/mirror/irm-05" className="rr-btn hi">{L.toIRM5}</Link>
              </>
            )}
          </div>
        )}

        {/* Entries */}
        {!loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {filtered.map((entry, idx) => {
              const tB     = entry.track_b ?? { coupling: 0, inertia: 0, bias: 0, active_biases: [] };
              const isPend = entry.status === "track_b_only";
              const dScore = entry.delta?.delta_score;
              const dColor = dScore == null ? "#7a7a88" : dScore >= 70 ? "#8A3A3A" : dScore >= 40 ? "#8A5A3A" : "#4A8A5A";
              const isEdit = editingId === entry.id;

              return (
                <div key={entry.id} className="rr-card rr-in" style={{ animationDelay: `${idx * 0.04}s` }}>

                  {/* Title row */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "1.1rem", flexWrap: "wrap" }}>
                    <div style={{ flex: 1 }}>
                      {isEdit ? (
                        <div style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
                          <input className="rr-input" value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                            onKeyDown={e => { if (e.key === "Enter") handleRenameSubmit(entry.id); if (e.key === "Escape") setEditingId(null); }}
                            placeholder={L.editTitle} autoFocus />
                          <button className="rr-btn hi" onClick={() => handleRenameSubmit(entry.id)}>{L.save}</button>
                        </div>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", gap: ".6rem", cursor: "pointer" }}
                          onClick={() => { setEditingId(entry.id); setEditTitle(entry.decision_title || ""); }}>
                          <p style={{ fontFamily: serif, fontSize: ".95rem", fontWeight: 300, color: "#e8e6e0", letterSpacing: isZh ? ".02em" : "-.01em" }}>
                            {entry.decision_title || (isZh ? "未命名决策" : safeLang === "de" ? "Unbenannte Entscheidung" : "Unnamed decision")}
                          </p>
                          <span style={{ fontFamily: mono, fontSize: ".52rem", color: "#4a4a58" }}>✎</span>
                        </div>
                      )}
                      <p style={{ fontFamily: mono, fontSize: ".56rem", color: "#4a4a58", letterSpacing: ".1em", marginTop: ".25rem" }}>{fmtDate(entry.created_at)}</p>
                    </div>

                    {/* Status */}
                    <div style={{ display: "flex", alignItems: "center", gap: ".5rem", flexShrink: 0 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: isPend ? TA : TB }} />
                      <span style={{ fontFamily: mono, fontSize: ".52rem", letterSpacing: ".1em", color: isPend ? TA : TB, textTransform: "uppercase" }}>
                        {isPend ? L.tbLabel : L.taLabel}
                      </span>
                    </div>
                  </div>

                  {/* Track B metrics */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2px", marginBottom: "1rem" }}>
                    {[
                      { label: L.coupling, val: couplingLabel(tB.coupling, safeLang), color: tB.coupling >= 18 ? "#8A3A3A" : tB.coupling >= 11 ? "#B8860B" : "#4A8A5A" },
                      { label: L.window,   val: windowLabel(tB.inertia, safeLang),   color: windowColor(tB.inertia) },
                      { label: L.bias,     val: `${tB.bias}/30`,                     color: tB.bias >= 21 ? "#8A3A3A" : tB.bias >= 13 ? "#B8860B" : "#4A8A5A" },
                    ].map((m, i) => (
                      <div key={i} style={{ padding: ".65rem .9rem", background: "#131318", borderLeft: `2px solid ${m.color}` }}>
                        <p style={{ fontFamily: mono, fontSize: ".5rem", letterSpacing: ".12em", color: "#7a7a88", textTransform: "uppercase", marginBottom: ".25rem" }}>{m.label}</p>
                        <p style={{ fontFamily: serif, fontSize: ".9rem", fontWeight: 300, color: m.color }}>{m.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* Active biases */}
                  {tB.active_biases.length > 0 && (
                    <div style={{ display: "flex", gap: "3px", flexWrap: "wrap", marginBottom: ".85rem" }}>
                      {tB.active_biases.flatMap(b => 
                        b.includes(',') ? b.split(',') : 
                        b.length > 20 ? b.match(/[A-Z][a-z]+/g) || [b] : [b]
                      ).filter(Boolean).map(b => {
                        const bc: Record<string, string> = { sunk:"#8A5A3A", overconfidence:"#6A5A8A", normalcy:"#5A7A6A", escalation:"#8A3A3A", groupthink:"#3A5A8A", planning:"#7A8A3A", status:"#6A6A8A" };
                        return (
                          <span key={b} style={{ fontFamily: mono, fontSize: ".5rem", letterSpacing: ".07em", color: bc[b] || "#a0a0a0", padding: ".18rem .55rem", border: `1px solid ${bc[b] || "#7a7a88"}44`, textTransform: "uppercase" }}>
                            {b}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* Delta badge (complete entries) */}
                  {dScore != null && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: ".65rem", padding: ".6rem 1rem", background: "#131318", borderLeft: `2px solid ${dColor}`, marginBottom: ".85rem" }}>
                      <span style={{ fontFamily: mono, fontSize: ".9rem", color: dColor, lineHeight: 1 }}>Δ</span>
                      <span style={{ fontFamily: mono, fontSize: ".68rem", color: dColor }}>{dScore}/100</span>
                    </div>
                  )}

                  {/* Pending nudge */}
                  {isPend && (
                    <div style={{ padding: ".7rem .9rem", background: `${TA}11`, border: `1px solid ${TA}22`, marginBottom: ".85rem" }}>
                      <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".7rem", color: TA, lineHeight: 1.55, letterSpacing: isZh ? ".03em" : ".01em" }}>{L.pending}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                    {isPend ? (
                      <Link href={`/replay/evaluate/${entry.id}`} className="rr-btn hi">{L.addTrackA}</Link>
                    ) : (
                      <Link href={`/replay/delta/${entry.id}`} className="rr-btn hi">{L.viewDelta}</Link>
                    )}
                    <button className="rr-btn" onClick={() => handleDelete(entry.id)} style={{ color: "#5a3a3a", borderColor: "#3a2a2a" }}>
                      {L.del}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        <p style={{ marginTop: "4rem", fontFamily: mono, fontSize: ".56rem", color: "#1a1a28", letterSpacing: ".14em" }}>
          GENSIYO · REPLAY · Dual-Track Decision Records
        </p>
      </div>
    </div>
  );
}

