"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/lang";
import { computeTemporalWeather, type Allocation } from "@/lib/gen-invest/computeWeather";
import { TEMPORAL_WEATHER_DICT } from "@/lib/gen-invest/temporalWeatherDict";
import { pushClimateSnapshot } from "@/lib/gen-invest/climateStorage";

/**
 * Attention Field (drag allocation)
 * - 3 anchors: World / Motion / Kernel
 * - puck = your attention mass (drag)
 * - allocation = inverse-distance weights (normalized to 100)
 * - Equipotential visuals: soft contour rings around anchors + field lines
 * - Pause ring: appears during drag when Kernel too low OR weather suggests storm/drought/fog
 */

const KEY = "gensiyo_time_alloc_v1";

type Point = { x: number; y: number };

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function dist(a: Point, b: Point) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}
function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function t(lang: Lang) {
  if (lang === "zh") {
    return {
      title: "○⟳●  Attention Field",
      subtitle: "拖拽圆点移动你的注意力质量（不是按钮，不是 slider）。",
      world: "○ World（外部义务 / 系统性）",
      motion: "⟳ Motion（推进 / 建设 / 学习）",
      kernel: "● Kernel（恢复 / 自稳 / 关系）",
      sum: "Sum",
      reset: "重置",
      pause: "Pause（暂停）",
      pauseHint: "Kernel 偏低或动量过强：先停一停，再继续。",
      tip: "提示：拖动时你会看到“等势线”和“警戒圈”。它们不是评分，只是提醒“可修正窗口”。",
    };
  }
  if (lang === "de") {
    return {
      title: "○⟳●  Attention Field",
      subtitle: "Ziehe den Punkt: Aufmerksamkeit als Masse (kein Slider).",
      world: "○ World (Pflichten / Systemisch)",
      motion: "⟳ Motion (Aufbau / Lernen / Vortrieb)",
      kernel: "● Kernel (Erholung / Selbststabilität / Beziehungen)",
      sum: "Sum",
      reset: "Reset",
      pause: "Pause",
      pauseHint: "Kernel zu niedrig oder zu viel Tempo: kurz stoppen, dann weiter.",
      tip: "Tipp: Beim Ziehen siehst du Konturen + Warnring. Kein Scoring – nur ein Korrekturfenster.",
    };
  }
  return {
    title: "○⟳●  Attention Field",
    subtitle: "Drag the puck: attention as a mass (not a slider).",
    world: "○ World (obligations / systemic)",
    motion: "⟳ Motion (building / learning / momentum)",
    kernel: "● Kernel (recovery / self-stability / relationships)",
    sum: "Sum",
    reset: "Reset",
    pause: "Pause",
    pauseHint: "Low kernel or high tempo: stop for a moment, then continue.",
    tip: "Tip: while dragging you’ll see contours + a warning ring. No scoring—just a corrigibility window.",
  };
}

function allocationFromPuck(p: Point, A: { world: Point; motion: Point; kernel: Point }): Allocation {
  // inverse-distance weighting
  const eps = 12; // avoid singularity
  const wW = 1 / Math.max(eps, dist(p, A.world));
  const wM = 1 / Math.max(eps, dist(p, A.motion));
  const wK = 1 / Math.max(eps, dist(p, A.kernel));
  const sum = wW + wM + wK;

  const world = Math.round((wW / sum) * 100);
  const motion = Math.round((wM / sum) * 100);
  let kernel = 100 - world - motion;

  // fix rounding edge
  if (kernel < 0) kernel = 0;
  return { world, motion, kernel };
}

function suggestedPause(kind: ReturnType<typeof computeTemporalWeather>["kind"], a: Allocation) {
  // strong: storm/drought
  if (kind === "storm" || kind === "drought") return true;
  // medium: fog with low kernel
  if (kind === "fog" && a.kernel <= 35) return true;
  // low kernel always triggers a gentle pause
  if (a.kernel <= 26) return true;
  return false;
}

