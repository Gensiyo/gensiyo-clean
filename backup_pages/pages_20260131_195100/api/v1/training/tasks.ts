// src/pages/api/v1/training/tasks.ts
import type { NextApiRequest, NextApiResponse } from "next";

type Task = {
  id: string;
  title: string;
  prompt: string;
  type: "single" | "text";
  options?: string[];
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  // 你可以根据 ?date=today 或用户画像去动态生成
  const tasks: Task[] = [
    {
      id: "awareness-1",
      title: "思维回放",
      prompt:
        "回顾今天你做过的一个小决策（例如：选择读书/运动/刷手机）。当时你是如何做出选择的？你有没有考虑过其他方案？",
      type: "text",
    },
    {
      id: "awareness-2",
      title: "偏好自检",
      prompt: "面对新信息，你更容易：",
      type: "single",
      options: ["先直觉判断", "先找证据", "寻求他人意见", "稍后再说"],
    },
    {
      id: "awareness-3",
      title: "盲点探测",
      prompt:
        "描述一个近期让你后悔的决定。现在回看，当时忽视了哪类信息或视角？",
      type: "text",
    },
  ];

  res.status(200).json({ date: "today", tasks });
}

