// src/pages/api/mirror/training.ts
import type { NextApiRequest, NextApiResponse } from "next";
import {
  TrainingCreateBodySchema,
  TrainingCreateResponseSchema,
  TrainingTaskSchema,
} from "@/lib/types/mirror";
import { getRegistry } from "@/lib/api/openapi";

const registry = getRegistry();

registry.registerPath({
  method: "post",
  path: "/mirror/training",
  summary: "Create a daily micro-training pack",
  request: {
    body: {
      content: {
        "application/json": { schema: TrainingCreateBodySchema },
      },
    },
  },
  responses: {
    200: {
      description: "Generated training tasks",
      content: { "application/json": { schema: TrainingCreateResponseSchema } },
    },
    400: { description: "Bad request" },
  },
});

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const parsed = TrainingCreateBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { version } = parsed.data;

  // 简易任务模板
  const baseTasks = [
    {
      id: "t1",
      title: "Plan (2 min)",
      description: "Write one specific goal for today and how you’ll know it’s done.",
      checklist: ["One-sentence goal", "Success criteria"],
    },
    {
      id: "t2",
      title: "Monitor (2 min)",
      description: "Set a 1-hour reminder to check progress.",
      checklist: ["Create reminder", "Prepare short note space"],
    },
    {
      id: "t3",
      title: "Reflect (3 min)",
      description: "At the end of day, write 2 sentences: what worked, what to adjust tomorrow.",
      checklist: ["What worked", "What to adjust"],
    },
  ];

  const proTips = [
    "Use second-order thinking: what happens after the first outcome?",
    "Write assumptions explicitly and test the riskiest first.",
  ];

  const tasks =
    version.startsWith("pro") || version.startsWith("enterprise")
      ? baseTasks.map((t, i) => ({
          ...t,
          id: `${t.id}-${i + 1}`,
          tips: proTips,
        }))
      : baseTasks;

  return res.status(200).json({
    version,
    tasks,
    meta: { suggestedDailyMins: version === "alpha" ? 5 : version === "beta" ? 8 : 12 },
  });
}

