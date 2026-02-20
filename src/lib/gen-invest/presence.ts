// src/lib/gen-invest/presence.ts
import type { InvestItem } from "@/lib/gen-invest/storage";

export function shouldTriggerPresence(items: InvestItem[]) {
  // 强触发：任何一项满足：CG≥0.6 或 (I≥0.6 且 B≤0.4) 或 (long 且 lockIn≥0.7)
  for (const it of items) {
    const r = it.irm?.irm04;
    if (r && (r.CG >= 0.6 || (r.I >= 0.6 && r.B <= 0.4) || r.presence)) return true;
    if (it.horizon === "long" && it.lockIn >= 0.7) return true;
  }
  return false;
}

