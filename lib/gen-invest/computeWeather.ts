export type TemporalWeatherKind =
  | "clear"
  | "overcast"
  | "storm"
  | "drought"
  | "fog";

export type Allocation = { world: number; motion: number; kernel: number };

export function computeTemporalWeather(a: Allocation): { kind: TemporalWeatherKind } {
  const w = a.world;
  const m = a.motion;
  const k = a.kernel;

  // Kernel 太低 = 风暴（不可逆风险上升）
  if (k <= 22) return { kind: "storm" };

  // World+Motion 太高且 Kernel 偏低 = 干旱（长期恢复不足）
  if (w + m >= 78 && k <= 28) return { kind: "drought" };

  // Motion 很高 = 雾（速度带来视野收窄/结构识别下降）
  if (m >= 60 && k <= 35) return { kind: "fog" };

  // World 很高 = 阴（外部义务压顶）
  if (w >= 55 && k <= 40) return { kind: "overcast" };

  // 否则：相对晴
  return { kind: "clear" };
}

