export type TimeAlloc = { world: number; motion: number; kernel: number };

export type TemporalWeather =
  | "clear"
  | "storm"
  | "drought"
  | "freeze";

export type WeatherMeta = {
  kind: TemporalWeather;
  label: string;
  note: string;
  intensity: number; // 0..1
};

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

export function computeTemporalWeather(
  a: TimeAlloc,
  lang: "en" | "de" | "zh" = "en"
): WeatherMeta {
  // normalize just in case
  const sum = a.world + a.motion + a.kernel || 1;
  const w = (a.world / sum) * 100;
  const m = (a.motion / sum) * 100;
  const k = (a.kernel / sum) * 100;

  // heuristic signals
  const lowK = clamp01((34 - k) / 34); // kernel below ~34
  const highW = clamp01((w - 38) / 25);
  const highM = clamp01((m - 42) / 25);
  const veryHighK = clamp01((k - 45) / 25);
  const lowM = clamp01((25 - m) / 25);

  // scores
  const storm = clamp01(highW * 0.6 + lowK * 0.5);
  const drought = clamp01(highM * 0.6 + lowK * 0.6);
  const freeze = clamp01(veryHighK * 0.6 + lowM * 0.6);

  let kind: TemporalWeather = "clear";
  let intensity = 0;

  const max = Math.max(storm, drought, freeze);
  if (max >= 0.45) {
    if (max === storm) kind = "storm";
    else if (max === drought) kind = "drought";
    else kind = "freeze";
    intensity = max;
  }

  const dict =
    lang === "zh"
      ? {
          clear: ["晴朗", "可修正空间充足。保持 Kernel，让推进更稳。"],
          storm: ["风暴", "外部义务压迫。先保护 Kernel，再谈推进。"],
          drought: ["干旱", "推进消耗过大。补水：恢复、睡眠、关系。"],
          freeze: ["冻结", "恢复足够但动量不足。用小步试验解冻。"],
        }
      : lang === "de"
      ? {
          clear: ["Klar", "Genug Korrigierbarkeit. Kernel halten, dann stabil voran."],
          storm: ["Sturm", "Externe Last drückt. Kernel schützen, dann erst voran."],
          drought: ["Dürre", "Zu viel Verbrauch. Erst Erholung/Beziehung, dann Tempo."],
          freeze: ["Frost", "Viel Kernel, wenig Bewegung. Kleine Experimente zum Auftauen."],
        }
      : {
          clear: ["Clear", "Correctable space is intact. Keep Kernel, then move steadily."],
          storm: ["Storm", "External obligations dominate. Protect Kernel first."],
          drought: ["Drought", "Motion is draining you. Refill Kernel before speed."],
          freeze: ["Freeze", "Kernel is high but motion is low. Use small experiments."],
        };

  const [label, note] = dict[kind];

  return { kind, label, note, intensity };
}

