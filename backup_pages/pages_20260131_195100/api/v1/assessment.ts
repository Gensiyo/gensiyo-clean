// src/pages/api/v1/assessment.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";
import prisma from "@/lib/prisma"; // 或：import { prisma } from "@/lib/prisma"

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  try {
    const { userId, answers } = req.body as {
      userId: string;
      answers: Record<string, any>;
    };

    if (!userId || !answers) {
      return res.status(400).json({ ok: false, error: "Missing userId or answers" });
    }

    // 👉 这里放你的评分/计算逻辑
    const score = 100; // demo

    // ✅ 这里是你报错行附近：确保在 try 里
    const report = await prisma.report.create({
      data: {
        userId,
        score,
        payload: answers, // 如果是 Json 字段
        createdAt: new Date(),
      },
    });

    return res.status(200).json({ ok: true, report });
  } catch (e: any) {
    console.error("assessment error:", e);
    return res.status(500).json({
      ok: false,
      error: e?.message ?? "Internal Server Error",
    });
  }
}

