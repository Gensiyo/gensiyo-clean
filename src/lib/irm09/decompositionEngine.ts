// src/lib/irm09/decompositionEngine.ts
/**
 * Problem Decomposition Engine
 * 
 * Core algorithm that transforms problems into decision challenges
 * and maps to required capabilities
 */

import type {
  Problem,
  DecisionChallenge,
  CapabilityProfile,
  IRM09Result,
  CapabilityType,
  ProblemCategory,
  ProblemComplexity
} from "./types";

/**
 * Main decomposition function
 */
export function decomposeProblem(problem: Problem): IRM09Result {
  // Step 1: Extract decision challenges from problem
  const challenges = extractChallenges(problem);
  
  // Step 2: Map challenges to required capabilities
  const capabilityProfile = mapChallengesToCapabilities(challenges, problem);
  
  // Step 3: Generate development path (for individuals)
  const personalGapAnalysis = problem.source === "individual"
    ? generateDevelopmentPath(capabilityProfile)
    : undefined;
  
  // Step 4: Generate hiring profile (for organizations)
  const hiringProfile = problem.source === "organization"
    ? generateHiringProfile(capabilityProfile)
    : undefined;
  
  // Step 5: Calculate confidence
  const confidence = calculateConfidence(problem, challenges);
  
  // Step 6: Generate reasoning
  const reasoning = generateReasoning(problem, challenges, capabilityProfile);
  
  return {
    problem,
    challenges,
    capabilityProfile,
    personalGapAnalysis,
    hiringProfile,
    confidence,
    reasoning,
  };
}

/**
 * Extract decision challenges from problem
 */
