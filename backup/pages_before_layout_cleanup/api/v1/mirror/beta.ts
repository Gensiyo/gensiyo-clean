import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';
import { getAssessment, submitAssessment } from '@/server/services/mirror.service';

const submitSchema = z.object({
  answers: z.array(z.object({
    id: z.string(),
    value: z.number().int().min(1).max(5),
  })).min(1),
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const data = await getAssessment({ variant: 'Beta' });
    return res.status(200).json({ ok: true, data });
  }

  if (req.method === 'POST') {
    const parsed = submitSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: 'INVALID_PAYLOAD' });
    }
    const result = await submitAssessment(parsed.data.answers);
    return res.status(200).json({ ok: true, result });
  }

  res.setHeader('Allow', 'GET, POST');
  res.status(405).json({ ok: false, error: 'METHOD_NOT_ALLOWED' });
}
