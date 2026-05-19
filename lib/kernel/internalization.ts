export function computeInternalization(profile) {

  const proactivePause = profile.selfPauseRate;
  const recovery = profile.muRecoverySpeed;
  const omegaStable = profile.omegaVariance < 0.15 ? 1 : 0.5;
  const advisorDependence = profile.advisorTriggerRate;

  const I =
      0.35 * proactivePause +
      0.30 * recovery +
      0.25 * omegaStable -
      0.30 * advisorDependence;

  return clamp01(I);
}

