import type { NextApiRequest, NextApiResponse } from "next";

// GET 今日训练任务；POST 训练进度
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({
      date: new Date().toISOString().slice(0,10),
      tasks: [
        { id: "plan", title: "计划", type: "text" },
        { id: "monitor", title: "监控", type: "scale" },
        { id: "evaluate", title: "评估", type: "text" },
        { id: "adjust", title: "调节", type: "text" },
      ],
    });
  }
  if (req.method === "POST") {
    // TODO: 保存进度（未登录可 localStorage；登录可落库）
    return res.status(200).json({ ok: true });
  }
  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end("Method Not Allowed");
}

