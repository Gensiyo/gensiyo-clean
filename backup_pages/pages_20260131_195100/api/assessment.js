// POST /api/assessment
// 接收表单 -> 生成 reportId -> 返回基础报告数据（示例用内存/伪造）

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { profile, scores } = req.body || {};
  const reportId = `r_${Date.now().toString(36)}`;

  // 计算综合等级（示例规则）
  const avg =
    ((scores?.focus || 0) + (scores?.planning || 0) + (scores?.reflection || 0)) / 3;
  const level = avg >= 4.2 ? "A" : avg >= 3.5 ? "B" : avg >= 2.8 ? "C" : "D";

  // 给一点建议（示例）
  const advice = [];
  if ((scores?.reflection || 0) < 3) advice.push("建议增加每日反思时段（3-5 分钟）。");
  if ((scores?.planning || 0) < 3) advice.push("任务开始前先写下两种解决路径。");
  if ((scores?.focus || 0) < 3) advice.push("使用番茄钟进行 25 分钟专注训练。");
  if (advice.length === 0) advice.push("保持稳定训练节奏，逐步提高挑战强度。");

  const payload = {
    reportId,
    profile: profile || {},
    scores: scores || {},
    level,
    advice,
    createdAt: new Date().toISOString(),
  };

  // 实际项目里：写数据库，然后只返回 reportId
  return res.status(200).json(payload);
}
