// src/pages/api/v1/mirror/alpha.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json({
      version: 'alpha',
      questions: [
        { id: 1, text: 'Which number comes next: 2, 4, 6, ?', options: ['7', '8', '9'], answer: '8' },
        { id: 2, text: 'What is the opposite of “abstract”?', options: ['concrete', 'complex', 'simple'], answer: 'concrete' },
        { id: 3, text: 'Which shape has 3 sides?', options: ['Square', 'Triangle', 'Circle'], answer: 'Triangle' },
        { id: 4, text: 'Sun rises in the ...?', options: ['North', 'East', 'West'], answer: 'East' },
        { id: 5, text: 'What is 5 × 6?', options: ['11', '30', '60'], answer: '30' },
        { id: 6, text: 'Fill in: Water is to Thirst as Food is to ...?', options: ['Hunger', 'Sleep', 'Play'], answer: 'Hunger' },
        { id: 7, text: 'If all cats are animals, and some animals are dogs, are all cats dogs?', options: ['Yes', 'No'], answer: 'No' },
        { id: 8, text: 'What comes after Monday?', options: ['Sunday', 'Tuesday', 'Friday'], answer: 'Tuesday' },
        { id: 9, text: 'Which is heavier: 1kg of feathers or 1kg of steel?', options: ['Feathers', 'Steel', 'Equal'], answer: 'Equal' },
        { id: 10, text: 'Opposite of “expand”?', options: ['Contract', 'Extend', 'Enlarge'], answer: 'Contract' },
      ],
    });
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

