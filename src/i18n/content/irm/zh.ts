import type { IRM09TemplateContentMap } from "@/lib/gen-invest/irm09TemplateI18n";

export const irmZh: IRM09TemplateContentMap = {
  "career-decision": {
    title: "职业决策",
    summary:
      "评估一次职业选择如何影响未来自由度、锁定风险与脆弱性。",
    primaryVariables: {
      timeHorizon: {
        label: "时间跨度",
        hint: "这项选择将在多长时间内影响你的路径。",
      },
      reversibility: {
        label: "可逆性",
        hint: "未来是否容易回退或退出。",
      },
      dependency: {
        label: "路径依赖",
        hint: "未来选项有多大程度依赖这次选择。",
      },
      skillTransferability: {
        label: "能力可迁移性",
        hint: "由此获得的能力能否迁移到别处。",
      },
      resourceCommitment: {
        label: "资源投入",
        hint: "需要投入多少时间、金钱或精力。",
      },
      identityCommitment: {
        label: "身份承诺",
        hint: "这项选择会多大程度绑定你的自我认同。",
      },
      environmentalUncertainty: {
        label: "环境不确定性",
        hint: "外部环境有多不稳定。",
      },
    },
  },
};

