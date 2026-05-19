// src/lib/mirror/irm04.ts
import type { IRM04Q } from "@/lib/i18n/mirror-irm04";

export interface IRM04Answers {
  [key: string]: boolean | null;
}

export interface IRM04Result {
  // 三个核心维度
  irreversibility: number;    // I - 不可逆性 (0-1)
  backup: number;              // B - 备选空间 (0-1, 反向)
  cognitiveGravity: number;    // CG - 认知引力 (0-1)
  
  // 触发建议
  presenceSuggested: boolean;  // 是否建议进入 Presence Mode
  
  // 分类标签
  riskLevel: "high" | "mid" | "low";
  
  // 原始数据
  confirmed: number;
  total: number;
  answers: IRM04Answers;
  
  timestamp: number;
}

/**
 * IRM-04 计算核心
 * 
 * 维度设计：
 * I (不可逆性) = importance + reversibility + exitCost + timeLock + stakeholders
 * B (备选空间) = 1 - (backupPlan + trialPossible) [反向指标]
 * CG (认知引力) = I × B × commitmentSpeed
 */
export function computeIRM04(answers: IRM04Answers): IRM04Result {
  // 权重配置
  const weights: Record<IRM04Q, { dimension: "I" | "B" | "speed"; weight: number }> = {
    importance:        { dimension: "I", weight: 0.25 },
    reversibility:     { dimension: "I", weight: 0.25 },
    exitCost:          { dimension: "I", weight: 0.20 },
    timeLock:          { dimension: "I", weight: 0.20 },
    stakeholders:      { dimension: "I", weight: 0.10 },
    backupPlan:        { dimension: "B", weight: 0.6 },  // 备选不足
    trialPossible:     { dimension: "B", weight: 0.4 },  // 无法试错
    commitmentSpeed:   { dimension: "speed", weight: 1.0 },
  };

  let I = 0;  // 不可逆性累积
  let B = 0;  // 备选不足累积
  let speed = 0;

  let confirmedCount = 0;
  const total = Object.keys(weights).length;

  for (const [qid, config] of Object.entries(weights)) {
    const answer = answers[qid];
    if (answer === null || answer === undefined) continue;
    
    confirmedCount++;
    
    if (answer === true) {  // 用户选择"是（纳入）"
      if (config.dimension === "I") {
        I += config.weight;
      } else if (config.dimension === "B") {
        B += config.weight;
      } else if (config.dimension === "speed") {
        speed = 1;
      }
    }
  }

  // 归一化
  const I_normalized = Math.min(I, 1);
  const B_normalized = Math.min(B, 1);  // 已经是"不足"的正向指标
  
  // CG (认知引力) = I × B × (1 if speed else 0.5)
  const speedMultiplier = speed === 1 ? 1.0 : 0.5;
  const CG = I_normalized * B_normalized * speedMultiplier;

  // 触发建议：高不可逆 + 低备选 → 建议 Presence
  const presenceSuggested = I_normalized >= 0.5 && B_normalized >= 0.5;

  // 风险等级
  let riskLevel: "high" | "mid" | "low";
  if (CG >= 0.6) riskLevel = "high";
  else if (CG >= 0.3) riskLevel = "mid";
  else riskLevel = "low";

  return {
    irreversibility: I_normalized,
    backup: B_normalized,
    cognitiveGravity: CG,
    presenceSuggested,
    riskLevel,
    confirmed: confirmedCount,
    total,
    answers,
    timestamp: Date.now(),
  };
}

/**
 * 检查是否所有问题都已确认
 */
export function isIRM04Complete(answers: IRM04Answers): boolean {
  const requiredQuestions: IRM04Q[] = [
    "importance",
    "reversibility",
    "exitCost",
    "timeLock",
    "stakeholders",
    "backupPlan",
    "trialPossible",
    "commitmentSpeed",
  ];
  
  return requiredQuestions.every(
    (q) => answers[q] === true || answers[q] === false
  );
}