export default function AttentionField({ lang }: { lang: Lang }) {
  const L = t(lang);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  // hydrated state (avoid SSR mismatch)
  const [hydrated, setHydrated] = useState(false);

  // geometry (computed after mount)
  const [size, setSize] = useState({ w: 0, h: 0 });

  // puck physics: current position + target position
  const [puck, setPuck] = useState<Point>({ x: 0, y: 0 });
  const targetRef = useRef<Point>({ x: 0, y: 0 });

  // dragging
  const [dragging, setDragging] = useState(false);
  const pointerIdRef = useRef<number | null>(null);

  // allocation
  const [alloc, setAlloc] = useState<Allocation>({ world: 34, motion: 33, kernel: 33 });

  // anchors (triangle)
  const anchors = useMemo(() => {
    const pad = 36;
    const w = size.w || 640;
    const h = size.h || 420;

    const world: Point = { x: pad, y: h - pad };
    const motion: Point = { x: w - pad, y: h - pad };
    const kernel: Point = { x: w / 2, y: pad };

    return { world, motion, kernel };
  }, [size]);

  // weather + copy
  const weather = useMemo(() => computeTemporalWeather(alloc), [alloc]);
  const weatherCopy = TEMPORAL_WEATHER_DICT[lang]?.[weather.kind] ?? TEMPORAL_WEATHER_DICT.en[weather.kind];
  const pauseOn = useMemo(() => suggestedPause(weather.kind, alloc), [weather.kind, alloc]);

  // init from localStorage after mount
  useEffect(() => {
    setHydrated(true);

    const el = wrapRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    });
    ro.observe(el);

    const saved = safeParse<{ alloc: Allocation; puck?: Point }>(
      typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null
    );

    // set initial puck to center-ish if no saved
    const initialPuck: Point = saved?.puck
      ? saved.puck
      : { x: (el.getBoundingClientRect().width || 640) / 2, y: (el.getBoundingClientRect().height || 420) * 0.62 };

    setPuck(initialPuck);
    targetRef.current = initialPuck;

    if (saved?.alloc) setAlloc(saved.alloc);

    return () => ro.disconnect();
  }, []);

  // spring animation loop (damping + rebound)
  useEffect(() => {
    if (!hydrated) return;

    const tick = () => {
      setPuck((cur) => {
        const tgt = targetRef.current;

        // spring parameters
        const k = dragging ? 0.45 : 0.18; // stiffness
        const d = dragging ? 0.78 : 0.86; // damping

        const nx = lerp(cur.x, tgt.x, k);
        const ny = lerp(cur.y, tgt.y, k);

        // slight over-damped smoothing
        const sx = lerp(cur.x, nx, d);
        const sy = lerp(cur.y, ny, d);

        // clamp to bounds
        const w = size.w || 640;
        const h = size.h || 420;
        const pad = 18;

        return {
          x: clamp(sx, pad, w - pad),
          y: clamp(sy, pad, h - pad),
        };
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hydrated, dragging, size]);

  // recompute allocation whenever puck moves (but only after hydration)
  useEffect(() => {
    if (!hydrated) return;

    const next = allocationFromPuck(puck, anchors);
    setAlloc(next);

    // persist
    if (typeof window !== "undefined") {
      window.localStorage.setItem(KEY, JSON.stringify({ alloc: next, puck }));
    }
  }, [puck, hydrated, anchors]);

  // snapshot on drag end (Entrance联动的“气候记忆”)
  function commitSnapshot() {
    pushClimateSnapshot({
      ts: Date.now(),
      allocation: alloc,
      weather: weather.kind,
    });
  }

  function toLocalPoint(e: PointerEvent | React.PointerEvent) {
    const el = wrapRef.current;
    if (!el) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    return { x: (e as any).clientX - r.left, y: (e as any).clientY - r.top };
  }

  function onPointerDown(e: React.PointerEvent) {
    const el = wrapRef.current;
    if (!el) return;

    // only start drag if near puck
    const p = toLocalPoint(e);
    const near = dist(p, puck) <= 28;
    if (!near) return;

    pointerIdRef.current = e.pointerId;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    setDragging(true);
    targetRef.current = p;
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    if (pointerIdRef.current !== e.pointerId) return;
    targetRef.current = toLocalPoint(e);
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!dragging) return;
    if (pointerIdRef.current !== e.pointerId) return;

    setDragging(false);
    pointerIdRef.current = null;
    commitSnapshot();
  }

  function reset() {
    const el = wrapRef.current;
    const w = el?.getBoundingClientRect().width || 640;
    const h = el?.getBoundingClientRect().height || 420;
    const p: Point = { x: w / 2, y: h * 0.62 };

    targetRef.current = p;
    setPuck(p);
    setAlloc({ world: 34, motion: 33, kernel: 33 });

    if (typeof window !== "undefined") {
      window.localStorage.setItem(KEY, JSON.stringify({ alloc: { world: 34, motion: 33, kernel: 33 }, puck: p }));
    }
  }

  // Visual helpers
  const w = size.w || 640;
  const h = size.h || 420;

  // Equipotential rings: show more rings around the anchor that currently dominates
  const dom = useMemo(() => {
    if (alloc.kernel >= alloc.world && alloc.kernel >= alloc.motion) return "kernel";
    if (alloc.motion >= alloc.world) return "motion";
    return "world";
  }, [alloc]);

  const pauseRing =
    dragging && pauseOn ? (
      <div className="pointer-events-none absolute inset-0">
        {/* warning ring centered at puck */}
        <div
          className="absolute rounded-full border border-cyan-400/60 bg-cyan-400/5"
          style={{
            left: puck.x - 64,
            top: puck.y - 64,
            width: 128,
            height: 128,
            boxShadow: "0 0 60px rgba(34,211,238,0.25)",
          }}
        />
        {/* label */}
        <div
          className="absolute -translate-x-1/2 rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs font-semibold"
          style={{ left: puck.x, top: puck.y - 86 }}
        >
          {L.pause} · {L.pauseHint}
        </div>
      </div>
    ) : null;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="rounded-3xl border border-white/10 bg-black/40 p-8">
        <div className="text-sm font-semibold opacity-90">{L.title}</div>
        <div className="mt-2 text-xs opacity-70">{L.subtitle}</div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs font-semibold opacity-80">Temporal Weather</div>
          <div className="mt-2 text-sm">{weatherCopy.label}</div>
          <div className="mt-2 text-xs opacity-70">{weatherCopy.personal}</div>
          <div className="mt-2 text-xs opacity-60">{weatherCopy.civilizational}</div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 text-sm">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="opacity-80">{L.world}</span>
            <span className="font-semibold">{hydrated ? alloc.world : 34}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="opacity-80">{L.motion}</span>
            <span className="font-semibold">{hydrated ? alloc.motion : 33}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="opacity-80">{L.kernel}</span>
            <span className="font-semibold">{hydrated ? alloc.kernel : 33}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs opacity-70">
          <div suppressHydrationWarning>
            {L.sum}: {hydrated ? alloc.world + alloc.motion + alloc.kernel : 100}/100
          </div>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-semibold hover:bg-white/10 transition"
          >
            {L.reset}
          </button>
        </div>

        <div className="mt-4 text-xs opacity-60">{L.tip}</div>
      </div>

      {/* Field */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-4">
        <div
          ref={wrapRef}
          className="relative h-[420px] w-full select-none rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-black/20 overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* Background equipotential-ish contours (SVG overlay) */}
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {/* faint grid */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="0" y="0" width={w} height={h} fill="url(#grid)" />

            {/* field lines (triangle) */}
            <path
              d={`M ${anchors.world.x} ${anchors.world.y} L ${anchors.kernel.x} ${anchors.kernel.y} L ${anchors.motion.x} ${anchors.motion.y} Z`}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />

            {/* Equipotential rings: concentric around each anchor (dominant gets stronger) */}
            {(["world", "motion", "kernel"] as const).map((k) => {
              const c = anchors[k];
              const boost = dom === k ? 1 : 0.45;
              const rings = [70, 110, 150, 190].map((r, i) => (
                <circle
                  key={`${k}-${r}`}
                  cx={c.x}
                  cy={c.y}
                  r={r}
                  fill="none"
                  stroke={`rgba(255,255,255,${(0.10 - i * 0.015) * boost})`}
                  strokeWidth={1.25}
                />
              ));
              return <g key={k}>{rings}</g>;
            })}

            {/* “Potential well” glow near kernel when risky */}
            {pauseOn ? (
              <circle
                cx={anchors.kernel.x}
                cy={anchors.kernel.y}
                r={90}
                fill="rgba(34,211,238,0.06)"
              />
            ) : null}

            {/* Anchor points */}
            <circle cx={anchors.world.x} cy={anchors.world.y} r={6} fill="rgba(255,255,255,0.6)" />
            <circle cx={anchors.motion.x} cy={anchors.motion.y} r={6} fill="rgba(255,255,255,0.6)" />
            <circle cx={anchors.kernel.x} cy={anchors.kernel.y} r={6} fill="rgba(255,255,255,0.6)" />

            {/* Labels near anchors */}
            <text x={anchors.world.x + 10} y={anchors.world.y - 10} fontSize="12" fill="rgba(255,255,255,0.65)">
              ○ World
            </text>
            <text x={anchors.motion.x - 68} y={anchors.motion.y - 10} fontSize="12" fill="rgba(255,255,255,0.65)">
              ⟳ Motion
            </text>
            <text x={anchors.kernel.x - 32} y={anchors.kernel.y + 26} fontSize="12" fill="rgba(255,255,255,0.65)">
              ● Kernel
            </text>
          </svg>

          {/* Pause ring during drag (warning window) */}
          {pauseRing}

          {/* Puck */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/10"
            style={{
              left: puck.x,
              top: puck.y,
              width: 22,
              height: 22,
              boxShadow: dragging
                ? "0 0 0 10px rgba(255,255,255,0.06), 0 0 50px rgba(255,255,255,0.10)"
                : "0 0 0 8px rgba(255,255,255,0.04)",
              cursor: "grab",
            }}
          />

          {/* Drag hint */}
          {!dragging ? (
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-xs opacity-70">
              Drag the puck · 看“等势线”与“警戒圈”
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

