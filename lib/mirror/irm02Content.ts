// src/lib/mirror/irm02Content.ts
import type { Lang } from "@/lib/lang";

export type IRM02Factor =
  | "tempo"
  | "narrative"
  | "noise"
  | "social_pressure"
  | "urgency"
  | "framing";

export type IRM02Level = "micro" | "meso" | "macro";

export const mirrorIRM02Content: Record<Lang, {
  title: string;
  subtitle: string;
  start: string;
  submit: string;
  selectLevel: string;
  levels: Record<IRM02Level, { name: string; desc: string; examples: string }>;
  primaryFactor: string;
  distortionLevel: string;
  questions: { complexity: string; pressure: string; uncertainty: string };
  descriptions: { complexity: string; pressure: string; uncertainty: string };
  factors: Record<IRM02Factor, { name: string; reason: string }>;
  riskLevels: { low: string; medium: string; high: string; critical: string };
}> = {
  zh: {
    title: "IRM-02 — 决策环境",
    subtitle: "检查外部扭曲度（Σ）",
    start: "开始检测",
    submit: "查看结果",
    selectLevel: "选择决策层级",
    levels: {
      micro: { name: "Micro - 个人层面", desc: "可修正，影响范围小", examples: "例：养宠物、换工作、学习新技能" },
      meso: { name: "Meso - 组织/关系层面", desc: "难撤回，影响他人", examples: "例：创业、合伙、团队重组、结婚" },
      macro: { name: "Macro - 系统/制度层面", desc: "不可逆，系统性影响", examples: "例：政策制定、重大投资、战略转型" },
    },
    primaryFactor: "主导扭曲因素",
    distortionLevel: "扭曲程度",
    questions: {
      complexity: "环境有多复杂？信息量、利益相关方、系统层级都在增加。",
      pressure: "外部压力有多强？来自时间、他人期待或竞争环境的压迫感。",
      uncertainty: "不确定性有多高？结果不可预测，信息不完整。",
    },
    descriptions: {
      complexity: "评估你所面临的决策环境的复杂程度。",
      pressure: "评估你感受到的来自外部的压力强度。",
      uncertainty: "评估结果和信息的不确定程度。",
    },
    factors: {
      tempo: { name: "外部节奏压力", reason: "外部节奏加速可能压缩你的反思空间。" },
      narrative: { name: "叙事影响", reason: "主导叙事可能让你过度认同某个框架。" },
      noise: { name: "信息噪声", reason: "过多信息可能干扰对关键信号的判断。" },
      social_pressure: { name: "社会压力", reason: "他人的期待和压力可能扭曲你的判断。" },
      urgency: { name: "人为紧迫感", reason: "被制造出的紧迫感会压缩决策的反思时间。" },
      framing: { name: "框架偏差", reason: "问题的呈现方式可能已经预设了答案范围。" },
    },
    riskLevels: {
      low: "低扭曲 - 环境相对清晰",
      medium: "中等扭曲 - 需要注意外部干扰",
      high: "高扭曲 - 建议先降低噪声再决策",
      critical: "极高扭曲 - 强制暂停，重建判断基础",
    },
  },
  en: {
    title: "IRM-02 — Decision Environment",
    subtitle: "Check external distortion",
    start: "Start Check",
    submit: "See Result",
    selectLevel: "Select Decision Level",
    levels: {
      micro: { name: "Micro - Personal", desc: "Reversible, small impact", examples: "e.g., pet, job change, learning" },
      meso: { name: "Meso - Organizational", desc: "Hard to reverse, affects others", examples: "e.g., startup, partnership, restructuring" },
      macro: { name: "Macro - Systemic", desc: "Irreversible, systemic impact", examples: "e.g., policy, major investment, transformation" },
    },
    primaryFactor: "Primary Distortion Factor",
    distortionLevel: "Distortion Level",
    questions: {
      complexity: "How complex is the environment?",
      pressure: "How strong is external pressure?",
      uncertainty: "How high is uncertainty?",
    },
    descriptions: {
      complexity: "Rate the complexity of the decision environment.",
      pressure: "Rate the strength of external pressure.",
      uncertainty: "Rate the degree of uncertainty.",
    },
    factors: {
      tempo: { name: "External Tempo Pressure", reason: "Accelerating tempo compresses reflection space." },
      narrative: { name: "Narrative Influence", reason: "Dominant narratives cause over-identification with a framework." },
      noise: { name: "Information Noise", reason: "Excessive information interferes with key signal judgement." },
      social_pressure: { name: "Social Pressure", reason: "Others expectations distort judgement." },
      urgency: { name: "Manufactured Urgency", reason: "Artificial urgency compresses reflection time." },
      framing: { name: "Framing Bias", reason: "Problem presentation constrains solution space." },
    },
    riskLevels: {
      low: "Low distortion",
      medium: "Moderate distortion",
      high: "High distortion",
      critical: "Critical distortion",
    },
  },
  de: {
    title: "IRM-02 — Entscheidungsumgebung",
    subtitle: "Externe Verzerrung prüfen",
    start: "Check starten",
    submit: "Ergebnis ansehen",
    selectLevel: "Ebene wählen",
    levels: {
      micro: { name: "Micro - Persönlich", desc: "Korrigierbar, kleine Wirkung", examples: "z.B. Haustier, Jobwechsel, Lernen" },
      meso: { name: "Meso - Organisatorisch", desc: "Schwer rückgängig, betrifft andere", examples: "z.B. Gründung, Partnerschaft, Umstrukturierung" },
      macro: { name: "Macro - Systemisch", desc: "Irreversibel, systemische Wirkung", examples: "z.B. Politik, Investition, Transformation" },
    },
    primaryFactor: "Primärer Verzerrungsfaktor",
    distortionLevel: "Verzerrungsgrad",
    questions: {
      complexity: "Wie komplex ist das Umfeld?",
      pressure: "Wie stark ist der externe Druck?",
      uncertainty: "Wie hoch ist die Unsicherheit?",
    },
    descriptions: {
      complexity: "Bewerten Sie die Komplexität des Entscheidungsumfelds.",
      pressure: "Bewerten Sie die Stärke des externen Drucks.",
      uncertainty: "Bewerten Sie den Grad der Unsicherheit.",
    },
    factors: {
      tempo: { name: "Externes Tempo-Druck", reason: "Beschleunigendes Tempo engt den Reflexionsraum ein." },
      narrative: { name: "Narrativer Einfluss", reason: "Dominante Narrative führen zu Überidentifikation." },
      noise: { name: "Informationsrauschen", reason: "Zu viele Informationen beeinträchtigen das Urteil." },
      social_pressure: { name: "Sozialer Druck", reason: "Erwartungen anderer verzerren das Urteil." },
      urgency: { name: "Künstliche Dringlichkeit", reason: "Künstliche Dringlichkeit verkürzt die Reflexionszeit." },
      framing: { name: "Rahmungsverzerrung", reason: "Problemdarstellung schränkt den Lösungsraum ein." },
    },
    riskLevels: {
      low: "Geringe Verzerrung",
      medium: "Mäßige Verzerrung",
      high: "Hohe Verzerrung",
      critical: "Kritische Verzerrung",
    },
  },
};
