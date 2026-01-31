// src/pages/api/v1/mirror/alpha.ts
import type { NextApiRequest, NextApiResponse } from "next";

type Question = {
  id: number | string;
  text: string;
  options: { id: string; text: string }[] | string[];
};

const QUESTIONS: Question[] = [
  { id: 1, text: "Which number comes next: 2, 4, 6, ?", options: ["7", "8", "9"] },
  { id: 2, text: "What is the opposite of “abstract”?", options: ["concrete", "complex", "simple"] },
  { id: 3, text: "Which shape has 3 sides?", options: ["Square", "Triangle", "Circle"] },
  { id: 4, text: "Sun rises in the ...?", options: ["North", "East", "West"] },
  { id: 5, text: "What is 5 × 6?", options: ["11", "30", "60"] },
  { id: 6, text: "Water is to Thirst as Food is to ...?", options: ["Hunger", "Sleep", "Play"] },
  { id: 7, text: "If all cats are animals, and some animals are dogs, are all cats dogs?", options: ["Yes", "No"] },
  { id: 8, text: "What comes after Monday?", options: ["Sunday", "Tuesday", "Friday"] },
  { id: 9, text: "Which is heavier: 1kg of feathers or 1kg of steel?", options: ["Feathers", "Steel", "Equal"] },
  { id: 10, text: "Opposite of “expand”?", options: ["Contract", "Extend", "Enlarge"] },
];

const ANSWER_KEY: Record<string | number, string> = {
  1: "8",
  2: "concrete",
  3: "Triangle",
  4: "East",
  5: "30",
  6: "Hunger",
  7: "No",
  8: "Tuesday",
  9: "Equal",
  10: "Contract",
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({
      version: "alpha",
      questions: QUESTIONS,
    });
  }

  if (req.method === "POST") {
    const { answers } = req.body || {};
    if (!answers || typeof answers !== "object") {
      return res.status(400).json({ ok: false, error: "Invalid payload" });
    }

    // simple scoring
    let score = 0;
    QUESTIONS.forEach((q) => {
      const a = answers[q.id as string];
      if (a != null && a === ANSWER_KEY[q.id]) score += 1;
    });

    return res.status(200).json({
      ok: true,
      total: QUESTIONS.length,
      score,
      accuracy: Math.round((score / QUESTIONS.length) * 100),
    });
  }

  // any other method -> 405
  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}

