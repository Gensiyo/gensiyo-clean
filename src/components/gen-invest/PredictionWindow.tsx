"use client";

import { useMemo } from "react";
import type { Allocation, Scale } from "@/components/gen-invest/PhaseDiagram";
import { computePhasePoint } from "@/components/gen-invest/PhaseDiagram";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/**
 * IRM-06 v1 — Prediction Window
 * 直觉：
 * - C(可修正性) 越高 → 未来窗口越大
 * - C 接近 0 → 靠近边界
 * - C 为负 → 进入锁定风险
 *
 * 这里把 C 映射为 0..1 的 PW：
 *   PW = sigmoid-like map (piecewise linear)
 *   C≈0.12 -> PW≈1
 *   C≈0    -> PW≈0.5
 *   C≈-0.12-> PW≈0
 */
function corrigibilityToPW(C: number) {
  // 线性且可解释（避免“魔法”）
  // [-0.12, +0.12] 映射到 [0,1]
  const pw = (C + 0.12) / 0.24;
  return clamp01(pw);
}

function labelFromPW(pw: number) {
  if (pw >= 0.75) return { tag: "Wide", hint: "You can still adjust trajectory with small reversible steps." };
  if (pw >= 0.45) return { tag: "Narrow", hint: "Close to boundary: shrink step size and keep rollback." };
  return { tag: "Critical", hint: "High lock-in risk: reduce coupling or raise repair bandwidth first." };
}

export default function PredictionWindow(props: {
  scale: Scale;
  alloc: Allocation;
  muNow: number;
  muSustain: number;
  title?: string;
}) {
  const { scale, alloc, muNow, muSustain, title = "Prediction Window" } = props;

  const p = useMemo(() => computePhasePoint({ scale, alloc, muNow, muSustain }), [scale, alloc, muNow, muSustain]);
  const pw = useMemo(() => corrigibilityToPW(p.corrigibility), [p.corrigibility]);
  const meta = useMemo(() => labelFromPW(pw), [pw]);

  const pct = Math.round(pw * 100);

  // 给用户“误差来源”提示：用可解释字段，不引入新复杂变量
  const errorSources = useMemo(() => {
    const items: string[] = [];
    if (p.x >= 0.72) items.push("High coupling pressure (CP): coordination and exit costs amplify errors.");
    if (p.y >= 0.66) items.push("High μ_eff: correction is slow; feedback arrives late.");
    if (p.rb <= 0.28) items.push("Low repair bandwidth (RB): recovery buffer is thin.");
    if (!items.length) items.push("No dominant error amplifier detected; keep steps reversible.");
    return items;
  }, [p.x, p.y, p.rb]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold opacity-80">{title}</div>
          <div className="mt-1 text-[11px] opacity-60">Measures whether “future options still exist”, not the future itself.</div>
        </div>

        <div className="text-xs opacity-80">
          <span className="opacity-70">Status:</span>{" "}
          <span className="font-semibold opacity-95">{meta.tag}</span>
        </div>
      </div>

      {/* Gauge */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold opacity-70">PW (0–100)</div>
            <div className="mt-1 text-2xl font-semibold opacity-95">{pct}</div>
          </div>

          <div className="text-[11px] opacity-70 text-right">
            C={p.corrigibility.toFixed(3)} · CP={Math.round(p.x * 100)} · μ_eff={Math.round(p.y * 100)} · RB={Math.round(p.rb * 100)}
          </div>
        </div>

        <div className="mt-3 h-3 w-full rounded-full border border-white/10 bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-white/20"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-3 text-xs opacity-80">{meta.hint}</div>
        <div className="mt-2 text-[11px] opacity-60">
          PW is derived from Corrigibility C: higher C ⇒ wider window; lower C ⇒ boundary/lock-in risk.
        </div>
      </div>

      {/* Error sources */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="text-[11px] font-semibold opacity-70">Prediction Error Sources</div>
        <ul className="mt-2 space-y-1 text-xs opacity-80 list-disc pl-4">
          {errorSources.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>

      {/* Next step suggestions (very small, maintainable) */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="text-[11px] font-semibold opacity-70">What to do next (minimal)</div>
        <ul className="mt-2 space-y-1 text-xs opacity-80 list-disc pl-4">
          {pw >= 0.75 ? (
            <>
              <li>Keep steps reversible (24–72h rollback).</li>
              <li>Do one commitment at a time; re-measure after feedback.</li>
            </>
          ) : pw >= 0.45 ? (
            <>
              <li>Shrink step size; reduce parallelism.</li>
              <li>Raise RB first: sleep/relationships/buffer time, then push.</li>
            </>
          ) : (
            <>
              <li>Do not increase coupling (new obligations, binding contracts, public promises).</li>
              <li>Reduce CP or raise RB before any “big move”.</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}

