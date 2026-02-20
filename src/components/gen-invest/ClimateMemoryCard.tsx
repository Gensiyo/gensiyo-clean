"use client";

import type { Lang } from "@/lib/lang";
import { useClimate } from "@/components/gen-invest/useClimate";
import { TEMPORAL_WEATHER_DICT } from "@/lib/gen-invest/temporalWeatherDict";

function fmtDay(ts: number, lang: Lang) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  if (lang === "zh") return `${y}-${m}-${dd}`;
  return `${y}-${m}-${dd}`;
}

export default function ClimateMemoryCard({ lang }: { lang: Lang }) {
  const { memory, hydrated } = useClimate();

  const t =
    lang === "zh"
      ? {
          title: "Civilizational Climate Memory",
          sub: "你不是在做题；你在记录自己的时间气候。",
          empty: "还没有记录。完成一次分配后，这里会出现“气候轨迹”。",
        }
      : lang === "de"
      ? {
          title: "Zivilisatorisches Klima-Gedächtnis",
          sub: "Kein Quiz. Du zeichnest dein Zeit-Klima auf.",
          empty: "Noch keine Einträge. Nach einer Verteilung erscheint hier die Klima-Spur.",
        }
      : {
          title: "Civilizational Climate Memory",
          sub: "Not a quiz. You’re logging your temporal climate.",
          empty: "No entries yet. After one allocation, your climate trace appears here.",
        };

  const items = memory.history.slice(-7).reverse(); // 最近 7 条

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-black/30 p-6">
      <div className="text-sm font-semibold">{t.title}</div>
      <div className="mt-2 text-xs opacity-70">{t.sub}</div>

      {!hydrated ? (
        <div className="mt-4 text-xs opacity-60">…</div>
      ) : items.length === 0 ? (
        <div className="mt-4 text-xs opacity-60">{t.empty}</div>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((x) => {
            const d = TEMPORAL_WEATHER_DICT[lang][x.weather];
            return (
              <div
                key={x.ts}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold opacity-85">
                    {fmtDay(x.ts, lang)} · {d.label}
                  </div>
                  <div className="text-[11px] opacity-60">
                    ○ {x.allocation.world} · ⟳ {x.allocation.motion} · ● {x.allocation.kernel}
                  </div>
                </div>

                <div className="mt-2 text-xs opacity-75">{d.personal}</div>
                <div className="mt-2 text-[11px] opacity-60">{d.civilizational}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

