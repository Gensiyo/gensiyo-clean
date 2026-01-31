// src/pages/api/v1/training/progress.ts
import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";

// 可根据你的 NextAuth 配置做真实鉴权：
// import { getServerSession } from "next-auth";
// import { authOptions } from "../../auth/[...nextauth]";

type SavePayload = {
  date: string;                // e.g. "2025-09-13"
  answers: Record<string, any>; // { [taskId]: value }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // 鉴权（可选）
  // const session = await getServerSession(req, res, authOptions);
  // const userId = session?.user?.id ?? null;

  const userId = null; // 若尚未接入 NextAuth，这里先置空；接好后替换为真实 userId

  if (req.method === "POST") {
    try {
      const body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body) as SavePayload;

      if (!body?.date || !body?.answers) {
        return res.status(400).json({ error: "date & answers are required" });
      }

      // 规范化日期
      const taskDate = new Date(body.date);

      // 将数据保存到 TrainingProgress
      const saved = await prisma.trainingProgress.create({
        data: {
          userId: userId ?? "anonymous",
          taskDate,
          status: "completed",
          data: body.answers as any,
        },
      });

      return res.status(200).json({ ok: true, id: saved.id });
    } catch (err: any) {
      console.error("Save progress error:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  // 可选：GET 查看某日进度（调试）
  if (req.method === "GET") {
    try {
      const { date } = req.query;
      const targetDate = date ? new Date(String(date)) : undefined;

      const list = await prisma.trainingProgress.findMany({
        where: targetDate
          ? {
              taskDate: {
                gte: new Date(targetDate.toDateString()),
                lt: new Date(
                  new Date(targetDate.toDateString()).getTime() + 24 * 60 * 60 * 1000
                ),
              },
            }
          : undefined,
        orderBy: { createdAt: "desc" },
        take: 20,
      });

      return res.status(200).json({ items: list });
    } catch (err: any) {
      console.error("List progress error:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  return res.status(405).json({ error: "Method Not Allowed" });
}

