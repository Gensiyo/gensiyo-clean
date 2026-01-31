// src/pages/api/mirror/assessment.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import {
  AssessmentQuerySchema,
  AssessmentItemSchema,
  AssessmentResponseSchema,
  MirrorVersion,
} from "@/lib/types/mirror";
import { getRegistry } from "@/lib/api/openapi";

// ---- OpenAPI 注册（只执行一次） ----
const registry = getRegistry();

registry.registerPath({
  method: "get",
  path: "/mirror/assessment",
  summary: "Get assessment items by version",
  request: {
    query: AssessmentQuerySchema,
  },
  responses: {
    200: {
      description: "Assessment items",
      content: {
        "application/json": {
          schema: AssessmentResponseSchema,
        },
      },
    },
    400: { description: "Bad request" },
  },
});

// ---- 实际处理 ----
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).end();

  const parsed = AssessmentQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { version } = parsed.data;

  // 简单 mock：随版本返回不同数量/类型
  const common = [
    {
      id: "q1",
      type: "scale",
      prompt: "I plan my tasks before taking action.",
      scale: { min: 1, max: 5, labels: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
    },
    {
      id: "q2",
      type: "single",
      prompt: "When facing a new challenge, I usually...",
      options: ["Jump in", "Ask for help", "Research first", "Delay it"],
    },
  ];

  const advanced = [
    {
      id: "q3",
      type: "multi",
      prompt: "Select signals you review in a decision:",
      options: ["First-order effects", "Second-order effects", "Risks", "Assumptions", "Stakeholders"],
    },
    {
      id: "q4",
      type: "text",
      prompt: "Describe a recent decision and how you evaluated alternatives.",
    },
  ];

  const items: z.infer<typeof AssessmentItemSchema>[] =
    version.startsWith("enterprise") || version.startsWith("pro")
      ? [...common, ...advanced]
      : common;

  const recommendedTimeSec =
    version === "alpha" ? 180 : version === "beta" ? 300 : version.startsWith("pro") ? 420 : 600;

  return res.status(200).json({
    version,
    items,
    meta: {
      count: items.length,
      recommendedTimeSec,
    },
  });
}

