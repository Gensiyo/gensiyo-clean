// src/lib/mirror/cockpitIndividual.ts
import { readCockpit, getModulesByScale } from "@/lib/decision/cockpitBus";
import { getTrajectoryStatus } from "@/lib/decision/trajectoryEngine";

export function getIndividualCockpitView(): CockpitView {
  const state = readCockpit();
  const trajectory = getTrajectoryStatus("individual"); // ⭐ Filter by scale
  const modules = getIndividualModules(state);

  return {
    scale: "individual",
    trajectory,
    modules,
    // ...
  };
}

function getIndividualModules(state: any): CockpitModule[] {
  const modules: CockpitModule[] = [];
  const individualModules = getModulesByScale("individual"); // ⭐ Use scale filter

  // IRM-01
  const irm01 = individualModules.irm01;
  if (irm01?.locked) {
    modules.push({
      id: "irm01",
      symbol: "○",
      label: "Decision Driver",
      value: irm01.payload?.driverScore || 0,
      unit: "%",
      status: "locked",
    });
  }

  // IRM-02
  const irm02 = individualModules.irm02;
  if (irm02?.locked) {
    modules.push({
      id: "irm02",
      symbol: "⟳",
      label: "Environment",
      value: irm02.payload?.sigmaScore || 0,
      unit: "%",
      status: "locked",
    });
  }

  // IRM-03
  const irm03 = individualModules.irm03;
  if (irm03?.locked) {
    modules.push({
      id: "irm03",
      symbol: "●",
      label: "Stability",
      value: irm03.payload?.stabilityIndex || 0,
      unit: "%",
      status: "locked",
    });
  }

  return modules;
}

