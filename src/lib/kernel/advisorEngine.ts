export function computeAdvisorEmergence(s: CockpitState) {

  const gi = s.genInvest;
  if (!gi) return 0;

  const muS = gi.muSustain ?? 0;
  const omega = gi.omega ?? 1;
  const kernel = (gi.alloc?.kernel ?? 0) / 100;
  const presence = gi.presenceActive ? 1 : 0;

  const drift = estimateDrift(s); // history slope

  const x =
      0.35 * muS +
      0.30 * (1 - omega) +
      0.20 * (1 - kernel) +
      0.15 * drift -
      0.25 * presence;

  return sigmoid(x);
}

function sigmoid(x:number){
  return 1/(1+Math.exp(-6*(x-0.5)));
}

