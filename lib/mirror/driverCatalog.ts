// src/lib/mirror/driverCatalog.ts

import type { MirrorQuestion } from "./driverTypes";

export const MIRROR_QUESTIONS: MirrorQuestion[] = [
  {
    id: "q_urgency_01",
    prompt: "When I face an important decision, I feel pressure to decide quickly.",
    promptZh: "面对重要决策时，我会感到必须尽快决定。",
    driverWeights: { urgencyBias: 1.0 },
  },
  {
    id: "q_urgency_02",
    prompt: "Waiting often feels more painful than making an imperfect decision.",
    promptZh: "等待常常比做出一个不完美决定更让我难受。",
    driverWeights: { urgencyBias: 0.9 },
  },
  {
    id: "q_urgency_03",
    prompt: "I worry that if I do not act now, I may miss a rare opportunity.",
    promptZh: "我会担心如果现在不行动，就会错过难得机会。",
    driverWeights: { urgencyBias: 1.0, narrativeInfluence: 0.2 },
  },

  {
    id: "q_narrative_01",
    prompt: "I am influenced by what a decision seems to represent socially.",
    promptZh: "一个决策在社会上“象征着什么”会影响我。",
    driverWeights: { narrativeInfluence: 1.0, externalValidation: 0.4 },
  },
  {
    id: "q_narrative_02",
    prompt: "I am often drawn to paths that fit a powerful story of success.",
    promptZh: "我常被那些符合强烈“成功叙事”的路径吸引。",
    driverWeights: { narrativeInfluence: 1.0 },
  },
  {
    id: "q_narrative_03",
    prompt: "I often ask whether a decision matches what people expect from me.",
    promptZh: "我常会想一个决定是否符合别人对我的期待。",
    driverWeights: { narrativeInfluence: 0.7, externalValidation: 0.7 },
  },

  {
    id: "q_risk_01",
    prompt: "I focus strongly on what could go wrong before I commit.",
    promptZh: "在投入之前，我会很强烈地关注可能出错的地方。",
    driverWeights: { riskSensitivity: 1.0 },
  },
  {
    id: "q_risk_02",
    prompt: "Potential losses feel more important to me than potential gains.",
    promptZh: "对我来说，潜在损失通常比潜在收益更重要。",
    driverWeights: { riskSensitivity: 1.0 },
  },
  {
    id: "q_risk_03",
    prompt: "I prefer paths that reduce uncertainty, even if they offer less upside.",
    promptZh: "即使上行空间较小，我也更偏好降低不确定性的路径。",
    driverWeights: { riskSensitivity: 0.9, controlOrientation: 0.3 },
  },

  {
    id: "q_control_01",
    prompt: "I prefer decisions that keep me in direct control of the next steps.",
    promptZh: "我更偏好那些让我能直接掌控下一步的决策。",
    driverWeights: { controlOrientation: 1.0 },
  },
  {
    id: "q_control_02",
    prompt: "I feel uneasy when my future depends too much on other people or systems.",
    promptZh: "当我的未来过度依赖他人或系统时，我会感到不安。",
    driverWeights: { controlOrientation: 1.0, riskSensitivity: 0.3 },
  },
  {
    id: "q_control_03",
    prompt: "I tend to trust paths where the mechanism feels understandable and manageable.",
    promptZh: "我更信任那些机制清楚、可管理的路径。",
    driverWeights: { controlOrientation: 0.9 },
  },

  {
    id: "q_identity_01",
    prompt: "Some decisions feel important because they shape who I believe I am.",
    promptZh: "有些决策之所以重要，是因为它们会塑造我是谁。",
    driverWeights: { identityCommitment: 1.0 },
  },
  {
    id: "q_identity_02",
    prompt: "Changing direction can feel like betraying a previous version of myself.",
    promptZh: "改变方向有时会让我觉得像是在背叛过去的自己。",
    driverWeights: { identityCommitment: 1.0 },
  },
  {
    id: "q_identity_03",
    prompt: "I often stay committed to a path because it has become part of my identity.",
    promptZh: "我常常继续坚持一条路径，因为它已经成了我身份的一部分。",
    driverWeights: { identityCommitment: 1.0 },
  },

  {
    id: "q_validation_01",
    prompt: "External recognition matters a lot when I evaluate a path.",
    promptZh: "在评估一条路径时，外部认可对我很重要。",
    driverWeights: { externalValidation: 1.0 },
  },
  {
    id: "q_validation_02",
    prompt: "I feel more confident in a choice if others see it as impressive or respectable.",
    promptZh: "如果别人觉得一个选择“很厉害”或“值得尊敬”，我会更有信心。",
    driverWeights: { externalValidation: 1.0, narrativeInfluence: 0.3 },
  },
  {
    id: "q_validation_03",
    prompt: "Part of my decision-making is shaped by how the choice will be perceived.",
    promptZh: "我的一部分决策会被“这个选择会被怎么看”所影响。",
    driverWeights: { externalValidation: 1.0 },
  },
];

