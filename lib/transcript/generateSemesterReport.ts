export function generateSemesterReport(data: SemesterData) {

  const insights: string[] = []

  if (data.avgMuChange < 0)
    insights.push(
      "You increasingly regulate pressure before acting."
    )

  if (data.avgOmegaChange > 0)
    insights.push(
      "Your decisions preserved future optionality more consistently."
    )

  if (data.weatherDistribution["fog"] > 0.4)
    insights.push(
      "Learning occurred under uncertainty rather than clarity."
    )

  if (data.repeatedPatterns.length)
    insights.push(
      `Recurring pattern detected: ${data.repeatedPatterns[0]}`
    )

  return {
    title: "Cognitive Semester Report",
    summary:
      "Reality feedback indicates gradual stabilization of decision patterns.",
    insights
  }
}

