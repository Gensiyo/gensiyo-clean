// src/lib/gen-invest/cockpitOrganizational.ts
/**
 * Organizational Cockpit Implementation
 * 
 * Purpose: Institutional Early Warning System
 * Detection: Structural stability
 * Prevention: System lock-in
 * Graduation: Institutional resilience restored
 */

import { readCockpit } from "@/lib/decision/cockpitBus";
import { getTrajectoryStatus } from "@/lib/decision/trajectoryEngine";
import { assessMaturity, getMaturityMetrics } from "@/lib/decision/maturityEngine";
import type {
  CockpitView,
  CockpitModule,
  CockpitCapabilities,
  OrganizationalDetection,
} from "@/lib/decision/cockpitCore";

/**
 * Get organizational cockpit view
 */
export function getOrganizationalCockpitView(): CockpitView {
  const state = readCockpit();
  const trajectory = getTrajectoryStatus();
  const metrics = getMaturityMetrics();
  const maturity = assessMaturity(metrics);
  const modules = getOrganizationalModules(state);

  return {
    scale: "organizational",
    trajectory,
    maturity,
    modules,
    advisor: {
      active: false, // Phase 2: Organizational advisor
      mode: "silent",
    },
    presenceMode: false, // Phase 2: Organizational presence
    nextUpdate: trajectory.nextUpdate,
  };
}

/**
 * Get organizational modules (IRM 05-08)
 */
function getOrganizationalModules(state: any): CockpitModule[] {
  const modules: CockpitModule[] = [];

  // Phase 2: IRM-05 Structural Stability
  const irm05 = state.modules?.irm05;
  if (irm05?.locked) {
    modules.push({
      id: "irm05",
      symbol: "◆",
      label: "Structural Stability",
      value: irm05.payload?.structuralIndex || 0,
      unit: "%",
      status: "locked",
      warning: (irm05.payload?.structuralIndex || 0) < 40,
    });
  }

  // Phase 2: IRM-06 System Reversibility
  const irm06 = state.modules?.irm06;
  if (irm06?.locked) {
    modules.push({
      id: "irm06",
      symbol: "⬡",
      label: "Reversibility",
      value: irm06.payload?.reversibilityScore || 0,
      unit: "%",
      status: "locked",
      warning: (irm06.payload?.reversibilityScore || 0) < 30,
    });
  }

  // Phase 2: IRM-07 Institutional Inertia
  const irm07 = state.modules?.irm07;
  if (irm07?.locked) {
    modules.push({
      id: "irm07",
      symbol: "⚡",
      label: "Inertia",
      value: irm07.payload?.inertiaScore || 0,
      unit: "",
      status: "locked",
      warning: (irm07.payload?.inertiaScore || 0) > 0.7,
    });
  }

  // Phase 2: IRM-08 Reality Coherence
  const irm08 = state.modules?.irm08;
  if (irm08?.locked) {
    modules.push({
      id: "irm08",
      symbol: "◉",
      label: "Reality Coherence",
      value: irm08.payload?.coherenceScore || 0,
      unit: "%",
      status: "locked",
      warning: (irm08.payload?.coherenceScore || 0) < 50,
    });
  }

  return modules;
}

/**
 * Get organizational detection metrics
 */
export function getOrganizationalDetection(): OrganizationalDetection {
  const state = readCockpit();

  return {
    structuralStability: state.modules?.irm05?.payload?.structuralIndex || 0,
    systemReversibility: state.modules?.irm06?.payload?.reversibilityScore || 0,
    institutionalInertia: state.modules?.irm07?.payload?.inertiaScore || 0,
    realityCoherence: state.modules?.irm08?.payload?.coherenceScore || 0,
  };
}

/**
 * Check organizational graduation readiness
 */
export function isOrganizationalReadyToGraduate(): boolean {
  const detection = getOrganizationalDetection();

  return (
    detection.structuralStability >= 0.70 &&
    detection.systemReversibility >= 0.60 &&
    detection.institutionalInertia < 0.40
  );
}

/**
 * Organizational cockpit capabilities
 */
export const organizationalCockpit: CockpitCapabilities = {
  getView: getOrganizationalCockpitView,
  getModules: () => getOrganizationalCockpitView().modules,
  isModuleLocked: (id: string) => {
    const state = readCockpit();
    return state.modules?.[id]?.locked || false;
  },
  getTrajectoryStatus,
  shouldAdvisorAppear: () => false, // Phase 2
  getAdvisorVoice: () => null, // Phase 2
  isReadyToGraduate: isOrganizationalReadyToGraduate,
  getMaturityScore: () => 0, // Phase 2
  shouldShowPresence: () => false, // Phase 2
};

