// GET /api/report?id=xxx
// 根据 reportId 返回报告（示例：伪造或从 DB 读取）

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id } = req.query || {};
  if (!id) return res.status(400).json({ error: "Missing id" });

  // 演示：伪造一个报告（实际应从数据库查询）
  const demo = {
    reportId: String(id),
    profile: { name: "Demo User", age: 28 },
    scores: { focus: 4, planning: 4, reflection: 5 },
    level: "A",
    advice: [
      "保持每日反思 3-5 分钟，记录关键洞察。",
      "使用番茄钟维持专注，避免多任务切换。",
    ],
    createdAt: new Date().toISOString(),
  };

  return res.status(200).json(demo);
}

