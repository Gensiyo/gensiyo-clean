// ─────────────────────────────────────────────────────────────────────────────
// FILE 3: components/replay/TrackBSaveButton.tsx
// Saves IRM-05 result as Track B record
// Uses Supabase when authenticated, localStorage as fallback
// ─────────────────────────────────────────────────────────────────────────────

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  saveTrackB,
  localSaveTrackB,
  type TrackBData,
} from "@/lib/db/gensiyo";
import { supabase } from "@/lib/db/gensiyo";
import type { Lang } from "@/lib/lang";

interface Props {
  lang: Lang;
  isZh: boolean;
  serif: string;
  mono: string;
  params: {
    coupling: string; inertia: string; revers: string;
    bias: string; activeBiases: string; q19: string; profileKey: string;
  };
}

const IRM5 = "#B8860B";

const labels: Record<Lang, {
  title: string; desc: string; btn: string;
  saving: string; done: string; doneDesc: string;
  doneBtn: string; error: string; what: string;
  items: string[];
}> = {
  en: {
    title: "Save as Track B Record",
    desc: "This IRM-05 scan is the structural record of your decision — created before the outcome. Saving it starts your cognitive capital accumulation loop.",
    btn: "Save Track B Record",
    saving: "Saving...",
    done: "Saved — Track B record created",
    doneDesc: "This decision is now in your Replay module with full structural calibration.",
    doneBtn: "Open Replay →",
    error: "Could not save — try again",
    what: "What gets saved",
    items: [
      "Decision risk architecture: coupling · inertia · reversibility · bias activation",
      "Adjustment window phase and time pressure",
      "Your IRM profile snapshot at this moment",
      "Timestamp — immune to retrospective revision",
    ],
  },
  de: {
    title: "Als Track-B-Datensatz speichern",
    desc: "Dieser IRM-05-Scan ist der strukturelle Datensatz Ihrer Entscheidung — vor dem Ergebnis erstellt. Das Speichern startet Ihre kognitive Kapitalakkumulationsschleife.",
    btn: "Track-B-Datensatz speichern",
    saving: "Speichern...",
    done: "Gespeichert — Track-B-Datensatz erstellt",
    doneDesc: "Diese Entscheidung ist jetzt in Ihrem Replay-Modul mit vollständiger struktureller Kalibrierung.",
    doneBtn: "Replay öffnen →",
    error: "Konnte nicht gespeichert werden — erneut versuchen",
    what: "Was gespeichert wird",
    items: [
      "Entscheidungsrisikoarchitektur: Kopplung · Trägheit · Reversibilität · Verzerrungsaktivierung",
      "Anpassungsfensterphase und Zeitdruck",
      "Ihr IRM-Profilschnappschuss in diesem Moment",
      "Zeitstempel — immun gegen nachträgliche Revision",
    ],
  },
  zh: {
    title: "保存为 Track B 记录",
    desc: "这次 IRM-05 扫描是你决策的结构性记录——在结果出现之前创建。保存它将启动你的认知资本积累循环。",
    btn: "保存 Track B 记录",
    saving: "保存中...",
    done: "已保存——Track B 记录已创建",
    doneDesc: "这个决策现在在你的 Replay 模块中，带有完整的结构性校准。",
    doneBtn: "打开 Replay →",
    error: "无法保存——请重试",
    what: "保存的内容",
    items: [
      "决策风险架构：耦合性 · 惯性 · 可逆性 · 偏误激活",
      "调整窗口阶段和时间压力",
      "此刻你的 IRM 档案快照",
      "时间戳——不可事后修改",
    ],
  },
};

