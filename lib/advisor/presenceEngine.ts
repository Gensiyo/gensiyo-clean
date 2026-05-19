export function advisorPresence(current, history) {

  // Trigger 1 — Lock-in risk
  if (current.predLabel === "closing") {
    return {
      level: "strong",
      reason: "optionality-collapse"
    }
  }

  // Trigger 2 — repeated pattern
  const similar = history.filter(h =>
    Math.abs(h.mu - current.mu) < 0.1 &&
    Math.abs(h.omega - current.omega) < 0.1
  )

  if (similar.length >= 3) {
    return {
      level: "medium",
      reason: "pattern-recurrence"
    }
  }

  // Trigger 3 — overload
  if (current.mu > 0.75 && !current.presenceActive) {
    return {
      level: "soft",
      reason: "pressure-escalation"
    }
  }

  return null
}

