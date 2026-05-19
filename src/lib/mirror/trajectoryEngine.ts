export type TrajectoryPoint = {
  ts: number;

  omega: number;        // 来自 IRM-06.2
  muNow: number;
  muSustain: number;

  scale: "micro" | "meso" | "macro";

  kernel?: number;      // 来自 allocation.kernel
};

export type TrajectoryAnalysis = {
  direction: "opening" | "stable" | "closing";
  velocity: number;     // 变化速度
  risk: number;         // 轨道风险
  confidence: number;   // 数据可信度
};

