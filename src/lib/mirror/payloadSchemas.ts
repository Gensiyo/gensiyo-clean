export const MIRROR_PAYLOAD_SCHEMA_VERSION = 1;

export interface IRM01PayloadV1 {
  schemaVersion: number;
  driverScore: number;
  topDrivers: Array<{
    type: string;
    weight: number;
  }>;
}

export interface IRM02PayloadV1 {
  schemaVersion: number;
  complexity: number;
  pressure: number;
  uncertainty: number;
  sigmaScore?: number;
}

export interface IRM03PayloadV1 {
  schemaVersion: number;
  stabilityIndex: number;
  riskLevel: "low" | "mid" | "high";
  primarySignal?: string;
}

export interface IRM04PayloadV1 {
  schemaVersion: number;
  I: number;
  B: number;
  CG: number;
  PM?: boolean;
}

export function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

export function clamp10(n: number): number {
  return Math.max(0, Math.min(10, n));
}

export function clamp100(n: number): number {
  return Math.max(0, Math.min(100, n));
}
