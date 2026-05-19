import type { TranscriptEntry } from "@/lib/sandbox/semesterReport";

export type PresenceLevel = "none" | "light" | "normal" | "high";

export type PresenceState = {
  level: PresenceLevel;
  // 频率建议：多久允许再次“主动提示”
  coolDownHours: number;
  // “退场进度”：0=完全在场，1=已基本内化
  withdrawal: number; // 0..1
  tags: string[];
};

function clamp01(x: any) {
  const n = Number(x);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function daysBetween(a: number, b: number) {
  return Math.abs(a - b) / (1000 * 60 * 60 * 24);
}

/**
 * Presence Field v1
 * - 依据：数据量、最近一次回访、天气分布、μ/Ω趋势
 * - 目标：在需要时出现；一旦稳定就撤退（fading support）
 */
export function computePresence(entries: TranscriptEntry[]): PresenceState {
  const tags: string[] = [];
  const n = entries.length;

  // 基础：没有数据 → 轻提示/引导去做作业
  if (n === 0) {
    return {
      level: "light",
      coolDownHours: 24,
      withdrawal: 0,
      tags: ["data:none"],
    };
  }

  const last = entries[entries.length - 1];
  const recencyDays = daysBetween(Date.now(), Number(last.ts || Date.now()));
  if (recencyDays > 14) tags.push("stale:14d+");
  if (recencyDays > 30) tags.push("stale:30d+");

  const stormShare = entries.filter((e) => e.weather === "storm").length / n;
  const droughtShare = entries.filter((e) => e.weather === "drought").length / n;

  if (stormShare >= 0.35) tags.push("weather:storm_high");
  if (droughtShare >= 0.25) tags.push("weather:drought_high");

  const avgMuDown = entries.reduce((s, e) => s + clamp01(e.muDown), 0) / n;
  const avgOmegaUp = entries.reduce((s, e) => s + clamp01(e.omegaUp), 0) / n;

  // 稳定度：μ↓ 与 Ω↑ 同时较好 → 可撤退更快
  const stable = avgMuDown >= 0.55 && avgOmegaUp >= 0.55;
  if (stable) tags.push("trend:stable");

  // 退场进度：数据量越多 & 趋势越稳 → withdrawal 越高
  const dataFactor = clamp01((n - 4) / 12); // 4条后开始加速退场
  const trendFactor = stable ? 1 : clamp01((avgMuDown + avgOmegaUp) / 2);
  const withdrawal = clamp01(0.15 + dataFactor * 0.55 + trendFactor * 0.30);

  // Presence 强度：高风险或过期 → 提升存在；稳定 → 降低存在
  const highRisk = tags.includes("weather:storm_high") || tags.includes("weather:drought_high");
  const stale = tags.includes("stale:30d+") || tags.includes("stale:14d+");

  let level: PresenceLevel = "normal";
  let coolDownHours = 24;

  if (stable && !highRisk) {
    level = withdrawal >= 0.75 ? "none" : "light";
    coolDownHours = withdrawal >= 0.75 ? 9999 : 72;
  } else if (highRisk) {
    level = "high";
    coolDownHours = 12;
  } else if (stale) {
    level = "normal";
    coolDownHours = 24;
  } else {
    level = "normal";
    coolDownHours = 24;
  }

  return { level, coolDownHours, withdrawal, tags };
}

