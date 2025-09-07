// src/data/mirrorAlpha.ts
export type Dimension = 'logic' | 'verbal' | 'pattern' | 'reflection' | 'risk';

export type Option = {
  key: string; // i18n key: "q1.a" ...
  weights: Partial<Record<Dimension, number>>;
};

export type Question = {
  id: string;       // "q1"..."q10"
  textKey: string;  // i18n key: "q1.text"
  options: Option[]; // 4 options
};

export const DIMENSIONS: Dimension[] = [
  'logic',
  'verbal',
  'pattern',
  'reflection',
  'risk',
];

// 10 题示例（权重 0~2），覆盖不同维度
export const QUESTIONS: Question[] = [
  { id: 'q1', textKey: 'q1.text', options: [
    { key: 'q1.a', weights: { logic: 2, pattern: 1 } },
    { key: 'q1.b', weights: { verbal: 2 } },
    { key: 'q1.c', weights: { reflection: 2 } },
    { key: 'q1.d', weights: { risk: 2 } },
  ]},
  { id: 'q2', textKey: 'q2.text', options: [
    { key: 'q2.a', weights: { logic: 2 } },
    { key: 'q2.b', weights: { pattern: 2 } },
    { key: 'q2.c', weights: { verbal: 2 } },
    { key: 'q2.d', weights: { reflection: 2 } },
  ]},
  { id: 'q3', textKey: 'q3.text', options: [
    { key: 'q3.a', weights: { risk: 2, logic: 1 } },
    { key: 'q3.b', weights: { reflection: 2 } },
    { key: 'q3.c', weights: { verbal: 2 } },
    { key: 'q3.d', weights: { pattern: 2 } },
  ]},
  { id: 'q4', textKey: 'q4.text', options: [
    { key: 'q4.a', weights: { logic: 2 } },
    { key: 'q4.b', weights: { reflection: 2 } },
    { key: 'q4.c', weights: { risk: 2 } },
    { key: 'q4.d', weights: { verbal: 2 } },
  ]},
  { id: 'q5', textKey: 'q5.text', options: [
    { key: 'q5.a', weights: { pattern: 2 } },
    { key: 'q5.b', weights: { logic: 2 } },
    { key: 'q5.c', weights: { verbal: 2 } },
    { key: 'q5.d', weights: { reflection: 2 } },
  ]},
  { id: 'q6', textKey: 'q6.text', options: [
    { key: 'q6.a', weights: { reflection: 2 } },
    { key: 'q6.b', weights: { risk: 2 } },
    { key: 'q6.c', weights: { logic: 2 } },
    { key: 'q6.d', weights: { pattern: 2 } },
  ]},
  { id: 'q7', textKey: 'q7.text', options: [
    { key: 'q7.a', weights: { verbal: 2 } },
    { key: 'q7.b', weights: { logic: 2 } },
    { key: 'q7.c', weights: { pattern: 2 } },
    { key: 'q7.d', weights: { risk: 2 } },
  ]},
  { id: 'q8', textKey: 'q8.text', options: [
    { key: 'q8.a', weights: { pattern: 2 } },
    { key: 'q8.b', weights: { verbal: 2 } },
    { key: 'q8.c', weights: { reflection: 2 } },
    { key: 'q8.d', weights: { logic: 2 } },
  ]},
  { id: 'q9', textKey: 'q9.text', options: [
    { key: 'q9.a', weights: { risk: 2 } },
    { key: 'q9.b', weights: { reflection: 2 } },
    { key: 'q9.c', weights: { logic: 2 } },
    { key: 'q9.d', weights: { verbal: 2 } },
  ]},
  { id: 'q10', textKey: 'q10.text', options: [
    { key: 'q10.a', weights: { logic: 1, pattern: 1 } },
    { key: 'q10.b', weights: { reflection: 2 } },
    { key: 'q10.c', weights: { risk: 2 } },
    { key: 'q10.d', weights: { verbal: 2 } },
  ]},
];

// 将 0~20 分映射到 0~100
export function normalizeScores(raw: Record<Dimension, number>) {
  const max = 20; // 10 题 × 每题最高 2 分
  const out: Record<Dimension, number> = { logic: 0, verbal: 0, pattern: 0, reflection: 0, risk: 0 };
  for (const d of DIMENSIONS) out[d] = Math.round(((raw[d] || 0) / max) * 100);
  return out;
}

