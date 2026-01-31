import type { NextApiRequest, NextApiResponse } from 'next';
import { LearnService } from '@/server/services/learn.service';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    return res.status(200).json({ tasks: LearnService.getStageTasks('enterprise') });
  }
  if (req.method === 'POST') {
    return res.status(200).json(LearnService.submitStage('enterprise', req.body));
  }
  return res.status(405).end();
}

