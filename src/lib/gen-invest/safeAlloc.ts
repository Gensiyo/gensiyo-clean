// src/lib/gen-invest/safeAlloc.ts
export function safeAlloc(a: any) {
  const world = Number(a?.world);
  const motion = Number(a?.motion);
  const kernel = Number(a?.kernel);
  return {
    world: Number.isFinite(world) ? world : 0,
    motion: Number.isFinite(motion) ? motion : 0,
    kernel: Number.isFinite(kernel) ? kernel : 0,
  };
}

