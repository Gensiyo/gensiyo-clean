export type RealitySentenceInput = {
  omegaTrend: "up" | "down" | "flat";
  muTrend: "up" | "down" | "flat";
  stabilityTrend: "up" | "down" | "flat";
  predictionBand?: "open" | "narrow" | "closing";
  repetitions?: number;
};

export type RealitySentence = {
  type:
    | "expansion"
    | "compression"
    | "drift"
    | "critical"
    | "neutral";

  sentence: string;
};

export function generateRealitySentence(
  t: RealitySentenceInput
): RealitySentence {

  // 🌙 Critical window 优先级最高
  if (t.predictionBand === "closing") {
    return {
      type: "critical",
      sentence:
        "现在不是寻找答案的阶段，而是避免不可逆锁定的阶段。",
    };
  }

  // 🌱 Expansion
  if (t.omegaTrend === "up" && t.muTrend === "down") {
    return {
      type: "expansion",
      sentence:
        "你的选择空间正在扩大，这通常来自稳定，而不是更快的行动。",
    };
  }

  // ⚠️ Compression
  if (t.omegaTrend === "down" && t.muTrend === "up") {
    return {
      type: "compression",
      sentence:
        "你正在用压力替代选择，这往往会提前关闭未来路径。",
    };
  }

  // 🌀 Drift
  if (t.repetitions && t.repetitions >= 3) {
    return {
      type: "drift",
      sentence:
        "没有明显错误，但方向正在被惯性慢慢决定。",
    };
  }

  // default
  return {
    type: "neutral",
    sentence:
      "现实仍在变化，暂时不需要强行解释趋势。",
  };
}

