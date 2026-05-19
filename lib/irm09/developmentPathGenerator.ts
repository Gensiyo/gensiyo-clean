// src/lib/irm09/developmentPathGenerator.ts
/**
 * Development Path Generator
 * 
 * Generates personalized capability development plans
 * based on gap analysis between current and required levels
 */

import type {
  CapabilityProfile,
  CapabilityType,
  DevelopmentStep,
} from "./types";

export interface PersonalGapAnalysis {
  strengths: CapabilityType[];
  gaps: CapabilityType[];
  developmentPlan: DevelopmentStep[];
  estimatedTime: string;
  milestones: Milestone[];
}

export interface Milestone {
  week: number;
  capability: CapabilityType;
  targetLevel: number;
  validation: string;
}

/**
 * Generate complete development path from capability profile
 */
export function generateDevelopmentPath(
  profile: CapabilityProfile,
  currentLevels?: Record<CapabilityType, number>
): PersonalGapAnalysis {
  
  // If no current levels provided, assume beginner (0.3) for all
  const current = currentLevels || getDefaultCurrentLevels();
  
  // Calculate gaps
  const gaps = calculateGaps(profile.capabilities, current);
  
  // Identify strengths (current >= required)
  const strengths = Object.entries(current)
    .filter(([key, value]) => value >= (profile.capabilities[key as CapabilityType] || 0))
    .map(([key]) => key as CapabilityType);
  
  // Identify development needs (current < required)
  const needsDevelopment = Object.entries(gaps)
    .filter(([, gap]) => gap > 0.1) // Significant gap
    .sort(([, a], [, b]) => b - a) // Largest gaps first
    .map(([key]) => key as CapabilityType);
  
  // Generate development steps for each gap
  const developmentPlan = needsDevelopment.map((capability) =>
    generateDevelopmentStep(
      capability,
      current[capability] || 0.3,
      profile.capabilities[capability],
      profile.criticalCapabilities.includes(capability)
    )
  );
  
  // Calculate total time
  const estimatedTime = calculateTotalTime(developmentPlan);
  
  // Generate milestones
  const milestones = generateMilestones(developmentPlan);
  
  return {
    strengths,
    gaps: needsDevelopment,
    developmentPlan,
    estimatedTime,
    milestones,
  };
}

/**
 * Calculate gaps between current and required levels
 */
function calculateGaps(
  required: Record<CapabilityType, number>,
  current: Record<CapabilityType, number>
): Record<CapabilityType, number> {
  
  const gaps: Record<string, number> = {};
  
  Object.entries(required).forEach(([key, reqValue]) => {
    const currValue = current[key as CapabilityType] || 0.3;
    gaps[key] = Math.max(0, reqValue - currValue);
  });
  
  return gaps as Record<CapabilityType, number>;
}

/**
 * Generate development step for a specific capability
 */
function generateDevelopmentStep(
  capability: CapabilityType,
  currentLevel: number,
  targetLevel: number,
  isCritical: boolean
): DevelopmentStep {
  
  const gap = targetLevel - currentLevel;
  
  // Generate actions based on capability type
  const actions = generateActions(capability, gap, isCritical);
  
  // Generate validation criteria
  const validation = generateValidation(capability);
  
  return {
    capability,
    currentLevel,
    targetLevel,
    actions,
    validation,
  };
}

/**
 * Generate specific actions for developing a capability
 */
