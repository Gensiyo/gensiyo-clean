export type WeatherSample = {
  ts: number;
  coherence: number; // 0..1
};

export type RealityClimate =
  | "stable"
  | "transitional"
  | "turbulent"
  | "exhausted";

export function computeRealityClimate(
  history: WeatherSample[]
): RealityClimate {

  if (!history.length) return "transitional";

  // 最近5次样本
  const recent = history.slice(-5);

  const avg =
    recent.reduce((s, x) => s + x.coherence, 0) /
    recent.length;

  // 趋势（简单斜率）
  const trend =
    recent.length >= 2
      ? recent[recent.length - 1].coherence -
        recent[0].coherence
      : 0;

  // -------------------
  // 分类逻辑
  // -------------------

  if (avg > 0.65 && trend >= 0) {
    return "stable";
  }

  if (avg > 0.45) {
    return "transitional";
  }

  if (trend < -0.15) {
    return "turbulent";
  }

  return "exhausted";
}

