import { clamp01, clamp10, clamp100 } from "./payloadSchemas";

export function to01From10(value: number): number {
  return clamp01(value / 10);
}

export function to01From100(value: number): number {
  return clamp01(value / 100);
}

export function to10From01(value: number): number {
  return clamp10(value * 10);
}

export function to100From01(value: number): number {
  return clamp100(value * 100);
}

export function to100From10(value: number): number {
  return clamp100(value * 10);
}

export function to10From100(value: number): number {
  return clamp10(value / 10);
}
