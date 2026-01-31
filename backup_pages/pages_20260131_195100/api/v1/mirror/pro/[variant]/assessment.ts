// src/pages/api/v1/mirror/pro/[variant]/assessment.ts
import type { NextApiRequest, NextApiResponse } from "next";

type AssessmentResponse = {
  reportId: string;
  variant: string;
  level: string;
  message: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<AssessmentResponse | { error: string }>
) {
  const { variant } = req.query; // "basic" | "professional" | "premium"

  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!variant || typeof variant !== "string") {
    return res.status(400).json({ error: "Missing or invalid variant" });
  }

  // 模拟不同版本的逻辑
  let level = "C";
  let message = "";

  switch (variant) {
    case "basic":
      level = "B";
      message = "基础版：适合个体进阶 / 小团队。";
      break;
    case "professional":
      level = "A";
      message = "专业版：适合成长型团队，包含更多协作工具。";
      break;
    case "premium":
      level = "S";
      message = "高阶版：适合部门级 / 大型组织，支持深度分析。";
      break;
    default:
      return res.status(400).json({ error: "Unknown variant" });
  }

  const reportId = `${variant}_${Date.now().toString(36)}`;

  return res.status(200).json({
    reportId,
    variant,
    level,
    message,
  });
}

