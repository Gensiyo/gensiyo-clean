// src/lib/types.ts
export type Dimensions = {
  strategy: number;
  system: number;
  collaboration: number;
  adaptability?: number;
};

export type MirrorResult = {
  score: number;
  total: number;
  dimensions: Dimensions;
  version: "alpha" | "beta" | "pro" | "enterprise" | "learn";
};

// 中文展示映射
export const LABELS_ZH: Record<string, string> = {
  strategy: "战略",
  system: "系统",
  collaboration: "协作",
  adaptability: "适应",
};

// 英文维度对象 -> 中文维度对象（用于 RadarChart）
export function toLabeledDims(d: Dimensions): Record<string, number> {
  return Object.fromEntries(
    Object.entries(d).map(([k, v]) => [LABELS_ZH[k] ?? k, v])
  );
}
