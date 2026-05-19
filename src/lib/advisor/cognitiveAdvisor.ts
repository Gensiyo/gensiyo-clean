export function cognitiveAdvisor(current, history) {

  const similar = history.filter(h =>
    Math.abs(h.mu - current.mu) < 0.1 &&
    Math.abs(h.omega - current.omega) < 0.1
  )

  if (!similar.length) return null

  const omegaTrend =
    similar.reduce((s, h) => s + h.omegaDelta, 0) / similar.length

  if (omegaTrend < 0) {
    return {
      en:
        "Similar past situations led to reduced optionality. Observation before commitment previously preserved flexibility.",
      zh:
        "类似情境过去往往导致可选空间收缩。延迟承诺曾帮助保持灵活性。"
    }
  }

  return {
    en:
      "Past decisions under comparable conditions expanded future freedom.",
    zh:
      "在类似条件下，过去的决策曾扩大未来自由度。"
  }
}

