import type { NextApiRequest, NextApiResponse } from "next";

// 模拟数据库里的 Beta 任务
const betaTasks = [
  { id: "reflection", title: "元认知反思", description: "找出今天的一次偏见" },
  { id: "planning", title: "思维规划", description: "写下两种解决路径" },
  { id: "monitoring", title: "认知监控", description: "执行时检查是否跑偏" },
  { id: "optimizing", title: "优化与总结", description: "写下一个改进策略" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({ version: "beta", tasks: betaTasks });
  }

  if (req.method === "POST") {
    // 这里可以保存任务完成情况，比如写数据库
    const { completed } = req.body;
    return res.status(200).json({ message: "进度已保存", completed });
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

