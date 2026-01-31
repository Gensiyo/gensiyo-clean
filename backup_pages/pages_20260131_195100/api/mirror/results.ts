// src/pages/api/mirror/results.ts
import type { NextApiRequest, NextApiResponse } from "next";
import {
  ResultsPostBodySchema,
  ResultsResponseSchema,
} from "@/lib/types/mirror";
import { getRegistry } from "@/lib/api/openapi";

const registry = getRegistry();

registry.registerPath({
  method: "post",
  path: "/mirror/results",
  summary: "Submit answers/training and get a scored report",
  request: {
    body: {
      content: {
        "application/json": { schema: ResultsPostBodySchema },
      },
    },
  },
  responses: {
    200: {
      description: "Scored report",
      content: { "application/json": { schema: ResultsResponseSchema } },
    },
    400: { description: "Bad request" },
  },
});

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const parsed = ResultsPostBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { userId, version } = parsed.data;

  // mock 计分：不同版本给不同权重
  const base = version === "alpha" ? 60 : version === "beta" ? 70 : version.startsWith("pro") ? 78 : 85;

  const scores = {
    logic: base + 2,
    verbal: base - 1,
    pattern: base + 4,
    reflection: base + 6,
    risk: base - 3,
  };
  const total = Math.round(
    (scores.logic + scores.verbal + scores.pattern + scores.reflection + scores.risk) / 5,
  );

  const level =
    total < 70 ? "starter" : total < 85 ? "intermediate" : "advanced" as const;

  const advice =
    level === "starter"
      ? [
          "坚持短时高频训练（5–10 分钟/天）。",
          "刻意写下假设与证据，减少‘感觉对’的判断。",
        ]
      : level === "intermediate"
      ? [
          "把反思写成标准流程：计划—监控—评估—调整。",
          "增加二阶效应与风险映射的练习频率。",
        ]
      : [
          "引导团队一起做决策回顾（postmortem / pre-mortem）。",
          "维护认知地图与知识图谱，沉淀可复用资产。",
        ];

  return res.status(200).json({
    version,
    userId,
    total,
    scores,
    level,
    advice,
    createdAt: new Date().toISOString(),
  });
}

