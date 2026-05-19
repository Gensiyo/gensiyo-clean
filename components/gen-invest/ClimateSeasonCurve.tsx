// src/components/gen-invest/ClimateSeasonCurve.tsx
"use client";

import { useMemo } from "react";
import type { Lang } from "@/lib/lang";
import type { ClimateSnapshot } from "@/lib/gen-invest/climateStorage";
import { muFromSnapshot, normalize01, takeLast, seasonFromWeather, seasonLabel, weatherLabel } from "@/lib/gen-invest/season";

export default function ClimateSeasonCurve({
  lang,
  snapshots,
  maxPoints = 24,
}: {
  lang: Lang;
  snapshots: ClimateSnapshot[];
  maxPoints?: number;
}) {
  const data = useMemo(() => {
    const tail = takeLast(snapshots ?? [], maxPoints);
    const mus = tail.map(muFromSnapshot);
    const lo = Math.min(...mus, 0);
    const hi = Math.max(...mus, 1);

    const points = tail.map((s, i) => {
      const mu = muFromSnapshot(s);
      return {
        i,
        ts: s.ts,
        mu,
        n: normalize01(mu, lo, hi),
        weather: s.weather,
        season: seasonFromWeather(s.weather),
      };
    });

    return { points, lo, hi };
  }, [snapshots, maxPoints]);

  if (!data.points.length) return null;

  const W = 760;
  const H = 120;
  const padX = 10;
  const padY = 12;

  const toX = (i: number) => {
    const n = Math.max(1, data.points.length - 1);
    return padX + (i / n) * (W - padX * 2);
  };
  const toY = (n01: number) => padY + (1 - n01) * (H - padY * 2);

  const d = data.points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${toX(idx).toFixed(1)} ${toY(p.n).toFixed(1)}`)
    .join(" ");

  const title =
    lang === "zh" ? "Climate Memory · Season Curve（μ(t)）" :
    lang === "de" ? "Climate Memory · Season Curve (μ(t))" :
    "Climate Memory · Season Curve (μ(t))";

  const hint =
    lang === "zh"
      ? "不是评分：μ 越高，纠错阻力越大 → 更需要 Pause 与可逆子步。"
      : lang === "de"
      ? "Kein Score: Je höher μ, desto größer die Korrektur-Reibung → mehr Pause & reversible Teil-Schritte."
      : "Not a score: higher μ means higher correction friction → more pause & reversible sub-steps.";

  const last = data.points[data.points.length - 1];

  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="text-sm font-semibold opacity-90">{title}</div>
          <div className="mt-2 text-xs opacity-70">{hint}</div>
        </div>

        <div className="text-right text-xs opacity-70">
          <div>
            μ = <span className="font-semibold opacity-90">{Math.round(last.mu * 100)}</span>
          </div>
          <div className="mt-1">
            {seasonLabel(lang, last.season)} · {weatherLabel(lang, last.weather)}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3 overflow-x-auto">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* baseline */}
          <path d={`M ${padX} ${H - padY} L ${W - padX} ${H - padY}`} stroke="rgba(255,255,255,0.12)" />
          <path d={`M ${padX} ${padY} L ${W - padX} ${padY}`} stroke="rgba(255,255,255,0.06)" />

          {/* curve */}
          <path d={d} fill="none" stroke="rgba(34,211,238,0.9)" strokeWidth={2.2} />

          {/* points */}
          {data.points.map((p, idx) => (
            <circle
              key={p.ts}
              cx={toX(idx)}
              cy={toY(p.n)}
              r={3.2}
              fill="rgba(255,255,255,0.75)"
              opacity={idx === data.points.length - 1 ? 1 : 0.55}
            />
          ))}
        </svg>
      </div>

      <div className="mt-3 text-[11px] opacity-60">
        {lang === "zh"
          ? "建议：连续多个点 μ 走高 → 进入 Presence；连续走低且 Kernel 回升 → 可退出 Presence。"
          : lang === "de"
          ? "Hinweis: Wenn μ mehrere Punkte steigt → Presence. Wenn μ fällt & Kernel steigt → Presence beenden."
          : "Hint: sustained rising μ → enter Presence; sustained falling μ + rising Kernel → exit Presence."}
      </div>
    </div>
  );
}

