import type { NextApiRequest, NextApiResponse } from "next";
import { getReport } from "@/lib/reportStore";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const rid = (req.query.rid as string) || "";
  if (!rid) return res.status(400).json({ error: "Missing rid" });

  const report = getReport(rid);
  if (!report) return res.status(404).json({ error: "Report not found" });

  return res.status(200).json(report);
}

