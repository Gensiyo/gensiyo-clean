// src/components/gen-invest/PresenceSuggestionCard.tsx
"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import { readCockpit, isPresenceActive, enterPresence, exitPresence } from "@/lib/decision/cockpitBus";
import type { ClimateSnapshot } from "@/lib/gen-invest/climateStorage";
import { muFromSnapshot, takeLast } from "@/lib/gen-invest/season";

function copy(lang: Lang) {
  if (lang === "zh")
    return {
      title: "Presence Mode 建议（自动）",
      enter: "进入 Presence Mode",
      exit: "退出 Presence Mode",
      on: "当前处于 Presence Mode",
      off: "当前不处于 Presence Mode",
      whyEnter: "理由：μ(t) 走高 或 IRM-04 引力/不可逆风险提高 → 需要“可修正窗口”。",
      whyExit: "理由：μ(t) 回落且 Kernel 回升 → 可以退出并恢复推进。",
      note: "不是命令。只是把“暂停窗口”显式化。",
    };
  if (lang === "de")
    return {
      title: "Presence Mode Empfehlung (auto)",
      enter: "Presence Mode starten",
      exit: "Presence Mode beenden",
      on: "Presence Mode ist aktiv",
      off: "Presence Mode ist nicht aktiv",
      whyEnter: "Grund: μ(t) steigt oder IRM-04 Gravity/Irreversibilität hoch → Korrekturfenster sichern.",
      whyExit: "Grund: μ(t) fällt und Kernel steigt → wieder vorwärts möglich.",
      note: "Kein Befehl – nur ein sichtbares Pause-Fenster.",
    };
  return {
    title: "Presence Mode suggestion (auto)",
    enter: "Enter Presence Mode",
    exit: "Exit Presence Mode",
    on: "Presence Mode is active",
    off: "Presence Mode is not active",
    whyEnter: "Reason: rising μ(t) or higher IRM-04 gravity/irreversibility → keep a corrigibility window.",
    whyExit: "Reason: μ(t) falls and Kernel recovers → safe to resume momentum.",
    note: "Not a command—just making the pause window visible.",
  };
}

function avg(xs: number[]) {
  if (!xs.length) return 0;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export default function PresenceSuggestionCard({
  lang,
  snapshots,
}: {
  lang: Lang;
  snapshots: ClimateSnapshot[];
}) {
  const T = copy(lang);

  const analysis = useMemo(() => {
    const tail = takeLast(snapshots ?? [], 8);
    const mus = tail.map(muFromSnapshot);
    const muNow = mus[mus.length - 1] ?? 0;
    const muAvg = avg(mus);
    const muPrevAvg = avg(mus.slice(0, Math.max(0, mus.length - 1)));

    const cockpit = readCockpit();
    const irm04 = cockpit.modules?.irm04?.payload as any | undefined;
    const CG = typeof irm04?.CG === "number" ? irm04.CG : 0;
    const I = typeof irm04?.I === "number" ? irm04.I : 0;
    const B = typeof irm04?.B === "number" ? irm04.B : 1;

    // enter conditions (gentle, stable)
    const enterByMu = muNow >= 0.62 || (muAvg >= 0.55 && muAvg > muPrevAvg + 0.06);
    const enterByIRM04 = CG >= 0.6 || (I >= 0.6 && B <= 0.4);

    // exit conditions
    const exitByMu = muNow <= 0.42 && muAvg <= 0.48;
    const presence = isPresenceActive(cockpit);

    const suggestEnter = !presence && (enterByMu || enterByIRM04);
    const suggestExit = presence && exitByMu && !enterByIRM04;

    return {
      presence,
      muNow,
      muAvg,
      enterByMu,
      enterByIRM04,
      suggestEnter,
      suggestExit,
    };
  }, [snapshots]);

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="text-sm font-semibold opacity-90">{T.title}</div>
          <div className="mt-2 text-xs opacity-70">{analysis.presence ? T.on : T.off}</div>
        </div>

        <div className="text-right text-xs opacity-70">
          <div>
            μ = <span className="font-semibold opacity-90">{Math.round(analysis.muNow * 100)}</span>
            <span className="opacity-60"> · avg {Math.round(analysis.muAvg * 100)}</span>
          </div>
          <div className="mt-1 opacity-60">IRM-04: CG/I/B influences suggestion</div>
        </div>
      </div>

      <div className="mt-4 text-xs opacity-70">
        {analysis.suggestEnter ? T.whyEnter : analysis.suggestExit ? T.whyExit : T.note}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {!analysis.presence ? (
          <button
            type="button"
            onClick={() => enterPresence("gen-invest-auto", 12 * 60 * 1000)}
            className="rounded-2xl bg-cyan-500/90 px-4 py-2 text-xs font-semibold text-black hover:bg-cyan-400 transition"
          >
            {T.enter}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => exitPresence()}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold hover:bg-white/10 transition"
          >
            {T.exit}
          </button>
        )}
      </div>
    </div>
  );
}

