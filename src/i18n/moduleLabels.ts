import type { AppDictionary } from "./types";

export function getIrmLabels(dictionary: AppDictionary) {
  return {
    futureFreedom: dictionary.irm.futureFreedom,
    lockInRisk: dictionary.irm.lockInRisk,
    fragility: dictionary.irm.fragility,
    currentPath: dictionary.irm.currentPath,
    alternativePath: dictionary.irm.alternativePath,
    combinedInsight: dictionary.irm.combinedInsight,
    scenarioComparison: dictionary.irm.scenarioComparison,
  };
}

export function getMirrorDriverLabels(dictionary: AppDictionary) {
  return {
    urgencyBias: dictionary.mirrorModule.urgencyBias,
    narrativeInfluence: dictionary.mirrorModule.narrativeInfluence,
    riskSensitivity: dictionary.mirrorModule.riskSensitivity,
    controlOrientation: dictionary.mirrorModule.controlOrientation,
    identityCommitment: dictionary.mirrorModule.identityCommitment,
    externalValidation: dictionary.mirrorModule.externalValidation,
  };
}

export function getSandboxStepLabels(dictionary: AppDictionary) {
  return {
    context: dictionary.sandboxModule.context,
    problemFraming: dictionary.sandboxModule.problemFraming,
    systemAnalysis: dictionary.sandboxModule.systemAnalysis,
    conceptDesign: dictionary.sandboxModule.conceptDesign,
    reflection: dictionary.sandboxModule.reflection,
  };
}