function extractChallenges(problem: Problem): DecisionChallenge[] {
  const challenges: DecisionChallenge[] = [];
  
  // Category-specific challenges
  switch (problem.category) {
    case "high_uncertainty":
      challenges.push({
        id: "uncertainty_1",
        description: "Unable to predict outcomes accurately - must make decisions with incomplete information",
        uncertaintyLevel: 0.9,
        stakesLevel: 0.5,
        interdependenceLevel: 0.3,
        requiredCapability: "comfort_with_ambiguity",
        importance: 0.9,
        examples: [
          "New market entry with unknown customer response",
          "Technology adoption with unclear ROI",
          "Hiring for roles that don't yet exist"
        ],
        antiPatterns: [
          "Waiting for perfect information (paralysis by analysis)",
          "Making irreversible commitments too early",
          "Ignoring weak signals from reality"
        ]
      });
      
      challenges.push({
        id: "uncertainty_2",
        description: "Need to learn quickly from early signals and adjust course",
        uncertaintyLevel: 0.8,
        stakesLevel: 0.4,
        interdependenceLevel: 0.5,
        requiredCapability: "learning_rate",
        importance: 0.8,
        examples: [
          "MVP validation cycles",
          "A/B testing and iteration",
          "Customer development interviews"
        ],
        antiPatterns: [
          "Committing to original plan despite negative feedback",
          "Interpreting all feedback as validation",
          "Changing direction too frequently"
        ]
      });
      
      challenges.push({
        id: "uncertainty_3",
        description: "Must design reversible decision structures to minimize cost of being wrong",
        uncertaintyLevel: 0.7,
        stakesLevel: 0.7,
        interdependenceLevel: 0.4,
        requiredCapability: "reversibility_awareness",
        importance: 0.9,
        examples: [
          "Pilot programs before full rollout",
          "Modular architecture for easy pivots",
          "Short-term contracts with renewal options"
        ],
        antiPatterns: [
          "All-in commitments without exit paths",
          "Building monolithic systems",
          "Long-term contracts in uncertain domains"
        ]
      });
      break;
      
    case "high_stakes":
      challenges.push({
        id: "stakes_1",
        description: "Errors have significant consequences - stability and mature judgment critical",
        uncertaintyLevel: 0.4,
        stakesLevel: 0.9,
        interdependenceLevel: 0.6,
        requiredCapability: "trajectory_stability",
        importance: 0.9,
        examples: [
          "Regulatory compliance decisions",
          "Financial risk management",
          "Patient safety in healthcare"
        ],
        antiPatterns: [
          "Impulsive reactions under pressure",
          "Overconfidence without checking",
          "Shortcuts that bypass safeguards"
        ]
      });
      
      challenges.push({
        id: "stakes_2",
        description: "Must maintain composure and systematic thinking despite pressure",
        uncertaintyLevel: 0.5,
        stakesLevel: 0.8,
        interdependenceLevel: 0.5,
        requiredCapability: "pressure_tolerance",
        importance: 0.8,
        examples: [
          "Crisis management",
          "High-value negotiations",
          "Emergency response"
        ],
        antiPatterns: [
          "Panic decisions",
          "Freezing under pressure",
          "Aggressive overreaction"
        ]
      });
      
      challenges.push({
        id: "stakes_3",
        description: "Need experience-based pattern recognition to avoid known failure modes",
        uncertaintyLevel: 0.6,
        stakesLevel: 0.9,
        interdependenceLevel: 0.5,
        requiredCapability: "maturity_level",
        importance: 0.9,
        examples: [
          "Recognizing early warning signs",
          "Knowing when to escalate",
          "Understanding second-order effects"
        ],
        antiPatterns: [
          "Repeating historical mistakes",
          "Ignoring red flags",
          "Underestimating complexity"
        ]
      });
      break;
      
    case "high_complexity":
      challenges.push({
        id: "complexity_1",
        description: "System behavior emerges from interactions - cannot predict through analysis alone",
        uncertaintyLevel: 0.8,
        stakesLevel: 0.6,
        interdependenceLevel: 0.9,
        requiredCapability: "systems_thinking",
        importance: 0.9,
        examples: [
          "Organizational change initiatives",
          "Software system architecture",
          "Supply chain optimization"
        ],
        antiPatterns: [
          "Linear thinking in non-linear systems",
          "Optimizing parts without considering whole",
          "Ignoring feedback loops"
        ]
      });
      
      challenges.push({
        id: "complexity_2",
        description: "Must experiment and learn from system response rather than plan perfectly",
        uncertaintyLevel: 0.7,
        stakesLevel: 0.5,
        interdependenceLevel: 0.8,
        requiredCapability: "experimentation_skill",
        importance: 0.8,
        examples: [
          "Safe-to-fail probes",
          "Incremental rollouts",
          "Parallel experimentation"
        ],
        antiPatterns: [
          "Big-bang deployments",
          "Analysis paralysis",
          "Premature scaling"
        ]
      });
      break;
      
    case "high_velocity":
      challenges.push({
        id: "velocity_1",
        description: "Must make fast decisions with incomplete information under time pressure",
        uncertaintyLevel: 0.7,
        stakesLevel: 0.7,
        interdependenceLevel: 0.6,
        requiredCapability: "speed_vs_accuracy",
        importance: 0.9,
        examples: [
          "Competitive response",
          "Crisis management",
          "Real-time trading"
        ],
        antiPatterns: [
          "Perfectionism causing delays",
          "Reckless speed without thinking",
          "Ignoring critical information"
        ]
      });
      
      challenges.push({
        id: "velocity_2",
        description: "Need rapid learning cycles to quickly correct course when wrong",
        uncertaintyLevel: 0.6,
        stakesLevel: 0.6,
        interdependenceLevel: 0.5,
        requiredCapability: "pivot_capability",
        importance: 0.8,
        examples: [
          "Daily standups and course corrections",
          "Real-time metrics and alerts",
          "Fast feedback mechanisms"
        ],
        antiPatterns: [
          "Commitment to original plan despite signals",
          "Slow feedback loops",
          "Ignoring early warnings"
        ]
      });
      break;
      
    case "high_interdependence":
      challenges.push({
        id: "interdependence_1",
        description: "Multiple stakeholders with conflicting needs and perspectives",
        uncertaintyLevel: 0.6,
        stakesLevel: 0.6,
        interdependenceLevel: 0.9,
        requiredCapability: "stakeholder_coordination",
        importance: 0.9,
        examples: [
          "Cross-functional projects",
          "Matrix organization challenges",
          "Multi-party negotiations"
        ],
        antiPatterns: [
          "Unilateral decisions",
          "Ignoring key stakeholders",
          "Poor communication"
        ]
      });
      break;
      
    case "high_ambiguity":
      challenges.push({
        id: "ambiguity_1",
        description: "Problem definition itself unclear - must make sense of situation while acting",
        uncertaintyLevel: 0.9,
        stakesLevel: 0.5,
        interdependenceLevel: 0.6,
        requiredCapability: "comfort_with_ambiguity",
        importance: 0.9,
        examples: [
          "Exploring new business models",
          "Research and development",
          "Strategic visioning"
        ],
        antiPatterns: [
          "Premature problem definition",
          "Forcing clarity too early",
          "Analysis paralysis"
        ]
      });
      
      challenges.push({
        id: "ambiguity_2",
        description: "Must recognize patterns in weak signals to navigate toward clarity",
        uncertaintyLevel: 0.8,
        stakesLevel: 0.5,
        interdependenceLevel: 0.5,
        requiredCapability: "pattern_recognition",
        importance: 0.8,
        examples: [
          "Market trend identification",
          "Early adopter feedback synthesis",
          "Competitive intelligence"
        ],
        antiPatterns: [
          "Seeing patterns where none exist",
          "Ignoring disconfirming evidence",
          "Overconfident predictions"
        ]
      });
      break;
  }
  
  // Complexity adjustments
  challenges.forEach(challenge => {
    if (problem.complexity === "chaotic") {
      challenge.stakesLevel = Math.min(1, challenge.stakesLevel * 1.3);
      challenge.uncertaintyLevel = Math.min(1, challenge.uncertaintyLevel * 1.2);
    } else if (problem.complexity === "simple") {
      challenge.uncertaintyLevel *= 0.7;
    }
  });
  
  // Reversibility adjustments
  if (problem.reversibility === "irreversible") {
    challenges.push({
      id: "reversibility_critical",
      description: "Decisions are largely irreversible - must get it right the first time",
      uncertaintyLevel: 0.7,
      stakesLevel: 0.9,
      interdependenceLevel: 0.5,
      requiredCapability: "reversibility_awareness",
      importance: 1.0,
      examples: [
        "Major capital investments",
        "Hiring decisions (culture impact)",
        "Brand positioning"
      ],
      antiPatterns: [
        "Moving too fast without thinking",
        "Ignoring exit strategies",
        "Overcommitting early"
      ]
    });
  }
  
  return challenges;
}

