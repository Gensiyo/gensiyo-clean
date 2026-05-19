// src/lib/gen-invest/irm09TemplateRecommendations.ts

import { getIRM09TemplateById } from "./irm09TemplateMaps";
import type { IRM09TemplateId } from "./irm09Types";

export function getRecommendedSandboxChallengesForTemplate(templateId: IRM09TemplateId): string[] {
  return getIRM09TemplateById(templateId)?.recommendedSandboxChallenges ?? [];
}

export function getRecommendedMirrorDriversForTemplate(templateId: IRM09TemplateId): string[] {
  return getIRM09TemplateById(templateId)?.recommendedMirrorDrivers ?? [];
}

