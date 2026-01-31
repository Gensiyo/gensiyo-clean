import { OpenAPIRegistry, OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";
import {
  MirrorVersion, ProTier, EnterpriseTier,
  Question, AssessmentGetReq, AssessmentGetRes, AssessmentPostReq, AssessmentPostRes,
  TrainingGetReq, TrainingGetRes, TrainingPostReq, TrainingPostRes,
  ResultsGetReq, ResultsGetRes,
} from "./types/mirror";

export function createOpenApiDocument() {
  const registry = new OpenAPIRegistry();

  // 注册通用模式（可选）
  registry.register("MirrorVersion", MirrorVersion);
  registry.register("ProTier", ProTier);
  registry.register("EnterpriseTier", EnterpriseTier);

  // /mirror/{version}/assessment
  registry.registerPath({
    method: "get",
    path: "/api/mirror/{version}/assessment",
    description: "Get assessment questions",
    request: {
      params: MirrorVersion._def.schema
        ? undefined
        : undefined,
      pathParams: [
        { name: "version", schema: MirrorVersion, required: true },
      ],
      query: AssessmentGetReq.pick({ tier: true }).shape,
    },
    responses: {
      200: {
        description: "Questions",
        content: { "application/json": { schema: AssessmentGetRes } },
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/mirror/{version}/assessment",
    description: "Submit assessment answers",
    request: {
      pathParams: [
        { name: "version", schema: MirrorVersion, required: true },
      ],
      body: {
        content: {
          "application/json": { schema: AssessmentPostReq },
        },
      },
    },
    responses: {
      200: {
        description: "Scored profile",
        content: { "application/json": { schema: AssessmentPostRes } },
      },
    },
  });

  // /mirror/{version}/training
  registry.registerPath({
    method: "get",
    path: "/api/mirror/{version}/training",
    request: {
      pathParams: [{ name: "version", schema: MirrorVersion, required: true }],
      query: TrainingGetReq.pick({ date: true, tier: true }).shape,
    },
    responses: {
      200: { description: "Daily tasks", content: { "application/json": { schema: TrainingGetRes } } },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/mirror/{version}/training",
    request: {
      pathParams: [{ name: "version", schema: MirrorVersion, required: true }],
      body: { content: { "application/json": { schema: TrainingPostReq } } },
    },
    responses: {
      200: { description: "Updated", content: { "application/json": { schema: TrainingPostRes } } },
    },
  });

  // /mirror/{version}/results
  registry.registerPath({
    method: "get",
    path: "/api/mirror/{version}/results",
    request: {
      pathParams: [{ name: "version", schema: MirrorVersion, required: true }],
      query: ResultsGetReq.pick({ tier: true, range: true }).shape,
    },
    responses: {
      200: { description: "Dashboard data", content: { "application/json": { schema: ResultsGetRes } } },
    },
  });

  const generator = new OpenApiGeneratorV3(registry.definitions);
  return generator.generateDocument({
    openapi: "3.0.3",
    info: {
      title: "Gensiyo Mirror API",
      version: "1.0.0",
      description: "Assessment / Training / Results",
    },
    paths: {},
  });
}

