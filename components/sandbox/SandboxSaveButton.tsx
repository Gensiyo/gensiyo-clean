"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import type { Lang } from "@/lib/lang";

interface Props {
  challengeId: string;
  dimension: string;
  score: number;
  lang: Lang;
}

const labels: Record<Lang, { btn: string; saving: string; done: string; error: string }> = {
  zh: { btn: "保存到 Cockpit", saving: "保存中...", done: "✓ 已保存到 Cockpit", error: "保存失败" },
  en: { btn: "Save to Cockpit", saving: "Saving...", done: "✓ Saved to Cockpit", error: "Could not save" },
  de: { btn: "Im Cockpit speichern", saving: "Speichern...", done: "✓ Im Cockpit gespeichert", error: "Fehler" },
};

export function SandboxSaveButton({ challengeId, dimension, score, lang }: Props) {
  const [status, setStatus] = useState<"idle"|"saving"|"done"|"error">("idle");
  const L = labels[lang] ?? labels.en;

  const handleSave = async () => {
    setStatus("saving");
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const { error } = await supabase.from("sandbox_attempts").insert({
        id: `sb_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
        user_id: user?.id ?? null,
        challenge_id: challengeId,
        dimension,
        score,
      });
      if (error) throw error;
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") return (
    <div style={{ fontFamily:"'DM Mono',monospace", fontSize:".7rem", color:"#4A8A5A", letterSpacing:".1em" }}>{L.done}</div>
  );

  return (
    <button onClick={handleSave} disabled={status==="saving"}
      style={{ fontFamily:"'DM Mono',monospace", fontSize:".7rem", letterSpacing:".1em", textTransform:"uppercase", padding:".7rem 1.5rem", background: status==="error" ? "#8A3A3A" : "#c8a96e", color:"#0a0806", border:"none", cursor:"pointer", opacity: status==="saving" ? 0.5 : 1 }}>
      {status==="saving" ? L.saving : status==="error" ? L.error : L.btn}
    </button>
  );
}
