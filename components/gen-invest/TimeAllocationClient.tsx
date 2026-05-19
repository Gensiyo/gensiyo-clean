"use client";

import type { Lang } from "@/lib/lang";
import AttentionField from "@/components/gen-invest/AttentionField";

function t(lang: Lang) {
  if (lang === "zh")
    return {
      lead: "时间当作“文明尺度控制变量”的第一次落地。",
      note: "不追求完美分配。只追求可修正。",
    };
  if (lang === "de")
    return {
      lead: "Zeit als erste UI-Landung von „Timescale Control“.",
      note: "Nicht perfekt verteilen. Nur korrigierbar bleiben.",
    };
  return {
    lead: "Time as the first UI landing of “timescale control”.",
    note: "No perfect allocation. Only corrigibility.",
  };
}

export default function TimeAllocationClient({ lang }: { lang: Lang }) {
  const c = t(lang);
  return (
    <>
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
          <div className="text-sm font-semibold opacity-90">{c.lead}</div>
          <div className="mt-2 text-xs opacity-60">{c.note}</div>
        </div>
      </div>

      <AttentionField lang={lang} />
    </>
  );
}

