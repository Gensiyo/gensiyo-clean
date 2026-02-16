// src/lib/cognitive/map.ts
import type { MapNodeId } from "@/components/learn/CognitiveMap";

export type FocusResult = {
  ids: MapNodeId[];          // 点亮节点
  recommendedHref: string;   // 推荐第一步
  message: string;           // Hero 下的静默定位句
};

function clamp0to10(x: number) {
  if (Number.isNaN(x)) return 0;
  return Math.max(0, Math.min(10, x));
}

export function deriveMapFocus(input: {
  csi: number | null;
  ii: number | null;
  dfl: number | null;
}): FocusResult {
  const csi = input.csi == null ? null : clamp0to10(input.csi);
  const ii = input.ii == null ? null : clamp0to10(input.ii);
  const dfl = input.dfl == null ? null : clamp0to10(input.dfl);

  // 无参数：默认给“地图入口态”
  if (csi == null && ii == null && dfl == null) {
    return {
      ids: [],
      recommendedHref: "/learn/cognitive-economy#map",
      message: "Start from the dimension closest to your current challenge: stability, insight, or freedom.",
    };
  }

  // 规则：优先修复最短板（最小值）
  const triplet = [
    { k: "csi" as const, v: csi ?? 0 },
    { k: "ii" as const, v: ii ?? 0 },
    { k: "dfl" as const, v: dfl ?? 0 },
  ].sort((a, b) => a.v - b.v);

  const weakest = triplet[0].k;

  if (weakest === "csi") {
    return {
      ids: ["entropy", "csi", "dq"],
      recommendedHref: "/learn/cognitive-economy/entropy-control",
      message: `Your bottleneck is stability (CSI). Start by reducing cognitive entropy and restoring rhythm.`,
    };
  }

  if (weakest === "ii") {
    return {
      ids: ["thinking", "ii", "dq"],
      recommendedHref: "/learn/cognitive-economy/thinking-gdp",
      message: `Your bottleneck is insight (II). Start by rebuilding structure: signal vs noise, narrative vs reality.`,
    };
  }

  // weakest === "dfl"
  return {
    ids: ["optionality", "dfl", "dq"],
    recommendedHref: "/learn/cognitive-economy/optionality",
    message: `Your bottleneck is decision freedom (DFL). Start by expanding real options and protecting exit paths.`,
  };
}