export function TrackBSaveButton({ lang, isZh, serif, mono, params }: Props) {
  const router = useRouter();
  const [saved, setSaved] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [savedId, setSavedId] = useState<string | null>(null);
  const L = labels[lang];

  const trackBData: TrackBData = {
    coupling: Number(params.coupling),
    inertia: Number(params.inertia),
    revers: Number(params.revers),
    bias: Number(params.bias),
    active_biases: params.activeBiases.split(",").filter(Boolean),
    q19: Number(params.q19),
    profile_key: params.profileKey,
  };

  const handleSave = async () => {
    setSaved("saving");
    try {
      // Try Supabase first
      const { data: { user } } = await supabase.auth.getUser();

      let entryId: string | null = null;

      if (user) {
        const entry = await saveTrackB(user.id, trackBData);
        entryId = entry?.id ?? null;
      }

      if (!entryId) {
        // Fallback to localStorage
        entryId = localSaveTrackB(trackBData);
      }

      setSavedId(entryId);
      setSaved("done");
    } catch (err) {
      console.error("Track B save error:", err);
      // Last resort: localStorage
      try {
        const id = localSaveTrackB(trackBData);
        setSavedId(id);
        setSaved("done");
      } catch {
        setSaved("error");
      }
    }
  };

  if (saved === "done") {
    return (
      <div style={{ border: `1px solid #4A8A5A44`, background: "linear-gradient(160deg,#041308,#0a0a0f)", padding: "2rem 2.5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#4A8A5A,transparent)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: ".85rem", marginBottom: "1rem" }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#4A8A5A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#fff", fontSize: ".75rem", lineHeight: 1 }}>✓</span>
          </div>
          <p style={{ fontFamily: mono, fontSize: ".65rem", letterSpacing: ".15em", color: "#4A8A5A", textTransform: "uppercase" }}>{L.done}</p>
        </div>
        <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".8rem", color: "#7a9870", lineHeight: 1.7, letterSpacing: isZh ? ".03em" : ".01em", marginBottom: "1.25rem" }}>{L.doneDesc}</p>
        <button
          onClick={() => router.push(savedId ? `/replay/records` : "/replay")}
          style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", padding: ".75rem 1.75rem", background: "#4A8A5A", color: "#ffffff", fontFamily: mono, fontSize: ".68rem", letterSpacing: ".12em", textTransform: "uppercase", border: "none", cursor: "pointer", transition: "opacity .2s" }}
          onMouseEnter={e => (e.target as HTMLElement).style.opacity = ".85"}
          onMouseLeave={e => (e.target as HTMLElement).style.opacity = "1"}
        >
          {L.doneBtn}
        </button>
      </div>
    );
  }

  return (
    <div style={{ border: `1px solid ${IRM5}44`, background: "linear-gradient(160deg,#130f04,#0a0a0f)", padding: "2rem 2.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,transparent,${IRM5},transparent)` }} />

      <p style={{ fontFamily: mono, fontSize: ".6rem", letterSpacing: ".2em", color: IRM5, textTransform: "uppercase", marginBottom: ".75rem" }}>{L.title}</p>
      <p style={{ fontFamily: isZh ? serif : mono, fontSize: ".82rem", color: "#9a9890", lineHeight: 1.75, letterSpacing: isZh ? ".04em" : ".02em", marginBottom: "1.5rem" }}>{L.desc}</p>

      {/* What gets saved */}
      <div style={{ marginBottom: "1.75rem" }}>
        <p style={{ fontFamily: mono, fontSize: ".55rem", letterSpacing: ".15em", color: "#4a4a38", textTransform: "uppercase", marginBottom: ".6rem" }}>{L.what}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          {L.items.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: ".6rem" }}>
              <span style={{ fontFamily: mono, fontSize: ".55rem", color: IRM5, flexShrink: 0, marginTop: ".2rem" }}>→</span>
              <span style={{ fontFamily: isZh ? serif : mono, fontSize: ".75rem", color: "#6a6860", lineHeight: 1.65, letterSpacing: isZh ? ".03em" : ".01em" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {saved === "error" && (
        <p style={{ fontFamily: mono, fontSize: ".65rem", color: "#8A3A3A", letterSpacing: ".08em", marginBottom: ".75rem" }}>{L.error}</p>
      )}

      <button
        onClick={handleSave}
        disabled={saved === "saving"}
        style={{
          display: "inline-flex", alignItems: "center", gap: ".6rem",
          padding: ".9rem 2rem", background: saved === "error" ? "#8A3A3A" : IRM5,
          color: "#0a0806", fontFamily: mono, fontSize: ".7rem",
          letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 500,
          border: "none", cursor: saved === "saving" ? "not-allowed" : "pointer",
          opacity: saved === "saving" ? 0.5 : 1,
          transition: "opacity .2s, transform .15s",
        }}
        onMouseEnter={e => { if (saved !== "saving") (e.target as HTMLElement).style.opacity = ".85"; }}
        onMouseLeave={e => { if (saved !== "saving") (e.target as HTMLElement).style.opacity = "1"; }}
      >
        {saved === "saving" ? L.saving : L.btn}
      </button>
    </div>
  );
}


