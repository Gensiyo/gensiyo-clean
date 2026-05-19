// src/lib/gen-invest/irm09TemplateMaps.ts

import { IRM09_TEMPLATES } from "./irm09TemplateCatalog";
import type { IRM09DecisionScope, IRM09TemplateId, IRM09TemplateMeta } from "./irm09Types";

export function getIRM09TemplateById(id: IRM09TemplateId): IRM09TemplateMeta | undefined {
  return IRM09_TEMPLATES.find((item) => item.id === id);
}

export function getIRM09TemplateBySlug(slug: string): IRM09TemplateMeta | undefined {
  return IRM09_TEMPLATES.find((item) => item.slug === slug);
}

export function getIRM09TemplatesByScope(scope: IRM09DecisionScope): IRM09TemplateMeta[] {
  return IRM09_TEMPLATES.filter((item) => item.scope === scope);
}

export function getFeaturedIRM09Templates(): IRM09TemplateMeta[] {
  return IRM09_TEMPLATES.filter((item) => item.isFeatured);
}

