export type AdvisorVoice =
  | "silent"
  | "reflective"
  | "stabilizing";

export function selectAdvisorVoice(
  mu: number,
  omega: number,
  confidence: number
): AdvisorVoice {

  const risk = mu * (1 - omega) * confidence;

  if (risk < 0.3) return "silent";
  if (risk < 0.6) return "reflective";
  return "stabilizing";
}

const voice = selectAdvisorVoice(muNow, omega, profile.confidence);

dispatch({
  type: "ADVISOR_STATE",
  voice
});


