// src/lib/api/openapi.ts
import { OpenAPIRegistry, OpenApiGeneratorV31 } from "@asteasolutions/zod-to-openapi";

let _registry: OpenAPIRegistry | null = null;

export const getRegistry = () => {
  if (!_registry) _registry = new OpenAPIRegistry();
  return _registry;
};

export const getOpenApiDocument = () => {
  const generator = new OpenApiGeneratorV31(getRegistry().definitions);
  return generator.generateDocument({
    openapi: "3.1.0",
    info: {
      title: "Gensiyo Mirror API",
      version: "1.0.0",
      description: "Assessment / Training / Results",
    },
    servers: [
      { url: "/api", description: "Next.js API base" },
    ],
  });
};

