// src/lib/decision/trajectoryEngine.ts
import { readCockpit, saveCockpit, type DecisionScale } from "./cockpitBus";

export interface TrajectoryPoint {
  ts: number;
  omega: number;
  muNow: number;
  muSustain: number;
  scale: DecisionScale; // ⭐ Track which scale this point belongs to
  coherence?: number;
}

// ... (其余代码相同)

/**
 * Get trajectory history by scale
 */
export function getTrajectoryHistory(scale?: DecisionScale, state?: any): TrajectoryPoint[] {
  const s = state || readCockpit();
  const allHistory = (s.context?.trajectoryHistory || []) as TrajectoryPoint[];
  
  if (scale) {
    return allHistory.filter(point => point.scale === scale);
  }
  
  return allHistory;
}

/**
 * Get trajectory status by scale
 */
export function getTrajectoryStatus(scale?: DecisionScale): TrajectoryState {
  const state = readCockpit();
  const history = getTrajectoryHistory(scale, state);
  const analysis = analyzeTrajectory(history);
  const lastUpdated = state.context?.trajectoryLastUpdated || 0;
  const nextUpdate = state.context?.trajectoryNextUpdate || 
    (Date.now() + TRAJECTORY_UPDATE_INTERVAL_DAYS * 24 * 60 * 60 * 1000);

  return { current: analysis, history, lastUpdated, nextUpdate };
}

/**
 * Record trajectory point with scale
 */
export function recordTrajectoryPoint(point: TrajectoryPoint, scale: DecisionScale): TrajectoryState {
  const pointWithScale = { ...point, scale };
  return evolveTrajectory(pointWithScale);
}

