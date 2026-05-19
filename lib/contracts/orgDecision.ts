export type OrgIRMStructureMetrics = {
  entryFit: number;
  resourceLoad: number;
  reversibility: number;
  lockInRisk: number;
  fragility: number;
  futureFreedom: number;
  trajectoryQuality: number;
};

export type OrgMirrorSummary = {
  collectiveStability: number;
  distortionRisk: number;
  dissentHealth: number;
  responsibilityIntegrity: number;
};

export type DisagreementVariable = {
  name: string;
  values: number[];
  variance: number;
};

export type DisagreementCluster = {
  name: string;
  roles: string[];
  centroid: Record<string, number>;
};

export type SimulatedDisagreementContract = {
  variables: DisagreementVariable[];
  clusters: DisagreementCluster[];
  conflicts: string[];
  alignmentScore: number;
};

export type OrgDecisionIntegrityContract = {
  SRS: number;
  ORS: number;
  DQS: number;
  mismatch: number;
  mode: "proceed" | "safeguard" | "delay" | "reset";
  insights: string[];
  warnings: string[];
  recommendations: string[];
};

export type DecisionOutcomeContract = {
  successLevel: number;
  expectedVsActualGap: number;
  keyEvents: string[];
  timeline: string[];
  unexpectedFactors: string[];
};

export type DecisionReplayContract = {
  predictionAccuracy: number;
  biasDetected: string[];
  missedSignals: string[];
  correctSignals: string[];
  capabilityImpact: {
    improved: string[];
    needsWork: string[];
  };
};