function generateActions(
  capability: CapabilityType,
  gap: number,
  isCritical: boolean
): DevelopmentStep["actions"] {
  
  const actions: DevelopmentStep["actions"] = [];
  
  // Capability-specific action templates
  const actionTemplates: Record<CapabilityType, {
    practice: string;
    study: string;
    reflect: string;
    experiment: string;
  }> = {
    reversibility_awareness: {
      practice: "Design 3 decisions with explicit exit strategies. Document cost of reversal for each.",
      study: "Read 'Thinking in Bets' by Annie Duke. Study IRM-05 reversibility engineering principles.",
      reflect: "Review past decisions: which were reversible? Which weren't? What was the cost?",
      experiment: "Make one 'reversible prototype' decision this week. Set reversal trigger conditions upfront.",
    },
    
    trajectory_stability: {
      practice: "Track your emotional state during 10 high-pressure decisions. Note when you stayed calm vs reactive.",
      study: "Learn about emotional regulation techniques. Study Stoic philosophy (Epictetus, Marcus Aurelius).",
      reflect: "Identify your personal triggers for impulsive decisions. What patterns emerge?",
      experiment: "Use 'pause protocol': wait 10 minutes before any decision made under strong emotion.",
    },
    
    maturity_level: {
      practice: "Seek feedback from 3 experienced mentors on your decision quality. Ask about blind spots.",
      study: "Read case studies of major organizational failures. Identify early warning signs.",
      reflect: "Journal about decisions where you lacked context. What did you miss? Why?",
      experiment: "Before deciding, ask: 'What would someone with 20 years experience see that I don't?'",
    },
    
    learning_rate: {
      practice: "After each decision, schedule 'reality check' 1 week and 1 month later. Document actual vs expected.",
      study: "Study double-loop learning (Argyris). Learn about deliberate practice principles.",
      reflect: "Review 5 past mistakes. What pattern connects them? What haven't you learned?",
      experiment: "Create 'decision journal': prediction, reasoning, outcome, lesson. Review monthly.",
    },
    
    comfort_with_ambiguity: {
      practice: "Make one decision per week with <50% certainty. Document comfort level over time.",
      study: "Study Cynefin framework. Read 'Antifragile' by Nassim Taleb.",
      reflect: "When do you feel most uncomfortable with uncertainty? What's the underlying fear?",
      experiment: "Practice probabilistic thinking: 'I'm 60% confident' instead of 'I know'.",
    },
    
    pressure_tolerance: {
      practice: "Deliberately practice decisions under simulated time pressure. Track quality vs speed.",
      study: "Learn box breathing technique. Study performance under pressure research.",
      reflect: "Identify early warning signs of pressure affecting your judgment. Physical? Emotional?",
      experiment: "Use pre-decision checklist for high-pressure situations. Don't skip steps.",
    },
    
    stakeholder_coordination: {
      practice: "Map stakeholders for next 3 decisions. Interview each about their concerns before deciding.",
      study: "Read 'Getting to Yes' (Fisher & Ury). Study stakeholder analysis frameworks.",
      reflect: "Review past conflicts. Which stakeholders did you miss? What was the cost?",
      experiment: "Create stakeholder decision participation matrix. Who decides, who advises, who informed?",
    },
    
    speed_vs_accuracy: {
      practice: "Categorize 10 decisions as 'reversible' vs 'irreversible'. Apply appropriate speed.",
      study: "Study Jeff Bezos 'Type 1 vs Type 2' decision framework.",
      reflect: "When have you been too slow? Too fast? What triggered each?",
      experiment: "Set decision speed targets: reversible = 24h, irreversible = 1 week minimum.",
    },
    
    systems_thinking: {
      practice: "Draw causal loop diagrams for 3 complex decisions. Identify feedback loops.",
      study: "Read 'Thinking in Systems' by Donella Meadows. Study systems archetypes.",
      reflect: "Identify unintended consequences from past decisions. What system dynamics did you miss?",
      experiment: "Before deciding, ask: What are the 2nd and 3rd order effects?",
    },
    
    pattern_recognition: {
      practice: "Review 20 past decisions. Group into patterns. Name each pattern.",
      study: "Study cognitive biases. Learn about inductive vs deductive reasoning.",
      reflect: "What patterns do you see in successful decisions? In failures?",
      experiment: "Create personal 'decision pattern library'. Add to it weekly.",
    },
    
    experimentation_skill: {
      practice: "Design 3 'safe-to-fail probes' for an uncertain decision. Run smallest one.",
      study: "Study A/B testing methodology. Read about scientific method.",
      reflect: "When have you experimented well? Poorly? What was different?",
      experiment: "For next big decision: design 3 small experiments before full commitment.",
    },
    
    feedback_integration: {
      practice: "Set up 3 feedback mechanisms for ongoing decisions. Act on feedback within 48h.",
      study: "Study feedback loops in cybernetics. Learn about agile retrospectives.",
      reflect: "Review times you ignored feedback. What was the cost? Why did you ignore it?",
      experiment: "Create 'feedback invitation protocol': who to ask, when, how to use input.",
    },
    
    pivot_capability: {
      practice: "Identify 3 current decisions. For each, define clear pivot triggers.",
      study: "Read 'The Lean Startup' pivot chapter. Study strategic inflection points.",
      reflect: "When have you pivoted too late? Too early? What signals did you miss/misread?",
      experiment: "Practice 'weekly pivot review': are current strategies working? What would trigger change?",
    },
    
    persistence_under_failure: {
      practice: "Track 5 multi-attempt goals. Note what changed after each failure.",
      study: "Read 'Grit' by Angela Duckworth. Study growth mindset research.",
      reflect: "Distinguish productive persistence from stubborn attachment. What's the difference for you?",
      experiment: "Use 'failure as data' framing. After setback, ask: What did I learn? How do I adjust?",
    },
  };
  
  const templates = actionTemplates[capability];
  if (!templates) return [];
  
  // Always include practice
  actions.push({
    type: "practice",
    description: templates.practice,
    expectedDuration: gap > 0.4 ? "4-6 weeks" : "2-3 weeks",
    resources: [
      "Decision journal template",
      "IRM dashboard for tracking",
      "Reality feedback system",
    ],
  });
  
  // Include study for larger gaps
  if (gap > 0.3 || isCritical) {
    actions.push({
      type: "study",
      description: templates.study,
      expectedDuration: "1-2 weeks",
      resources: [
        "Recommended books and articles",
        "Online courses",
        "GENSIYO learning modules",
      ],
    });
  }
  
  // Always include reflection
  actions.push({
    type: "reflect",
    description: templates.reflect,
    expectedDuration: "Ongoing",
    resources: [
      "Reflection prompts",
      "Past decision archive",
      "Presence mode in GENSIYO",
    ],
  });
  
  // Include experimentation for critical capabilities
  if (isCritical) {
    actions.push({
      type: "experiment",
      description: templates.experiment,
      expectedDuration: "Ongoing",
      resources: [
        "Sandbox environment",
        "Experimentation templates",
        "Reality feedback tracking",
      ],
    });
  }
  
  return actions;
}

