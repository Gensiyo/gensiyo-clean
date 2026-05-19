"use client";

import Link from "next/link";
import type { Lang } from "@/lib/lang";

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "Presence Mode",
      stateOn: "当前处于 Presence Mode",
      hint: "先进入“在场”，再进入分配。不是效率工具，而是可修正窗口。",
      cta: "Attention Field →",
      exit: "退出 Presence Mode",
    };
  }
  if (lang === "de") {
    return {
      title: "Presence Mode",
      stateOn: "Presence Mode ist aktiv",
      hint: "Erst Präsenz, dann Allokation. Kein Effizienz-Tool — ein Korrekturfenster.",
      cta: "Attention Field →",
      exit: "Presence Mode verlassen",
    };
  }
  return {
    title: "Presence Mode",
    stateOn: "Presence Mode is active",
    hint: "Presence first, allocation next. Not productivity—an interruptibility window.",
    cta: "Attention Field →",
    exit: "Exit Presence Mode",
  };
}

export default function CockpitPresencePanel({
  lang,
  onExit,
}: {
  lang: Lang;
  onExit: () => void;
}) {
  const dict = t(lang);

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold opacity-90">{dict.title}</div>
          <div className="mt-1 text-xs opacity-70">{dict.stateOn}</div>
          <div className="mt-3 text-xs opacity-70">{dict.hint}</div>
        </div>

        <div className="flex flex-col gap-2 items-end">
          {/* ✅ Presence → Gen-Invest 联动入口 */}
          <Link
            href="/gen-invest?mode=presence"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500/90 px-4 py-2 text-xs font-semibold text-black hover:bg-cyan-400"
          >
            {dict.cta}
          </Link>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10"
          >
            {dict.exit}
          </button>
        </div>
      </div>
    </div>
  );
}

