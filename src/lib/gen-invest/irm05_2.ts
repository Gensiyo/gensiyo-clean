export type IRM05_2_Input = {
  irreversibility: number; // I (0..1)
  backup: number;          // B (0..1)
  cognitiveGravity: number; // CG (0..1)

  exitDefined: boolean;
  reversibleSteps: number; // 0..5
  resourceBuffer: number;  // 0..1
};

export type IRM05_2_Result = {
  exitReadiness: number;
  reversibilityCost: number;
  timeToDamage: number;
  band: "safe" | "fragile" | "critical";
  advice: string[];
};

function clamp01(x:number){
  return Math.max(0, Math.min(1, x));
}

export function computeIRM05_2(
  input: IRM05_2_Input
): IRM05_2_Result {

  const I = clamp01(input.irreversibility);
  const B = clamp01(input.backup);
  const CG = clamp01(input.cognitiveGravity);

  const stepFactor = clamp01(input.reversibleSteps / 5);
  const exitBonus = input.exitDefined ? 0.2 : 0;

  // Exit readiness
  const exitReadiness =
    clamp01(
      B * 0.4 +
      stepFactor * 0.3 +
      input.resourceBuffer * 0.3 +
      exitBonus
    );

  // Cost of reversing
  const reversibilityCost =
    clamp01(I * 0.6 + CG * 0.4 - exitReadiness * 0.5);

  // Time before damage locks in
  const timeToDamage =
    clamp01((1 - I) * 0.5 + exitReadiness * 0.5);

  let band: IRM05_2_Result["band"] = "safe";

  if (exitReadiness < 0.4) band = "critical";
  else if (exitReadiness < 0.65) band = "fragile";

  const advice:string[] = [];

  if (!input.exitDefined)
    advice.push("Define exit condition before commitment.");

  if (stepFactor < 0.4)
    advice.push("Break decision into reversible phases.");

  if (input.resourceBuffer < 0.3)
    advice.push("Increase buffer before proceeding.");

  if (CG > 0.7)
    advice.push("High cognitive lock-in detected.");

  return {
    exitReadiness,
    reversibilityCost,
    timeToDamage,
    band,
    advice
  };
}