/**
 * Generate validation criteria for capability development
 */
function generateValidation(capability: CapabilityType): DevelopmentStep["validation"] {
  
  const validationTemplates: Record<CapabilityType, {
    method: "reality_feedback" | "peer_review" | "self_assessment";
    criteria: string[];
  }> = {
    reversibility_awareness: {
      method: "reality_feedback",
      criteria: [
        "3+ decisions made with documented exit strategies",
        "At least 1 decision successfully reversed with minimal cost",
        "Reality feedback shows reduced irreversibility score (IRM-04)",
      ],
    },
    
    trajectory_stability: {
      method: "reality_feedback",
      criteria: [
        "Ω (freedom) variance reduced by 30% over 8 weeks",
        "No impulsive reversals during high μ (pressure) periods",
        "Trajectory Engine shows 'stable' classification",
      ],
    },
    
    maturity_level: {
      method: "peer_review",
      criteria: [
        "Mentor feedback: decision quality improved",
        "Reduced 'blind spot' errors by 50%",
        "DMI (Decision Maturity Index) increased by 0.15+",
      ],
    },
    
    learning_rate: {
      method: "reality_feedback",
      criteria: [
        "Error repetition rate decreased by 50%",
        "Time from mistake to correction reduced by 40%",
        "Reality feedback shows consistent μ↓ Ω↑ pattern",
      ],
    },
    
    comfort_with_ambiguity: {
      method: "self_assessment",
      criteria: [
        "Can make decisions with <60% certainty without anxiety",
        "Self-reported comfort with ambiguity score increased 30%",
        "Successfully navigated 3+ high-ambiguity situations",
      ],
    },
    
    pressure_tolerance: {
      method: "reality_feedback",
      criteria: [
        "Decision quality maintained when μ > 0.7",
        "No regretted impulsive decisions under pressure in 8 weeks",
        "Advisor Engine shows reduced 'stabilize' interventions",
      ],
    },
    
    stakeholder_coordination: {
      method: "peer_review",
      criteria: [
        "Stakeholder feedback: felt heard and involved",
        "Zero major stakeholder surprises in 3+ decisions",
        "Successfully coordinated 3+ multi-stakeholder decisions",
      ],
    },
    
    speed_vs_accuracy: {
      method: "reality_feedback",
      criteria: [
        "Type 1 decisions made within 24h (80% success rate)",
        "Type 2 decisions: no rushed mistakes in 8 weeks",
        "Appropriate speed applied based on reversibility",
      ],
    },
    
    systems_thinking: {
      method: "peer_review",
      criteria: [
        "Can identify 2nd/3rd order effects before deciding",
        "Peer review: systems maps are accurate and useful",
        "Reduced unintended consequences by 60%",
      ],
    },
    
    pattern_recognition: {
      method: "self_assessment",
      criteria: [
        "Personal decision pattern library has 10+ patterns",
        "Successfully predicted outcome based on pattern 70%+ of time",
        "Can explain decision reasoning using identified patterns",
      ],
    },
    
    experimentation_skill: {
      method: "reality_feedback",
      criteria: [
        "Designed and executed 5+ safe-to-fail probes",
        "Experiments provided useful data before full commitment",
        "Reduced cost of learning by 50% through smart experiments",
      ],
    },
    
    feedback_integration: {
      method: "reality_feedback",
      criteria: [
        "Acting on feedback within 48h in 80%+ cases",
        "Reality feedback shows rapid trajectory adjustments",
        "Course corrections happening 2x faster than baseline",
      ],
    },
    
    pivot_capability: {
      method: "reality_feedback",
      criteria: [
        "Successfully pivoted 2+ decisions based on reality feedback",
        "Pivot triggers were clear and followed",
        "Post-pivot trajectory improved (Ω↑ or μ↓)",
      ],
    },
    
    persistence_under_failure: {
      method: "self_assessment",
      criteria: [
        "Continued effort on 3+ goals despite setbacks",
        "Each iteration showed learning from previous failure",
        "Self-reported resilience score increased 40%",
      ],
    },
  };
  
  return validationTemplates[capability];
}

