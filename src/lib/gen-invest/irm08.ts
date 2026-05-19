export type Scale = "micro" | "meso" | "macro";

export type IRM08Answers = {
  urgency: number; // 0..4
  reversibility: number; // 0..4 (higher means more reversible)
  exitCost: number; // 0..4
  coupling: number; // 0..4
  identityLock: number; // 0..4
  commitmentEscalation: number; // 0..4
  recoveryBandwidth: number; // 0..4 (higher means more buffer)
  informationCompleteness: number; // 0..4 (higher means more complete)
  biasRisk: number; // 0..4
  secondOption: number; // 0..4 (higher means Plan B exists)
};

function clamp01(x: number) {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}
function n4(x: number) {
  const v = Number(x);
  if (!Number.isFinite(v)) return 0;
  return clamp01(v / 4);
}

// 把“风险向”统一成 0..1（越大越危险）
function riskUp(x: number) {
  return n4(x);
}
// 把“保护向”统一成 0..1（越大越保护）→ 转成风险用 (1 - protect)
function protectUp(x: number) {
  return n4(x);
}

export type IRM08Output = {
  omega: number; // 0..1
  lockInRisk: number; // 0..1
  freedomDecay: number; // 0..1
  actionMode: "normal" | "deliberation" | "exit-ready";
  reasons: string[];
};

export function computeIRM08(input: { scale: Scale; answers: IRM08Answers }): IRM08Output {
  const { scale, answers } = input;

  // ---- Core risk terms (0..1) ----
  const urgency = riskUp(answers.urgency);
  const exitCost = riskUp(answers.exitCost);
  const coupling = riskUp(answers.coupling);
  const identityLock = riskUp(answers.identityLock);
  const escalation = riskUp(answers.commitmentEscalation);
  const bias = riskUp(answers.biasRisk);

  // protective terms (0..1)
  const reversible = protectUp(answers.reversibility);
  const recovery = protectUp(answers.recoveryBandwidth);
  const info = protectUp(answers.informationCompleteness);
  const planB = protectUp(answers.secondOption);

  // scale sensitivity (macro punishes risk more)
  const scaleAmp = scale === "micro" ? 1.0 : scale === "meso" ? 1.12 : 1.28;

  // Lock-in risk: exitCost/coupling/identity/escalation + urgency
  const lockInRisk = clamp01(
    scaleAmp *
      (0.18 * urgency +
        0.18 * exitCost +
        0.18 * coupling +
        0.14 * identityLock +
        0.14 * escalation +
        0.18 * bias)
  );

  // Freedom decay: urgency + escalation + coupling + low recovery
  const freedomDecay = clamp01(
    scaleAmp * (0.22 * urgency + 0.18 * escalation + 0.18 * coupling + 0.22 * (1 - recovery) + 0.20 * bias)
  );

  // Omega (future freedom): reversible + recovery + info + planB minus risks
  const omega = clamp01(
    0.30 * reversible +
      0.22 * recovery +
      0.18 * info +
      0.18 * planB +
      0.12 * (1 - lockInRisk)
  );

  // Action mode
  let actionMode: IRM08Output["actionMode"] = "normal";
  if (lockInRisk >= 0.72 || freedomDecay >= 0.72) actionMode = "deliberation";
  if (lockInRisk >= 0.82 && omega <= 0.35) actionMode = "exit-ready";

  // Reasons (debuggable)
  const reasons: string[] = [];
  if (urgency >= 0.75) reasons.push("urgency:high");
  if (exitCost >= 0.75) reasons.push("exitCost:high");
  if (coupling >= 0.75) reasons.push("coupling:high");
  if (identityLock >= 0.75) reasons.push("identityLock:high");
  if (escalation >= 0.75) reasons.push("commitmentEscalation:high");
  if (bias >= 0.75) reasons.push("biasRisk:high");
  if (reversible <= 0.35) reasons.push("reversibility:low");
  if (recovery <= 0.35) reasons.push("recoveryBandwidth:low");
  if (info <= 0.35) reasons.push("information:low");
  if (planB <= 0.35) reasons.push("planB:weak");

  return { omega, lockInRisk, freedomDecay, actionMode, reasons };
}

