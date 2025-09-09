type Question = { id: string; text: string };
type Answer = { id: string; value: number };

const questionBank: Record<'alpha'|'beta'|'pro'|'enterprise', Question[]> = {
  alpha: [
    { id: 'q1', text: 'I decide fast under time pressure.' },
    { id: 'q2', text: 'I validate assumptions before acting.' },
    // ... 共 10 题
  ],
  beta: [
    { id: 'q1', text: 'I track my cognitive performance over time.' },
    // ... 可以扩展 20+ 题
  ],
  pro: [
    { id: 'q1', text: 'I combine qualitative and quantitative reasoning.' },
    // ... 专业版题库
  ],
  enterprise: [
    { id: 'q1', text: 'Our team aligns cognitive strategies with governance.' },
    // ... 企业版题库
  ],
};

export async function getAssessment({ variant }: { variant: 'alpha' | 'beta' | 'pro' | 'enterprise' }) {
  return { id: `mirror-${variant}`, questions: questionBank[variant] };
}

export async function submitAssessment(answers: Answer[]) {
  const avg = answers.reduce((s, a) => s + a.value, 0) / answers.length;
  const score = Math.round(avg * 20); // 1–5 → 20–100
  const level = score >= 80 ? 'high' : score >= 60 ? 'medium' : 'low';
  return {
    score,
    level,
    tips:
      level === 'high'
        ? 'Great! Scale strengths across domains.'
        : level === 'medium'
        ? 'Solid baseline. Focus on 1–2 weak spots.'
        : 'Start with reflection loops and assumption checks.',
  };
}

// —— 你现有的导出里，补充一个评分函数 —— //
export const mirrorProService = {
  getAssessment() {
    // 你的题库…
    return {
      version: 'pro',
      questions: [
        { id: 1, text: '…', options: ['A','B','C'], answer: 'B' },
        // …
      ],
    };
  },

  score(answers: Record<number, string>) {
    const { questions } = this.getAssessment();
    let score = 0;
    const correctIds: number[] = [];

    for (const q of questions) {
      const ans = answers[q.id];
      if (ans && ans === q.answer) {
        score++;
        correctIds.push(q.id);
      }
    }
    return {
      score,
      total: questions.length,
      summary: `你答对了 ${score} / ${questions.length} 题`,
      correctIds, // ★ 关键
    };
  },
};

