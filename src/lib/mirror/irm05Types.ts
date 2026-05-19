// src/lib/mirror/irm05Types.ts

export type ReversibilityInput = {
  irreversibility: number;   // I  (0..1)
  backup: number;            // B  (0..1)
  gravity: number;           // CG (0..1)

  commitmentCost: number;    // sunk cost level
  timeLock: number;          // time commitment rigidity
  identityBinding: number;   // identity attachment
};

