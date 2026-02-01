// src/server/services/learn.service.ts

export type LearnStage = 'alpha' | 'beta' | 'pro' | 'enterprise';

type LearnTask = {
  id: string;
  title: string;
  prompt: string;
  type: 'mcq' | 'short' | 'reflection';
  options?: string[];
};

export const LearnService = {
  // 概览信息（卡片）
  getOverview() {
    return [
      {
        key: 'alpha',
        title: 'Learn Alpha',
        subtitle: '入门：从测到学的过渡',
        brief: '把 Mirror 的洞察转成最小行动练习（Mini-Drills）。',
      },
      {
        key: 'beta',
        title: 'Learn Beta',
        subtitle: '系统训练：元认知循环',
        brief: '计划—监控—评估—调节，建立稳定的思维训练节奏。',
      },
      {
        key: 'pro',
        title: 'Learn Pro',
        subtitle: '专业深化：知识图谱 + 复盘',
        brief: '把知识图谱与任务编排联通，形成闭环与复盘。',
      },
      {
        key: 'enterprise',
        title: 'Learn Enterprise',
        subtitle: '组织级学习与治理',
        brief: '标准化课程、权限体系、合规、进阶报告。',
      },
    ];
  },

  // 每个阶段给一组占位任务
  getStageTasks(stage: LearnStage): LearnTask[] {
    const base: Record<LearnStage, LearnTask[]> = {
      alpha: [
        { id: 'a1', title: '把一个洞察转为行动', prompt: '从 Mirror 报告挑一条弱项，写下 1 个“今天可做”的行动。', type: 'short' },
        { id: 'a2', title: '最小练习（5 分钟）', prompt: '进行 5 分钟刻意练习，记录一条感受。', type: 'reflection' },
      ],
      beta: [
        { id: 'b1', title: '计划（P）', prompt: '为本周设定一个“思维优化”小目标。', type: 'short' },
        { id: 'b2', title: '监控（M）', prompt: '今天你在何时注意到认知偏差？', type: 'short' },
        { id: 'b3', title: '评估（E）', prompt: '今天的训练成效 1~5 分？', type: 'mcq', options: ['1','2','3','4','5'] },
        { id: 'b4', title: '调节（C）', prompt: '明天你要如何调整？', type: 'short' },
      ],
      pro: [
        { id: 'p1', title: '复盘模板', prompt: '按 目标→行动→结果→洞察 写一次复盘。', type: 'reflection' },
        { id: 'p2', title: '知识节点', prompt: '把一个关键知识点拆成 3 个子节点。', type: 'short' },
      ],
      enterprise: [
        { id: 'e1', title: '能力标准化', prompt: '起草你团队的“思维标准化条目” 1 条。', type: 'short' },
      ],
    };
    return base[stage];
  },

  // 占位：提交并返回一个简要结果
  submitStage(stage: LearnStage, payload: unknown) {
    return {
      stage,
      received: payload,
      score: Math.round(Math.random() * 100),
      message: '已收到，稍后在 Learn 仪表板可查看统计（占位）。',
    };
  },
};

