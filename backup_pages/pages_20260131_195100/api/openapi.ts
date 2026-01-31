// src/pages/api/openapi.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { getOpenApiDocument } from "@/lib/api/openapi";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const doc = getOpenApiDocument();
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).json(doc);
}

