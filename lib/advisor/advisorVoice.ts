export type AdvisorStage =
  | "guide"
  | "mirror"
  | "reflect"
  | "silent";

export function advisorStageFromDMI(dmi: number): AdvisorStage {
  if (dmi < 0.35) return "guide";
  if (dmi < 0.6) return "mirror";
 섭  if (dmi < 0.8) return "reflect";
  return "silent";
}

