// src/server/sandbox/saveChallengeAttempt.ts

import type { FullChallengeScoringResult } from "@/lib/sandbox";

export interface SaveChallengeAttemptPayload {
  userId: string;
  result: FullChallengeScoringResult;
}

export async function saveChallengeAttempt(
  payload: SaveChallengeAttemptPayload,
): Promise<void> {
  const { userId, result } = payload;

  // 1. 保存 challenge attempt 详情
  // 2. 更新 user capability vector
  // 3. 更新 cockpit snapshot
  // 4. 记录 growth signals / challenge history

  console.log("Saving attempt for user:", userId);
  console.log(JSON.stringify(result, null, 2));
}