/**
 * Calculate total estimated time for development plan
 */
function calculateTotalTime(plan: DevelopmentStep[]): string {
  // Critical capabilities: 6-8 weeks each
  // Important: 4-6 weeks each
  // Supporting: 2-4 weeks each
  
  const criticalCount = plan.filter(step => step.targetLevel - step.currentLevel > 0.4).length;
  const importantCount = plan.filter(step => {
    const gap = step.targetLevel - step.currentLevel;
    return gap > 0.2 && gap <= 0.4;
  }).length;
  const supportingCount = plan.filter(step => step.targetLevel - step.currentLevel <= 0.2).length;
  
  const weeks = criticalCount * 7 + importantCount * 5 + supportingCount * 3;
  const months = Math.ceil(weeks / 4);
  
  if (months <= 3) return `${months} months`;
  if (months <= 6) return `${months} months (can overlap some development)`;
  return `${months} months (prioritize critical capabilities first)`;
}

/**
 * Generate weekly milestones
 */
function generateMilestones(plan: DevelopmentStep[]): Milestone[] {
  const milestones: Milestone[] = [];
  let currentWeek = 0;
  
  // Sort by gap size (largest first)
  const sorted = [...plan].sort((a, b) => 
    (b.targetLevel - b.currentLevel) - (a.targetLevel - a.currentLevel)
  );
  
  sorted.forEach((step, index) => {
    const gap = step.targetLevel - step.currentLevel;
    const weeksNeeded = gap > 0.4 ? 7 : gap > 0.2 ? 5 : 3;
    
    // Stagger starts slightly
    const startWeek = currentWeek + (index > 0 ? 2 : 0);
    
    milestones.push({
      week: startWeek + Math.floor(weeksNeeded / 2),
      capability: step.capability,
      targetLevel: (step.currentLevel + step.targetLevel) / 2,
      validation: "Mid-point check: track progress, adjust approach if needed",
    });
    
    milestones.push({
      week: startWeek + weeksNeeded,
      capability: step.capability,
      targetLevel: step.targetLevel,
      validation: step.validation.criteria.join("; "),
    });
    
    currentWeek = startWeek + weeksNeeded;
  });
  
  return milestones.sort((a, b) => a.week - b.week);
}

/**
 * Get default current levels (beginner assumption)
 */
function getDefaultCurrentLevels(): Record<CapabilityType, number> {
  return {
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
}

