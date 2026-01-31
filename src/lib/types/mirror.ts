// src/lib/types/mirror.ts
import { z } from "zod";

/** 版本枚举（含 Pro / Enterprise 子级） */
export const MirrorVersion = z.enum([
  "alpha",
  "beta",
  "pro.basic",
  "pro.premium",
  "pro.professional",
  "enterprise.starter",
  "enterprise.advanced",
  "enterprise.elite",
]);
export type MirrorVersion = z.infer<typeof MirrorVersion>;

/** 通用 User Id */
export const UserId = z.string().min(1);

/** ========== assessment ========== */

/** 请求：获取题目 */
export const AssessmentQuerySchema = z.object({
  version: MirrorVersion,
  locale: z.string().default("en"),
});
export type AssessmentQuery = z.infer<typeof AssessmentQuerySchema>;

/** 返回：题目 */
export const AssessmentItemSchema = z.object({
  id: z.string(),
  type: z.enum(["single", "multi", "scale", "text"]).default("single"),
  prompt: z.string(),
  options: z.array(z.string()).optional(),
  scale: z
    .object({
      min: z.number().default(1),
      max: z.number().default(5),
      labels: z.array(z.string()).optional(),
    })
    .optional(),
});
export type AssessmentItem = z.infer<typeof AssessmentItemSchema>;

export const AssessmentResponseSchema = z.object({
  version: MirrorVersion,
  items: z.array(AssessmentItemSchema),
  meta: z.object({
    count: z.number(),
    recommendedTimeSec: z.number(),
  }),
});
export type AssessmentResponse = z.infer<typeof AssessmentResponseSchema>;

/** ========== training ========== */

/** 请求：创建训练任务 / 提交训练状态 */
export const TrainingCreateBodySchema = z.object({
  userId: UserId,
  version: MirrorVersion,
  goal: z.string().min(1).optional(),
  // 可选：上一次训练反馈或状态
  prev: z
    .object({
      completedAt: z.string().datetime().optional(),
      notes: z.string().optional(),
      score: z.number().min(0).max(100).optional(),
    })
    .optional(),
});
export type TrainingCreateBody = z.infer<typeof TrainingCreateBodySchema>;

export const TrainingTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  checklist: z.array(z.string()).default([]),
  dueAt: z.string().datetime().optional(),
  tips: z.array(z.string()).optional(),
});
export type TrainingTask = z.infer<typeof TrainingTaskSchema>;

export const TrainingCreateResponseSchema = z.object({
  version: MirrorVersion,
  tasks: z.array(TrainingTaskSchema),
  meta: z.object({
    suggestedDailyMins: z.number().default(10),
  }),
});
export type TrainingCreateResponse = z.infer<typeof TrainingCreateResponseSchema>;

/** ========== results ========== */

/** 请求：提交答卷/训练结果并获取报告 */
export const ResultsPostBodySchema = z.object({
  userId: UserId,
  version: MirrorVersion,
  // 答卷数据/训练数据（结构示例——可按需扩展）
  payload: z.object({
    answers: z
      .array(
        z.object({
          itemId: z.string(),
          value: z.union([z.string(), z.number(), z.array(z.string())]),
        }),
      )
      .optional(),
    trainingNotes: z.string().optional(),
  }),
});
export type ResultsPostBody = z.infer<typeof ResultsPostBodySchema>;

export const ScoreBreakdownSchema = z.object({
  logic: z.number().min(0).max(100),
  verbal: z.number().min(0).max(100),
  pattern: z.number().min(0).max(100),
  reflection: z.number().min(0).max(100),
  risk: z.number().min(0).max(100),
});
export type ScoreBreakdown = z.infer<typeof ScoreBreakdownSchema>;

export const ResultsResponseSchema = z.object({
  version: MirrorVersion,
  userId: UserId,
  total: z.number().min(0).max(100),
  scores: ScoreBreakdownSchema,
  level: z.enum(["starter", "intermediate", "advanced"]),
  advice: z.array(z.string()),
  createdAt: z.string().datetime(),
});
export type ResultsResponse = z.infer<typeof ResultsResponseSchema>;

