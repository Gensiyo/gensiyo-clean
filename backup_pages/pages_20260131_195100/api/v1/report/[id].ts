import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id } = req.query;
  const reportId = Array.isArray(id) ? id[0] : id;

  if (!reportId) return res.status(400).json({ error: "Missing report id" });

  try {
    const report = await prisma.report.findUnique({
      where: { id: reportId },
    });

    if (!report) return res.status(404).json({ error: "Report not found" });

    return res.status(200).json({
      reportId: report.id,
      createdAt: report.createdAt,
      profile: report.profile,
      scores: report.scores,
      level: report.level,
      advice: report.advice,
    });
  } catch (e: any) {
    console.error("get report error:", e);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

