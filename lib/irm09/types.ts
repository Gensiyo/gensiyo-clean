// src/lib/irm09/types.ts
/**
 * IRM-09: Problem Decomposition Module
 * 
 * Universal framework for mapping problems to required capabilities
 * Used by both individuals (skill development) and organizations (hiring)
 */

export interface Problem {
  id?: string;
  
  // Problem description
  statement: string;              // Natural language description
  context: string;                // Additional context
  
  // Classification
  category: ProblemCategory;
  complexity: ProblemComplexity;
  scale: ProblemScale;            // Individual vs organizational
  
  // Constraints
  timeframe: string;              // "3 months", "1 year", "urgent"
  resources: ResourceLevel;       // Available resources
  reversibility: ReversibilityLevel; // Can mistakes be corrected?
  
  // Stakeholders
  stakeholders: string[];         // Who's affected?
  
  // Metadata
  createdAt?: number;
  createdBy?: string;
  source?: "individual" | "organization";
}

export type ProblemCategory = 
  | "high_uncertainty"           // Unknown unknowns
  | "high_stakes"                // Costly mistakes
  | "high_complexity"            // Many interdependencies
  | "high_velocity"              // Time pressure
  | "high_interdependence"       // Coordination challenges
  | "high_ambiguity"             // Undefined problems
  | "high_technical_depth"       // Deep expertise needed
  | "high_change_resistance";    // Cultural/political barriers

export type ProblemComplexity = 
  | "simple"      // Clear cause-effect, predictable
  | "complicated" // Expert analysis works
  | "complex"     // Emergent, experimentation needed
  | "chaotic";    // Crisis, immediate action required

export type ProblemScale = 
  | "individual"   // Personal development
  | "team"         // Small group (2-10 people)
  | "organization" // Department or company
  | "market"       // Industry or ecosystem
  | "society";     // Systemic societal issues

export type ResourceLevel = "scarce" | "limited" | "adequate" | "abundant";
export type ReversibilityLevel = "irreversible" | "costly" | "moderate" | "easy";

// Decision Challenges (what makes this hard?)
export interface DecisionChallenge {
  id: string;
  description: string;
  
  // Why is this challenging?
  uncertaintyLevel: number;      // 0-1
  stakesLevel: number;           // 0-1
  interdependenceLevel: number;  // 0-1
  
  // What capability does this require?
  requiredCapability: CapabilityType;
  importance: number;            // 0-1 (weight)
  
  // Context
  examples: string[];            // Concrete examples
  antiPatterns: string[];        // Common mistakes
}

export type CapabilityType = 
  // Core IRM capabilities
  | "reversibility_awareness"
  | "trajectory_stability"
  | "maturity_level"
  | "learning_rate"
  
  // Decision style
  | "comfort_with_ambiguity"
  | "pressure_tolerance"
  | "stakeholder_coordination"
  | "speed_vs_accuracy"
  | "systems_thinking"
  | "pattern_recognition"
  
  // Execution
  | "experimentation_skill"
  | "feedback_integration"
  | "pivot_capability"
  | "persistence_under_failure";

// Capability Profile (what you need)
export interface CapabilityProfile {
  problemId: string;
  
  // Required levels (0-1 scale)
  capabilities: Record<CapabilityType, number>;
  
  // Priority ranking
  criticalCapabilities: CapabilityType[];  // Must-have
  importantCapabilities: CapabilityType[]; // Nice-to-have
  
  // Gap analysis (for individuals)
  currentLevel?: Record<CapabilityType, number>;
  gap?: Record<CapabilityType, number>;
  
  // Development path (for individuals)
  developmentPath?: DevelopmentStep[];
}

// Development Step (how to develop capability)
export interface DevelopmentStep {
  capability: CapabilityType;
  currentLevel: number;
  targetLevel: number;
  
  // Actions
  actions: {
    type: "practice" | "study" | "reflect" | "experiment";
    description: string;
    expectedDuration: string;
    resources: string[];
  }[];
  
  // Validation
  validation: {
    method: "reality_feedback" | "peer_review" | "self_assessment";
    criteria: string[];
  };
}

// IRM-09 Result
export interface IRM09Result {
  problem: Problem;
  challenges: DecisionChallenge[];
  capabilityProfile: CapabilityProfile;
  
  // For individuals
  personalGapAnalysis?: {
    strengths: CapabilityType[];
    gaps: CapabilityType[];
    developmentPlan: DevelopmentStep[];
    estimatedTime: string;
  };
  
  // For organizations
  hiringProfile?: {
    requiredCapabilities: Record<CapabilityType, number>;
    matchingCriteria: any;
    expectedCandidatePool: number;
  };
  
  confidence: number; // 0-1
  reasoning: string;
}

