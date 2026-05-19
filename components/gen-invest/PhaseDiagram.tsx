"use client";

import { useMemo } from "react";
import { useCockpitState } from "@/lib/decision/cockpitBus";

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function pct01(x: number) {
  return `${Math.round(clamp01(x) * 100)}%`;
}

export default function PhaseDiagram() {
  const cockpit = useCockpitState();
  const gi = cockpit?.genInvest;

  const alloc = gi?.alloc;

  // ✅ 安全：永不因 undefined 崩溃
  const world = Number(alloc?.world ?? 0);
  const motion = Number(alloc?.motion ?? 0);
  const kernel = Number(alloc?.kernel ?? 0);

  const muNow = Number(gi?.muNow ?? 0.45);
  const muSustain = Number(gi?.muSustain ?? 0);

  const CP = clamp01((world + motion) / 100); // x axis
  const RB = clamp01(kernel / 100);           // y axis (buffer)

  // decay proxy (same spirit as bus)
  const decay = clamp01(muNow * 0.55 + muSustain * 0.45);

  // Ω proxy (future freedom)
  const omega = clamp01(RB * 0.55 + (1 - decay) * 0.45);

  const zone = useMemo(() => {
    if (CP < 0.45 && RB > 0.55) return "Exploration";
    if (CP < 0.7 && RB > 0.35) return "Stable Growth";
    if (CP >= 0.7 && RB > 0.35) return "Silent Lock-In";
    return "Irreversible";
  }, [CP, RB]);

  // point position in box (0..100)
  const x = CP * 100;
  // invert y for CSS top: RB high means up, so top small
  const y = (1 - RB) * 100;

  // “自由度上升”方向：左上（-CP, +RB）
  // we draw a short arrow from the point
  const arrow = useMemo(() => {
    // normalize-ish length
    const len = 46;
    // direction: left-up
    const dx = -0.75;
    const dy = -0.75;
    // scale by (1 - omega) : omega low => arrow more “urgent”
    const urgency = 0.55 + (1 - omega) * 0.55;
    return { dx: dx * len * urgency, dy: dy * len * urgency };
  }, [omega]);

  // μ 风险圈（越高越大）
  const riskRadius = useMemo(() => {
    const base = 16;
    const swell = 34 * clamp01(muNow) + 18 * clamp01(muSustain);
    return base + swell;
  }, [muNow, muSustain]);

  // micro-adjustment tips（工程化）
  const tips = useMemo(() => {
    const out: string[] = [];
    // 目标：RB↑ CP↓
    if (kernel < 30) out.push("补 Kernel：先恢复/关系/节律，让“可修正缓冲”回到 ≥30。");
    if (world >= 45) out.push("降耦合：减少外部绑定（义务/他人节奏/不可撤回承诺）。");
    if (motion >= 45) out.push("降并行：把推进拆成可回滚里程碑（24–72h 可撤回子步）。");
    if (!out.length) out.push("保持：继续推进，但每步都留“可回头接口”（reversible hook）。");
    return out.slice(0, 3);
  }, [kernel, world, motion]);

  const hasData = !!gi?.alloc;

  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold opacity-90">Phase Diagram · Freedom Gradient</div>
          <div className="mt-2 text-xs opacity-70">
            位置=轨道结构（CP/RB），风险圈=μ（调整阻力），箭头=自由度上升方向（左上）。
          </div>
        </div>

        <div className="text-xs opacity-70">
          Ω <span className="font-semibold opacity-90">{pct01(omega)}</span>
          <span className="mx-2 opacity-40">·</span>
          μ <span className="font-semibold opacity-90">{Math.round(muNow * 100)}</span>
          <span className="mx-2 opacity-40">·</span>
          sustain <span className="font-semibold opacity-90">{Math.round(muSustain * 100)}</span>
        </div>
      </div>

      <div className="mt-4 relative h-[340px] rounded-2xl border border-white/10 bg-black/30 overflow-hidden">
        {/* quadrants labels */}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 text-[11px] opacity-40 pointer-events-none">
          <div className="flex items-start p-3">Exploration</div>
          <div className="flex justify-end p-3">Stable Growth</div>
          <div className="flex items-end p-3">Irreversible</div>
          <div className="flex items-end justify-end p-3">Silent Lock-In</div>
        </div>

        {/* axis hints */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] opacity-40 rotate-[-90deg] pointer-events-none">
          Reversibility Buffer (Kernel ↑)
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] opacity-40 pointer-events-none">
          Commitment Pressure (World+Motion ↑)
        </div>

        {/* center grid lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5" />
        </div>

        {/* point + overlays */}
        {hasData ? (
          <>
            {/* risk ring */}
            <div
              className="absolute rounded-full border border-cyan-400/25 bg-cyan-400/5 pointer-events-none"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: riskRadius * 2,
                height: riskRadius * 2,
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 ${50 + muNow * 60}px rgba(34,211,238,0.18)`,
              }}
            />

            {/* arrow */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="rgba(34,211,238,0.85)" />
                </marker>
              </defs>

              {/* compute pixel coords from percent via viewBox 100x100 */}
              <g>
                <line
                  x1={x}
                  y1={y}
                  x2={x + (arrow.dx / 320) * 100}
                  y2={y + (arrow.dy / 320) * 100}
                  stroke="rgba(34,211,238,0.85)"
                  strokeWidth="1.5"
                  markerEnd="url(#arrowHead)"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </svg>

            {/* point */}
            <div
              className="absolute w-4 h-4 rounded-full bg-cyan-400"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: "translate(-50%, -50%)",
                boxShadow: `0 0 ${18 + omega * 24}px rgba(34,211,238,0.75)`,
              }}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs opacity-60">
            No snapshot yet — open Attention Field / Reset once.
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-[11px] font-semibold opacity-70">Zone</div>
          <div className="mt-2 text-sm font-semibold opacity-90">{zone}</div>
          <div className="mt-2 text-xs opacity-60">
            {zone === "Silent Lock-In"
              ? "外部看似稳定/成功，但自由度在下降。"
              : zone === "Irreversible"
              ? "高耦合+低缓冲：大承诺会变得不可回头。"
              : zone === "Stable Growth"
              ? "最健康区：微调优于跳跃。"
              : "探索区：错误成本低，适合试错与学习。"}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-[11px] font-semibold opacity-70">Axes</div>
          <div className="mt-2 text-xs opacity-70">CP (World+Motion): <span className="font-semibold opacity-90">{pct01(CP)}</span></div>
          <div className="mt-2 text-xs opacity-70">RB (Kernel): <span className="font-semibold opacity-90">{pct01(RB)}</span></div>
          <div className="mt-2 text-xs opacity-70">Ω (Future freedom): <span className="font-semibold opacity-90">{pct01(omega)}</span></div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-[11px] font-semibold opacity-70">Micro-Adjustment</div>
          <ul className="mt-2 space-y-1 text-xs opacity-80 list-disc pl-4">
            {tips.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

