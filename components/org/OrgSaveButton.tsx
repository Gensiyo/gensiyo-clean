"use client";
// components/org/OrgSaveButton.tsx
// Saves OCE Quick Scan results to Supabase org_assessments

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import type { Lang } from "@/lib/lang";

interface Props {
  csi: number;
  ii: number;
  dfl: number;
  lang: Lang;
}

const labels: Record<Lang, { btn: string; saving: string; done: string; error: string }> = {
  zh: { btn: "保存到 Meso Cockpit", saving: "保存中...", done: "✓ 已保存到 Meso Cockpit", error: "保存失败，请重试" },
  en: { btn: "Save to Meso Cockpit", saving: "Saving...", done: "✓ Saved to Meso Cockpit", error: "Could not save" },
  de: { btn: "Im Meso Cockpit speichern", saving: "Speichern...", done: "✓ Im Meso Cockpit gespeichert", error: "Fehler" },
};

export function OrgSaveButton({ csi, ii, dfl, lang }: Props) {
  const [status, setStatus] = useState<"idle"|"saving"|"done"|"error">("idle");
  const L = labels[lang] ?? labels.en;

  const handleSave = async () => {
    setStatus("saving");
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("gensiyo_id")
        .eq("id", user?.id ?? "")
        .single();

      const { error } = await supabase.from("org_assessments").insert({
        id: `oce_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
        user_id: user?.id ?? null,
        org_id: profile?.gensiyo_id ?? null,
        type: "quick-scan",
        csi,
        ii,
        dfl,
      });

      if (error) throw error;
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") return (
    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:".7rem", color:"#34d399", letterSpacing:".1em", padding:".75rem 0" }}>
      {L.done}
    </div>
  );

  return (
    <button onClick={handleSave} disabled={status==="saving"}
      style={{
        fontFamily:"'DM Mono',monospace", fontSize:".65rem", letterSpacing:".12em",
        textTransform:"uppercase", padding:".75rem 1.75rem",
        background: status==="error" ? "#8A3A3A" : "#60a5fa",
        color:"#0a0806", border:"none", cursor: status==="saving" ? "not-allowed" : "pointer",
        opacity: status==="saving" ? 0.5 : 1, transition:"opacity .2s",
      }}>
      {status==="saving" ? L.saving : status==="error" ? L.error : L.btn}
    </button>
  );
}


