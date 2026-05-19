// src/components/visuals/StrategicMap.tsx
"use client";

type StrategicPoint = {
  id: string;
  label: string;
  x: number; // 0-10 lock-in
  y: number; // 0-10 freedom
  fragility: number; // 0-10
  highlight?: boolean;
};

type StrategicMapProps = {
  points: StrategicPoint[];
  height?: number;
};

export function StrategicMap({
  points,
  height = 320,
}: StrategicMapProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-5">
      <div className="mb-3 flex items-center justify-between text-xs text-white/60">
        <span>Future Freedom ↑</span>
        <span>Lock-in Risk →</span>
      </div>

      <div
        className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_top,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:20%_20%]"
        style={{ height }}
      >
        <div className="pointer-events-none absolute inset-x-1/2 top-0 bottom-0 border-l border-white/10" />
        <div className="pointer-events-none absolute inset-y-1/2 left-0 right-0 border-t border-white/10" />

        <div className="absolute left-4 top-4 text-xs text-white/40">
          Strategic Freedom
        </div>
        <div className="absolute right-4 bottom-4 text-xs text-white/40">
          Strategic Trap
        </div>

        {points.map((point) => {
          const left = `${point.x * 10}%`;
          const bottom = `${point.y * 10}%`;
          const size = 10 + point.fragility;

          return (
            <div
              key={point.id}
              className="absolute -translate-x-1/2 translate-y-1/2"
              style={{ left, bottom }}
            >
              <div
                className={`rounded-full border ${
                  point.highlight
                    ? "border-cyan-300 bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                    : "border-white/30 bg-white/30"
                }`}
                style={{
                  width: size,
                  height: size,
                }}
              />
              <div className="mt-2 whitespace-nowrap text-xs text-white/80">
                {point.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

