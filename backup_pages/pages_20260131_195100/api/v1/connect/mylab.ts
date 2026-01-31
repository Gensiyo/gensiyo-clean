import type { NextApiRequest, NextApiResponse } from 'next';
import { ConnectService } from '@/server/services/connect.service';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json({ summary: ConnectService.getMyLabSummary() });
}

