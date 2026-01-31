import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json({
      version: "alpha",
      message: "Alpha 是实验性版本，功能随时可能调整",
      features: ["AI 智能镜像优化", "实时同步", "基础 CDN 加速"],
    });
  }

  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

