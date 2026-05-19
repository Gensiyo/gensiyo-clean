// src/lib/gen-invest/irmRuntime/types.ts
import type { Allocation, Scale, PredictionLabel, CockpitMode } from "@/lib/decision/cockpitBus";

export type IRMModuleId =
  | "IRM01"
  | "IRM02"
  | "IRM03"
  | "IRM04"
  | "IRM05"
  | "IRM06"
  | "IRM07"
  | "IRM08";

export type IRMReason =
  | "init"
  | "change"
  | "reset"
  | "runtime"
  | "followup"
  | "homework";

export type IRMRuntimeInput = {
  // core “cockpit” inputs
  scale: Scale;
  alloc: Allocation;
  muNow: number; // 0..1
  muSustain: number; // 0..1
  presenceActive: boolean;
  weather?: string;

  // optional context (for reasons + future expansion)
  module?: IRMModuleId;
  ts?: number; // allow injection, else Date.now()
};

export type IRM06_2Out = {
  omega: number; // 0..1
  windowDays: number;
  predLabel: PredictionLabel;
  mode: CockpitMode;
  reasons: string[];
};

export type IRMRuntimeResult = {
  ts: number;
  reason: IRMReason;

  // passthrough
  scale: Scale;
  alloc: Allocation;
  weather: string;
  muNow: number;
  muSustain: number;
  presenceActive: boolean;

  // derived
  irm06_2: IRM06_2Out;
};

