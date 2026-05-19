"use client";

import { useState } from "react";
import type { Lang } from "@/lib/lang";

interface Props {
  module: string;
  data: Record<string, unknown>;
  vectorJson?: Record<string, unknown>;
  riskLevel?: string;
  lang: Lang;
  isZh: boolean;
  serif: string;
  mono: string;
}

const labels: Record<string, { btn: string; saving: string; done: string; doneDesc: string; error: string }> = {
  en: { btn: "Save to Cockpit", saving: "Saving...", done: "Saved to Cockpit", doneDesc: "Now visible in your Cockpit cognitive state record.", error: "Could not save — try again" },
  de: { btn: "Im Cockpit speichern", saving: "Speichern...", done: "Im Cockpit gespeichert", doneDesc: "Jetzt in Ihrem Cockpit-Kognitionsstatus sichtbar.", error: "Konnte nicht gespeichert werden" },
  zh: { btn: "保存到 Cockpit", saving: "保存中...", done: "已保存到 Cockpit", doneDesc: "现在可以在你的 Cockpit 认知状态记录中查看。", error: "无法保存——请重试" },
};

export function IRMSaveButton({ module, data, vectorJson, riskLevel, lang, isZh, serif, mono }: Props) {
  const [status, setStatus] = useState<"idle"|"saving"|"done"|"error">("idle");
  const L = labels[lang] ?? labels.en;
  const gold = "#c8a96e";
  const green = "#4A8A5A";

  const handleSave = async () => {
    setStatus("saving");
    try {
      const res = await fetch("/api/mirror/save-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          module,
          riskLevel: riskLevel ?? "medium",
          answersJson: data,
          vectorJson: vectorJson ?? data,
          topDriversJson: {},
          signalsJson: {},
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("done");
      } else {
        console.error(json.error);
        setStatus("error");
      }
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div style={{ display:"flex", alignItems:"center", gap:".75rem", padding:".85rem 1.25rem", border:`1px solid ${green}44`, background:`${green}08` }}>
        <div style={{ width:18, height:18, borderRadius:"50%", background:green, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <span style={{ color:"#fff", fontSize:".65rem" }}>✓</span>
        </div>
        <div>
          <p style={{ fontFamily:mono, fontSize:".6rem", letterSpacing:".12em", color:green, textTransform:"uppercase" as const, marginBottom:".2rem" }}>{L.done}</p>
          <p style={{ fontFamily:isZh?serif:mono, fontSize:".72rem", color:"#a0a098", letterSpacing:isZh?".03em":".01em" }}>{L.doneDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <button onClick={handleSave} disabled={status==="saving"}
      style={{ display:"inline-flex", alignItems:"center", gap:".5rem", padding:".75rem 1.75rem", background:status==="error"?"#8A3A3A":gold, color:"#0a0806", fontFamily:mono, fontSize:".68rem", letterSpacing:".12em", textTransform:"uppercase" as const, fontWeight:500, border:"none", cursor:status==="saving"?"not-allowed":"pointer", opacity:status==="saving"?0.5:1, transition:"opacity .2s" }}
      onMouseEnter={e=>{ if(status!=="saving")(e.currentTarget as HTMLElement).style.opacity=".85"; }}
      onMouseLeave={e=>{ if(status!=="saving")(e.currentTarget as HTMLElement).style.opacity="1"; }}
    >
      {status==="saving"?L.saving:status==="error"?L.error:L.btn}
    </button>
  );
}
