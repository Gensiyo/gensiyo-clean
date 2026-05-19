// src/lib/gen-invest/cognitiveCapitalFlow.ts
export type Scale = "micro" | "meso" | "macro";

export type Allocation = { world: number; motion: number; kernel: number };

export type FlowInputs = {
  // stocks
  CS: number; // 0..1
  SC: number; // 0..1
  AO: number; // 0..1

  // from your climate / dashboard
  muNow: number; // 0..1
  muSustain: number; // 0..1
  scale?: Scale;
  alloc?: Allocation;

  // from IRM / self-check (later)
  urgency?: number; // 0..1
  identityLock?: number; // 0..1
  dependency?: number; // 0..1
  inertia?: number; // 0..1

  // from Learn/Sandbox (later)
  learn?: number; // 0..1
  sandbox?: number; // 0..1

  dt?: number; // days (default 1)
};

export type FlowState = {
  CS: number;
  SC: number;
  AO: number;
  Omega: number; // 0..1
  lockIn: number; // 0..1
  dCS: number;
  dSC: number;
  dAO: number;
  dOmega: number;
};

function clamp01(x: number) {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

function sigmoid(z: number) {
  const n = Number(z);
  if (!Number.isFinite(n)) return 0.5;
  return 1 / (1 + Math.exp(-n));
}

function n01(x: any, fallback = 0) {
  const v = Number(x);
  return clamp01(Number.isFinite(v) ? v : fallback);
}

function n100(x: any) {
  const v = Number(x);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(100, v));
}

/**
 * Cognitive Capital Flow Engine v1
 * - minimal, interpretable, debuggable
 * - can run even if alloc/self-check is missing
 */
export function stepCognitiveCapitalFlow(input: FlowInputs): FlowState {
  const dt = Number.isFinite(input.dt as any) ? Number(input.dt) : 1;

  const CS0 = clamp01(input.CS);
  const SC0 = clamp01(input.SC);
  const AO0 = clamp01(input.AO);

  const muNow = n01(input.muNow, 0.45);
  const muSustain = n01(input.muSustain, 0);

  const alloc = input.alloc ?? { world: 0, motion: 0, kernel: 0 };
  const world = n100((alloc as any).world);
  const motion = n100((alloc as any).motion);
  const kernel = n100((alloc as any).kernel);

  // coordination/complexity proxy (world high + sustained high)
  const cplx = clamp01((world / 100) * 0.6 + muSustain * 0.4);

  // IRM/self-check (defaults are safe)
  const urgency = n01(input.urgency, 0);
  const identityLock = n01(input.identityLock, 0);
  const dependency = n01(input.dependency, 0);
  const inertia = n01(input.inertia, 0);

  // learn/sandbox (defaults are safe)
  const learn = n01(input.learn, 0);
  const sandbox = n01(input.sandbox, 0);

  // Lock-in intensity (IB-57 style)
  const lockIn = sigmoid(
    2.2 * muNow +
      1.8 * inertia +
      1.6 * dependency +
      1.2 * identityLock -
      2.0 * SC0
  );

  // K as repair fuel (use kernel share if available; else use CS as fallback)
  const K = kernel > 0 ? clamp01(kernel / 100) : clamp01(CS0);

  // --- flows ---
  // dSC/dt: corrigibility grows with repair fuel + low mu, decays with mu + escalation factors
  const dSC =
    0.9 * K * (1 - muNow) * (1 - cplx) -
    0.8 * muNow * ((urgency + identityLock + dependency) / 3);

  // dAO/dt: optionality grows with learn*sandbox*CS, decays with lockIn*mu
  const dAO = 0.8 * learn * sandbox * CS0 - 0.7 * lockIn * muNow;

  // dCS/dt: stability grows with repair fuel + low mu, decays with noise (mu + urgency)
  const noise = clamp01(muNow * 0.6 + urgency * 0.4);
  const dCS = 0.6 * K * (1 - muNow) - 0.5 * noise;

  const CS = clamp01(CS0 + dCS * dt);
  const SC = clamp01(SC0 + dSC * dt);
  const AO = clamp01(AO0 + dAO * dt);

  // Ω: weight SC highest (future freedom)
  const Omega = clamp01(0.25 * CS + 0.5 * SC + 0.25 * AO);

  // dΩ approximation (per day)
  const Omega0 = clamp01(0.25 * CS0 + 0.5 * SC0 + 0.25 * AO0);
  const dOmega = (Omega - Omega0) / dt;

  return { CS, SC, AO, Omega, lockIn, dCS, dSC, dAO, dOmega };
}