/**
 * Map challenges to capability requirements
 */
function mapChallengesToCapabilities(
  challenges: DecisionChallenge[],
  problem: Problem
): CapabilityProfile {
  
  // Initialize all capabilities at base level
  const capabilities: Record<CapabilityType, number> = {
    reversibility_awareness: 0.3,
    trajectory_stability: 0.3,
    maturity_level: 0.3,
    learning_rate: 0.3,
    comfort_with_ambiguity: 0.3,
    pressure_tolerance: 0.3,
    stakeholder_coordination: 0.3,
    speed_vs_accuracy: 0.5,
    systems_thinking: 0.3,
    pattern_recognition: 0.3,
    experimentation_skill: 0.3,
    feedback_integration: 0.3,
    pivot_capability: 0.3,
    persistence_under_failure: 0.3,
  };
  
  // Apply challenge requirements
  challenges.forEach(challenge => {
    const current = capabilities[challenge.requiredCapability] || 0;
    const required = challenge.importance;
    capabilities[challenge.requiredCapability] = Math.max(current, required);
  });
  
  // Sort by importance
  const sorted = Object.entries(capabilities)
    .sort(([, a], [, b]) => b - a);
  
  const criticalCapabilities = sorted
    .filter(([, value]) => value >= 0.7)
    .map(([key]) => key as CapabilityType);
  
  const importantCapabilities = sorted
    .filter(([, value]) => value >= 0.5 && value < 0.7)
    .map(([key]) => key as CapabilityType);
  
  return {
    problemId: problem.id || "unknown",
    capabilities,
    criticalCapabilities,
    importantCapabilities,
  };
}

/**
 * Generate development path for individuals
 */
function generateDevelopmentPath(profile: CapabilityProfile): any {
  // TODO: Full implementation in next section
  return {
    strengths: [],
    gaps: profile.criticalCapabilities,
    developmentPlan: [],
    estimatedTime: "3-6 months",
  };
}

/**
 * Generate hiring profile for organizations
 */
function generateHiringProfile(profile: CapabilityProfile): any {
  return {
    requiredCapabilities: profile.capabilities,
    matchingCriteria: {
      minimumMatch: 0.7,
      criticalCapabilitiesWeight: 0.6,
      importantCapabilitiesWeight: 0.3,
      niceToHaveWeight: 0.1,
    },
    expectedCandidatePool: estimateCandidatePool(profile),
  };
}

function estimateCandidatePool(profile: CapabilityProfile): number {
  // Rough estimation based on how demanding the requirements are
  const avgRequirement = Object.values(profile.capabilities)
    .reduce((sum, val) => sum + val, 0) / Object.keys(profile.capabilities).length;
  
  const criticalCount = profile.criticalCapabilities.length;
  
  // Higher requirements = smaller pool
  if (avgRequirement > 0.8 || criticalCount > 5) return 10;
  if (avgRequirement > 0.7 || criticalCount > 3) return 50;
  if (avgRequirement > 0.6 || criticalCount > 2) return 200;
  return 500;
}

function calculateConfidence(problem: Problem, challenges: DecisionChallenge[]): number {
  // Confidence based on how well-defined the problem is
  let confidence = 0.7;
  
  if (problem.statement.length > 100) confidence += 0.1;
  if (problem.context.length > 50) confidence += 0.1;
  if (challenges.length >= 3) confidence += 0.1;
  
  return Math.min(1, confidence);
}

function generateReasoning(
  problem: Problem,
  challenges: DecisionChallenge[],
  profile: CapabilityProfile
): string {
  const parts: string[] = [];
  
  parts.push(`This is a ${problem.complexity} problem in the ${problem.category.replace(/_/g, ' ')} category.`);
  
  parts.push(`The core challenges are:`);
  challenges.slice(0, 3).forEach((c, i) => {
    parts.push(`${i + 1}. ${c.description}`);
  });
  
  parts.push(`Critical capabilities needed: ${profile.criticalCapabilities.map(c => c.replace(/_/g, ' ')).join(', ')}.`);
  
  if (problem.source === "individual") {
    parts.push(`Focus on developing these capabilities through deliberate practice and reality feedback.`);
  } else {
    parts.push(`Look for candidates who demonstrate these capabilities through their decision track record.`);
  }
  
  return parts.join(' ');
}

