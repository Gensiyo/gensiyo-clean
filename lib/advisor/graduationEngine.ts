export function checkGraduation(input: {
  advisorSilentCycles: number;
  stabilizingCycles: number;
  avgCoherence: number;
  omegaVariance: number;
}) {

  const advisorOK = input.advisorSilentCycles >= 6;
  const trajectoryOK = input.stabilizingCycles >= 5;
  const coherenceOK = input.avgCoherence >= 0.65;
  const omegaStable = input.omegaVariance < 0.08;

  return advisorOK && trajectoryOK && coherenceOK && omegaStable;
}

