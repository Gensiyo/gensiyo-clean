// src/pages/api/v1/mirror/beta.ts
import type { NextApiRequest, NextApiResponse } from "next";

const QUESTIONS = [
  { id: 1, text: "在系统思维任务中，你最先会做什么？", options: ["画结构图", "先看关键节点", "马上行动验证"], answer: "先看关键节点" },
  { id: 2, text: "预算骤减时，你更倾向？", options: ["砍范围", "调资源", "重构目标"], answer: "重构目标" },
  { id: 3, text: "多人协作分歧时，你会？", options: ["投票", "分轨并行", "定义准则/裁决机制"], answer: "定义准则/裁决机制" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({ version: "beta", questions: QUESTIONS });
  }

  if (req.method === "POST") {
    const { answers } = req.body as { answers: Record<number, string> };
    let score = 0;
    QUESTIONS.forEach(q => {
      if (answers?.[q.id] === q.answer) score += 1;
    });
    // 简单维度映射（示例）
    const dimensions = {
      分析: Math.round((score / QUESTIONS.length) * 100),
      战略: Math.round((score / QUESTIONS.length) * 100),
      系统: Math.round((score / QUESTIONS.length) * 100),
      适应: 50,
      协作: score === QUESTIONS.length ? 100 : 50,
    };
    return res.status(200).json({ version: "beta", score, total: QUESTIONS.length, dimensions });
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).end("Method Not Allowed");
}

