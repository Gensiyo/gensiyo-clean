"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

type Mode = "stop" | "slow" | "go";

function inferMode(sp: URLSearchParams): Mode {
  const guard = sp.get("guard");     // stop | pass
  const boundary = sp.get("boundary"); // 0 | 1
  const cooled = sp.get("cooled");     // 0 | 1
  const from = sp.get("from");         // irm-01/02/03 (optional)

  // 强停：guard stop 或 边界失败
  if (guard === "stop" || boundary === "0") return "stop";

  // 慢行：来自 IRM-02 且未冷却，或显式 cooled=0
  if (cooled === "0" || (from === "irm-02" && cooled !== "1")) return "slow";

  return "go";
}

// SVG 上三个点位（可调）
const POS: Record<Mode, { left: string; top: string; label: string; hint: string }> = {
  stop: { left: "28%", top: "72%", label: "STOP", hint: "Defensive zone · protect reversibility first" },
  slow: { left: "47%", top: "56%", label: "SLOW", hint: "Near θc · cool down / clarify assumptions" },
  go:   { left: "73%", top: "30%", label: "GO",   hint: "Generative zone · proceed with Method (C³R)" },
};

export default function ThetaSpace() {
  const sp = useSearchParams();
  const mode = React.useMemo(() => inferMode(sp), [sp]);
  const p = POS[mode];
  
  const ctaHref =
  mode === "stop"
    ? "/learn/foundations/irreversible-harm"
    : mode === "slow"
    ? "/mirror/irm-02"
    : "/method";

const ctaLabel =
  mode === "stop"
    ? "Learn: Irreversible harm →"
    : mode === "slow"
    ? "Go to IRM-02 cooling →"
    : "Continue to Method →";

  return (
    <div className="rounded-2xl border overflow-hidden">
      <div className="relative w-full" style={{ aspectRatio: "900 / 420" }}>
        <img
          src="/theta-space.v1.svg"
          alt="θ-space attractor map"
          className="absolute inset-0 w-full h-full object-contain"
        />

        {/* marker */}
        <div
          className="absolute"
          style={{ left: p.left, top: p.top, transform: "translate(-50%, -50%)" }}
        >
          <div className="rounded-full border px-2 py-1 text-xs bg-white/75 dark:bg-black/45">
            ● {p.label}
          </div>
        </div>
      </div>

      <div className="p-4 text-sm opacity-80 flex items-start justify-between gap-4">
        <div>
          <div className="font-semibold">θ-space positioning</div>
          <div className="opacity-75">{p.hint}</div>
        </div>

        <a
          className="underline underline-offset-4 text-sm opacity-80 hover:opacity-100"
          href="/learn/cognitive-economy/non-zero-dynamics"
        >
          Learn why →
        </a>
      </div>
    </div>
  );
}

