// src/lib/gen-invest/irmRuntime/orchestrator.ts
import { computeIRM06_2 } from "./compute";
import type { IRMReason, IRMRuntimeInput, IRMRuntimeResult } from "./types";
import { setGenInvestSnapshot } from "@/lib/decision/cockpitBus";

/**
 * IRM Runtime Orchestrator v1
 * - Pure compute (computeIRM06_2)
 * - Single write target (cockpitBus.setGenInvestSnapshot)
 * - Deterministic + testable
 */
export function runIRMDecisionCycle(
  input: IRMRuntimeInput,
  reason: IRMReason = "runtime"
): IRMRuntimeResult {
  const ts = Number.isFinite(input.ts as any) ? (input.ts as number) : Date.now();
  const weather = String(input.weather ?? "");

  const irm06_2 = computeIRM06_2({
    scale: input.scale,
    alloc: input.alloc,
    muNow: input.muNow,
    muSustain: input.muSustain,
    presenceActive: input.presenceActive,
    weather,
  });

  const result: IRMRuntimeResult = {
    ts,
    reason,
    scale: input.scale,
    alloc: input.alloc,
    weather,
    muNow: input.muNow,
    muSustain: input.muSustain,
    presenceActive: input.presenceActive,
    irm06_2,
  };

  // ✅ single “publish” point (UI reads bus, never re-computes)
  setGenInvestSnapshot({
    ts: result.ts,
    reason: reason === "runtime" ? "change" : reason === "reset" ? "reset" : "change",
    scale: result.scale,
    alloc: result.alloc,
    weather: result.weather,
    muNow: result.muNow,
    muSustain: result.muSustain,
    presenceActive: result.presenceActive,

    // auto-filled in your bus types (optional fields) OR you can pass explicitly:
    omega: result.irm06_2.omega,
    windowDays: result.irm06_2.windowDays,
    predLabel: result.irm06_2.predLabel,
    mode: result.irm06_2.mode,
    reasons: result.irm06_2.reasons,
  });

  return result;
}

