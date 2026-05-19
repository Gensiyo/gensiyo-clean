import type { IRM09TemplateContentMap } from "@/lib/gen-invest/irm09TemplateI18n";

export const irmEn: IRM09TemplateContentMap = {
  "career-decision": {
    title: "Career Decision",
    summary:
      "Evaluate how a career move affects future freedom, lock-in, and fragility.",
    primaryVariables: {
      timeHorizon: {
        label: "Time Horizon",
        hint: "How long this choice may shape your path.",
      },
      reversibility: {
        label: "Reversibility",
        hint: "How easily you can reverse or exit later.",
      },
      dependency: {
        label: "Dependency",
        hint: "How strongly future options depend on this choice.",
      },
      skillTransferability: {
        label: "Skill Transferability",
        hint: "How portable the gained capability will be.",
      },
      resourceCommitment: {
        label: "Resource Commitment",
        hint: "How much time, money, or energy is committed.",
      },
      identityCommitment: {
        label: "Identity Commitment",
        hint: "How strongly this choice binds your self-concept.",
      },
      environmentalUncertainty: {
        label: "Environmental Uncertainty",
        hint: "How unstable the surrounding environment is.",
      },
    },
  },
};

