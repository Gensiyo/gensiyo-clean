import type { PresenceState, PresenceLevel } from "@/lib/advisor/presenceField";

export type WithdrawalPolicy = {
  // 页面上最多显示多少行导师文本
  maxLines: number;
  // 是否允许“解释”
  allowExplanation: boolean;
  // 是否只给 1 个动作（推荐）
  singleActionOnly: boolean;
};

export function getWithdrawalPolicy(p: PresenceState): WithdrawalPolicy {
  // fading support：越接近内化，越少解释、越少行数、越少频率
  if (p.level === "high") {
    return { maxLines: 3, allowExplanation: false, singleActionOnly: true };
  }
  if (p.level === "normal") {
    return { maxLines: 3, allowExplanation: true, singleActionOnly: true };
  }
  if (p.level === "light") {
    return { maxLines: 2, allowExplanation: false, singleActionOnly: true };
  }
  // none
  return { maxLines: 1, allowExplanation: false, singleActionOnly: false };
}

export function shouldShowAdvisor(level: PresenceLevel) {
  return level !== "none";
}

