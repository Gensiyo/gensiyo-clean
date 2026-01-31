// src/pages/api/v1/mirror/enterprise.ts
import type { NextApiRequest, NextApiResponse } from "next";

type Question = {
  id: number;
  text: string;
  options: string[];
  answer: string;
};

const QUESTIONS: Question[] = [
  { id: 1, text: "Enterprise cognition starts with…", options: ["Shared vision", "Ad hoc fixes", "Ignore strategy"], answer: "Shared vision" },
  { id: 2, text: "Governance resilience comes from…", options: ["Distributed trust", "Central bottleneck", "Luck"], answer: "Distributed trust" },
  { id: 3, text: "Alliance strategy requires…", options: ["Mutual incentives", "One-sided gains", "No negotiation"], answer: "Mutual incentives" },
  { id: 4, text: "System resilience improves by…", options: ["Redundancy", "Single point of failure", "Ignoring risk"], answer: "Redundancy" },
  { id: 5, text: "Knowledge ecosystems thrive with…", options: ["Openness", "Secrecy", "Rigid silos"], answer: "Openness" },
  { id: 6, text: "Enterprise innovation scales via…", options: ["Cross-domain learning", "Copy-only mode", "Ignore feedback"], answer: "Cross-domain learning" },
  { id: 7, text: "Collective intelligence emerges through…", options: ["Diversity + integration", "Uniformity only", "One leader"], answer: "Diversity + integration" },
  { id: 8, text: "Resilient decisions rely on…", options: ["Scenario stress tests", "One guess only", "Short-term view"], answer: "Scenario stress tests" },
  { id: 9, text: "Global collaboration requires…", options: ["Interoperability", "Isolation", "Closed systems"], answer: "Interoperability" },
  { id:10, text: "Long-term sustainability links to…", options: ["Adaptive governance", "No change", "One-time reform"], answer: "Adaptive governance" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({ version: "enterprise", questions: QUESTIONS });
  }

  if (req.method === "POST") {
    const { answers } = req.body as { answers: Record<number, string> | string[] };

    let score = 0;
    for (const q of QUESTIONS) {
      const given = Array.isArray(answers) ? answers[q.id - 1] : answers[q.id];
      if (given && String(given) === q.answer) score++;
    }

    const summary =
      score >= 8
        ? "Enterprise-level cognition achieved: governance, resilience, and alliances strong."
        : score >= 5
        ? "Promising. Develop redundancy, interoperability, and adaptive governance."
        : "Start small: build shared vision and feedback-based governance.";

    return res.status(200).json({ version: "enterprise", total: QUESTIONS.length, score, summary });
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ error: "Method Not Allowed" });
}

