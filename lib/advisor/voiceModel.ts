export function applyAdvisorVoice(baseSentence, mode) {

  switch (mode) {

    case "observer":
      return baseSentence

    case "pattern":
      return `This resembles earlier situations. ${baseSentence}`

    case "mentor":
      return `From past experience: ${baseSentence}`

    case "guardian":
      return baseSentence
        .replace(".", ".")
        + " Consider pausing before committing."

    default:
      return baseSentence
  }
}

