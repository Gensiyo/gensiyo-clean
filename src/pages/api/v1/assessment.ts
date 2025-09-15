import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    const { profile, scores, userEmail } = (req.body || {}) as {
      profile?: any;
      scores: Record<string, number>;
      userEmail?: string;
    };

    if (!scores) return res.status(400).json({ error: "Missing scores" });

    // 计算等级（示例逻辑：取五维平均）
    const dims = ["logic", "verbal", "pattern", "reflection", "risk"] as const;
    const avg =
      dims.reduce((s, k) => s + (Number(scores?.[k]) || 0), 0) / dims.length;

    const level = avg >= 84 ? "A" : avg >= 70 ? "B" : avg >= 56 ? "C" : "D";

    // 建议（示例）
    const advice: string[] = [];
    if ((scores?.reflection ?? 0) < 60) advice.push("建议增加每日 3–5 分钟反思时段。");
    if ((scores?.logic ?? 0) < 60) advice.push("复杂问题先拆解成子问题，再逐一分析。");
    if ((scores?.verbal ?? 0) < 60) advice.push("先梳理概念与定义，确保语义一致。");
    if ((scores?.pattern ?? 0) < 60) advice.push("多看图表与案例，练习模式识别。");
    if ((scores?.risk ?? 0) < 60) advice.push("预设两个应对方案，降低不确定性。");
    if (advice.length === 0) advice.push("保持稳定训练节奏，逐步提高挑战强度。");

    let userId: string | undefined = undefined;
    if (userEmail) {
      const user = await prisma.user.upsert({
        where: { email: userEmail },
        create: { email: userEmail },
        update: {},
        select: { id: true },
      });
      userId = user.id;
    }
const { userId, scores } = req.body;

  const avg =
    ((scores?.focus || 0) +
      (scores?.planning || 0) +
      (scores?.reflection || 0)) /
    3;
  const level = avg >= 4.2 ? "A" : avg >= 3.5 ? "B" : avg >= 2.8 ? "C" : "D";

  const advice = [];
  if ((scores?.reflection || 0) < 3) advice.push("增加每日反思时段（3-5 分钟）");
  if ((scores?.planning || 0) < 3) advice.push("任务开始前先写下两种解决路径");
  if ((scores?.focus || 0) < 3) advice.push("使用番茄钟进行 25 分钟专注训练");
  if (advice.length === 0) advice.push("保持稳定训练节奏，逐步提高挑战强度");

  const report = await prisma.report.create({
    data: {
      userId,
      scores,
      level,
      advice,
    },
  });

  return res.status(200).json(report);
}
    const report = await prisma.report.create({
      data: {
        userId,
        profile,
        scores,
        logic: Number(scores.logic) || 0,
        verbal: Number(scores.verbal) || 0,
        pattern: Number(scores.pattern) || 0,
        reflection: Number(scores.reflection) || 0,
        risk: Number(scores.risk) || 0,
        level,
        advice,
      },
    });

    return res.status(200).json({
      reportId: report.id,
      createdAt: report.createdAt,
      profile: report.profile,
      scores: report.scores,
      level: report.level,
      advice: report.advice,
    });
  } catch (e: any) {
    console.error("assessment error:", e);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

