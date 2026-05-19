// src/lib/gen-invest/scaleThresholds.ts
export type Scale = "micro" | "meso" | "macro";

export type ScaleThresholds = {
  // Kernel 的“可修正窗口”阈值（越大越保守）
  kernelSoft: number; // 进入预警区
  kernelHard: number; // 强预警（更倾向暂停/减步）

  // μ 的“未来自由度衰减率/不可逆性生成速度”阈值（越小越保守）
  muEnter: number; // 进入粘滞区
  muHard: number; // 强粘滞（更倾向暂停/减步）

  // 你后续 IRM-06/预测窗口要用的“代价权重”（先放这里）
  costWeight: { inertia: number; coordination: number; irreversibility: number };
};

export function scaleThresholds(scale: Scale): ScaleThresholds {
  // 解释：尺度越大，corrigibility 越低 -> 阈值越保守
  // micro：个人可反复试错
  // meso：组织试错一次可能很贵
  // macro：文明试错一次可能不可逆外溢
  if (scale === "macro") {
    return {
      kernelSoft: 40,
      kernelHard: 30,
      muEnter: 0.55,
      muHard: 0.66,
      costWeight: { inertia: 0.40, coordination: 0.30, irreversibility: 0.30 },
    };
  }
  if (scale === "meso") {
    return {
      kernelSoft: 34,
      kernelHard: 26,
      muEnter: 0.60,
      muHard: 0.70,
      costWeight: { inertia: 0.35, coordination: 0.40, irreversibility: 0.25 },
    };
  }
  return {
    kernelSoft: 28,
    kernelHard: 22,
    muEnter: 0.64,
    muHard: 0.74,
    costWeight: { inertia: 0.30, coordination: 0.20, irreversibility: 0.50 },
  };
}

