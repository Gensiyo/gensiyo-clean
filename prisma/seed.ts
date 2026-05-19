import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEMO_USER_ID = "demo-user";

async function main() {
  await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {
      name: "Demo User",
    },
    create: {
      id: DEMO_USER_ID,
      name: "Demo User",
      email: null,
    },
  });

  await prisma.capabilitySnapshot.create({
    data: {
      userId: DEMO_USER_ID,
      sourceType: "system",
      sourceId: null,
      vectorJson: {
        philosophicalReasoning: 4.2,
        structuredThinking: 5.1,
        decisionLogic: 4.8,
        evidenceInterpretation: 4.1,
        problemDecomposition: 5.3,
        strategicForesight: 4.5,
        counterfactualThinking: 4.0,
        collaboration: 3.8,
        execution: 4.7,
      },
      cognitiveCapital: 4.5,
    },
  });

  const irm = await prisma.irmDecision.create({
    data: {
      userId: DEMO_USER_ID,
      templateId: "career-decision",
      templateSlug: "career-decision",
      title: "Join startup in Berlin",
      inputValuesJson: {
        timeHorizon: 4,
        reversibility: 2,
        dependency: 4,
        skillTransferability: 4,
        resourceCommitment: 3,
        identityCommitment: 4,
        environmentalUncertainty: 4,
      },
      scoringJson: {
        templateId: "career-decision",
        futureFreedom: {
          score: 5.4,
          breakdown: [],
        },
        lockInRisk: {
          score: 6.8,
          breakdown: [],
        },
        fragility: {
          score: 6.1,
          breakdown: [],
        },
        strategicQuadrant: "conditional-strategy",
        summary: {
          title: "Conditional Strategy",
          message:
            "This decision may create meaningful upside, but it also introduces significant commitment and structural lock-in.",
        },
      },
      combinedInsightJson: {
        structuralInsight: {
          title: "This decision contains mixed structural trade-offs",
          message:
            "The decision does not appear purely open or purely restrictive. It may preserve some opportunity while introducing notable commitments.",
          emphasis: "balanced",
        },
        driverInsight: {
          topDrivers: ["urgencyBias", "riskSensitivity", "narrativeInfluence"],
          title: "These drivers may be shaping your decision",
          message:
            "Your current decision state appears strongly influenced by urgency and risk sensitivity.",
        },
        combinedTension: {
          title: "Urgency may be amplifying commitment",
          message:
            "This decision already carries elevated structural commitment, and urgency may be making it feel more necessary than it is.",
          pattern: "urgency-vs-lockin",
        },
        riskMessage: "This decision carries meaningful structural commitment.",
        recommendedActions: [
          {
            id: "compare-scenarios",
            title: "Compare alternative scenarios",
            message:
              "Before committing, compare this option against at least one lower-lock-in path.",
            actionType: "compare-scenarios",
            target: "/gen-invest/irm09?mode=scenario",
          },
        ],
      },
      scenarioJson: {
        scenarios: [],
        pairwiseDifferences: [],
        bestFutureFreedom: null,
        lowestLockInRisk: null,
        lowestFragility: null,
      },
    },
  });

  await prisma.mirrorAssessment.create({
    data: {
      userId: DEMO_USER_ID,
      answersJson: {
        q_urgency_01: 5,
        q_urgency_02: 4,
        q_urgency_03: 5,
        q_narrative_01: 3,
        q_narrative_02: 4,
        q_narrative_03: 3,
      },
      vectorJson: {
        urgencyBias: 8.8,
        narrativeInfluence: 6.0,
        riskSensitivity: 7.2,
        controlOrientation: 5.4,
        identityCommitment: 4.6,
        externalValidation: 3.2,
      },
      topDriversJson: ["urgencyBias", "riskSensitivity", "narrativeInfluence"],
      signalsJson: [
        {
          key: "urgencyBias",
          title: "Urgency may narrow long-term visibility",
          message:
            "A strong need to decide quickly can make trade-offs and future consequences harder to see clearly.",
          severity: "high",
        },
      ],
    },
  });

  await prisma.sandboxAttempt.create({
    data: {
      userId: DEMO_USER_ID,
      challengeId: "cg_001",
      challengeSlug: "first-principles-urban-congestion",
      difficulty: "explorer",
      answersJson: {
        context: "Urban congestion reflects multiple interacting constraints.",
        problemFraming: "The issue is not only traffic volume but system design.",
        systemAnalysis: "Transport, incentives, density, and timing interact.",
        conceptDesign: "A mixed mobility system reduces single-mode dependence.",
        reflection: "I learned to separate symptoms from structural causes.",
      },
      stepScoresJson: {
        s1Context: 6,
        s2ProblemFraming: 6,
        s3SystemAnalysis: 7,
        s4ConceptDesign: 6,
        s5Reflection: 6,
        executionRaw: 5,
      },
      capabilityScoresJson: {
        philosophicalReasoning: 6.4,
        structuredThinking: 6.1,
        decisionLogic: 6.0,
        evidenceInterpretation: 5.9,
        problemDecomposition: 6.7,
        strategicForesight: 5.8,
        counterfactualThinking: 5.2,
        collaboration: 0,
        execution: 8.3,
      },
      weightedJson: {
        philosophicalReasoning: 6.4,
        structuredThinking: 6.1,
        decisionLogic: 6.0,
        evidenceInterpretation: 5.9,
        problemDecomposition: 6.7,
        strategicForesight: 5.8,
        counterfactualThinking: 5.2,
        collaboration: 0,
        execution: 8.3,
      },
      resultJson: {
        challengeResult: {
          challengeId: "cg_001",
          challengeSlug: "first-principles-urban-congestion",
          difficulty: "explorer",
          challengeWeight: 1,
          stepScores: {
            s1Context: 6,
            s2ProblemFraming: 6,
            s3SystemAnalysis: 7,
            s4ConceptDesign: 6,
            s5Reflection: 6,
            executionRaw: 5,
          },
          reflectionBonus: 0,
          capabilityScores: {
            philosophicalReasoning: 6.4,
            structuredThinking: 6.1,
            decisionLogic: 6.0,
            evidenceInterpretation: 5.9,
            problemDecomposition: 6.7,
            strategicForesight: 5.8,
            counterfactualThinking: 5.2,
            collaboration: 0,
            execution: 8.3,
          },
          weightedContribution: {
            philosophicalReasoning: 6.4,
            structuredThinking: 6.1,
            decisionLogic: 6.0,
            evidenceInterpretation: 5.9,
            problemDecomposition: 6.7,
            strategicForesight: 5.8,
            counterfactualThinking: 5.2,
            collaboration: 0,
            execution: 8.3,
          },
        },
        updateResult: {
          previous: {
            philosophicalReasoning: 4.2,
            structuredThinking: 5.1,
            decisionLogic: 4.8,
            evidenceInterpretation: 4.1,
            problemDecomposition: 5.3,
            strategicForesight: 4.5,
            counterfactualThinking: 4.0,
            collaboration: 3.8,
            execution: 4.7,
          },
          current: {
            philosophicalReasoning: 4.68,
            structuredThinking: 5.32,
            decisionLogic: 5.06,
            evidenceInterpretation: 4.5,
            problemDecomposition: 5.61,
            strategicForesight: 4.78,
            counterfactualThinking: 4.26,
            collaboration: 3.8,
            execution: 5.49,
          },
          deltas: {
            philosophicalReasoning: 0.48,
            structuredThinking: 0.22,
            decisionLogic: 0.26,
            evidenceInterpretation: 0.4,
            problemDecomposition: 0.31,
            strategicForesight: 0.28,
            counterfactualThinking: 0.26,
            collaboration: 0,
            execution: 0.79,
          },
          cognitiveCapitalScore: 4.84,
          levelLabels: {
            philosophicalReasoning: "developing",
            structuredThinking: "practicing",
            decisionLogic: "practicing",
            evidenceInterpretation: "developing",
            problemDecomposition: "practicing",
            strategicForesight: "developing",
            counterfactualThinking: "developing",
            collaboration: "developing",
            execution: "practicing",
          },
        },
      },
    },
  });

  await prisma.cockpitSnapshot.create({
    data: {
      userId: DEMO_USER_ID,
      capabilityVectorJson: {
        philosophicalReasoning: 4.68,
        structuredThinking: 5.32,
        decisionLogic: 5.06,
        evidenceInterpretation: 4.5,
        problemDecomposition: 5.61,
        strategicForesight: 4.78,
        counterfactualThinking: 4.26,
        collaboration: 3.8,
        execution: 5.49,
      },
      cognitiveCapital: 4.84,
      signalsJson: {
        riskSignals: [
          {
            id: "risk-lockin-demo",
            kind: "risk",
            source: "irm09",
            title: "High lock-in detected",
            message:
              "This decision creates a strong long-term commitment and may reduce future flexibility.",
            severity: "high",
          },
        ],
        growthSignals: [
          {
            id: "growth-execution",
            kind: "growth",
            title: "execution improved",
            message: "You showed measurable growth in execution recently.",
            severity: "high",
          },
        ],
        decisionAlerts: [
          {
            id: "decision-review-demo",
            kind: "decision",
            source: "irm09",
            title: "This decision deserves a second look",
            message:
              "High lock-in combined with limited future freedom suggests this is a structurally important choice.",
            severity: "high",
          },
        ],
        nextActions: [
          {
            id: "action-run-mirror",
            kind: "action",
            actionType: "run_mirror",
            title: "Review decision drivers",
            message:
              "Before committing further, check which internal drivers may be shaping this decision.",
            severity: "medium",
            target: "/mirror",
          },
        ],
      },
      currentDecisionId: irm.id,
      summaryJson: {
        source: "seed",
      },
    },
  });

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


await prisma.userSettings.upsert({
  where: { userId: DEMO_USER_ID },
  update: {},
  create: {
    userId: DEMO_USER_ID,
    language: "English",
    theme: "Dark",
    memory: "Enabled later",
    defaultEntry: "/app",
    preferredDecisionTool: "IRM-09",
    preferredTrainingMode: "Strategy Lab",
  },
});

