// src/lib/alphaStorage.ts
const KEY = "mirror.alpha.result.v1";

export type AlphaResult = {
  answers: Record<number, string>; // {questionId: chosenOption}
  score: number;
  total: number;
  accuracy: number; // 0~100
  submittedAt: string; // ISO
};

export function saveAlphaResult(r: AlphaResult) {
  try {
    localStorage.setItem(KEY, JSON.stringify(r));
  } catch {}
}

export function loadAlphaResult(): AlphaResult | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AlphaResult) : null;
  } catch {
    return null;
  }
}

export function clearAlphaResult() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}

