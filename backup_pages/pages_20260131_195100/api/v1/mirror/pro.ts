import type { NextApiRequest, NextApiResponse } from 'next';
import { mirrorProService } from '@/server/services/mirror.service';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const data = mirrorProService.getAssessment();
    // 注意不要把正确答案直接下发到前端（这里只发题干和选项）
    const safe = {
      version: data.version,
      questions: data.questions.map(q => ({ id: q.id, text: q.text, options: q.options })),
    };
    return res.status(200).json(safe);
  }

  if (req.method === 'POST') {
    const answers = (req.body?.answers ?? {}) as Record<number, string>;
    const result = mirrorProService.score(answers);
    // ★ 返回 correctIds
    return res.status(200).json(result);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).end('Method Not Allowed');
}

