// src/lib/contracts/irmPage.ts

function metricTone(
  key: "futureFreedom" | "lockInRisk" | "fragility",
  score: number,
): "positive" | "warning" | "neutral" {
  if (key === "futureFreedom") {
    if (score >= 7) return "positive";
    if (score <= 4.5) return "warning";
    return "neutral";
  }
  if (score >= 7) return "warning";
  if (score <= 4.5) return "positive";
  return "neutral";
}

function toBreakdownSection(
  title: string,
  items: IRM09ScoringResult["futureFreedom"]["breakdown"],
): IRMBreakdownSection {
  return {
    title,
    items: items.map((item) => ({
      key: item.key,
      label: item.label,
      value: item.value,
      weight: item.weight,
      contribution: item.contribution,
    })),
  };
}

export function buildIRMPageContract(args: {
  template: IRM09TemplateMeta;
  scoring: IRM09ScoringResult;
  combinedInsight: CombinedInsightResult;
  scenarioComparison?: IRM09ScenarioComparisonResult;
}): IRMPageContract {
  const { template, scoring, combinedInsight, scenarioComparison } = args;

  return {
    header: {
      title: template.title,
      titleZh: template.titleZh,
      subtitle: template.summary,
      subtitleZh: template.summaryZh,
      template: {
        id: template.id,
        slug: template.slug,
        title: template.title,
        titleZh: template.titleZh,
      },
    },
    metrics: [
      {
        key: "futureFreedom",
        label: "Future Freedom",
        labelZh: "未来自由度",
        score: scoring.futureFreedom.score,
        tone: metricTone("futureFreedom", scoring.futureFreedom.score),
        summary: "How much future optionality this path preserves.",
      },
      {
        key: "lockInRisk",
        label: "Lock-in Risk",
        labelZh: "路径锁定风险",
        score: scoring.lockInRisk.score,
        tone: metricTone("lockInRisk", scoring.lockInRisk.score),
        summary: "How strongly this decision commits you to one path.",
      },
      {
        key: "fragility",
        label: "Fragility",
        labelZh: "脆弱性",
        score: scoring.fragility.score,
        tone: metricTone("fragility", scoring.fragility.score),
        summary: "How vulnerable this path is to external disruption.",
      },
    ],
    strategicMap: {
      points: [
        {
          id: "current",
          label: template.title,
          x: scoring.lockInRisk.score,
          y: scoring.futureFreedom.score,
          fragility: scoring.fragility.score,
          highlight: true,
        },
      ],
      quadrant: scoring.strategicQuadrant,
    },
    breakdowns: {
      futureFreedom: toBreakdownSection(
        "Future Freedom Drivers",
        scoring.futureFreedom.breakdown,
      ),
      lockInRisk: toBreakdownSection(
        "Lock-in Risk Drivers",
        scoring.lockInRisk.breakdown,
      ),
      fragility: toBreakdownSection(
        "Fragility Drivers",
        scoring.fragility.breakdown,
      ),
    },
    scenarioComparison,
    insights: {
      structural: combinedInsight.structuralInsight,
      driver: combinedInsight.driverInsight,
      combined: combinedInsight.combinedTension,
      riskMessage: combinedInsight.riskMessage,
    },
    recommendedActions: combinedInsight.recommendedActions.map((item) => ({
      id: item.id,
      title: item.title,
      message: item.message,
      actionType: item.actionType,
      target: item.target,
    })),
  };
}

