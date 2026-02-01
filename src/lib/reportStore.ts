// 开发期：用内存 Map 代替数据库
export type AssessmentReport = {
  reportId: string;
  profile: Record<string, unknown>;
  scores: { focus?: number; planning?: number; reflection?: number; [k: string]: number | undefined };
  level: "A" | "B" | "C" | "D";
  advice: string[];
  createdAt: string;
};

const store = new Map<string, AssessmentReport>();

export function saveReport(report: AssessmentReport) {
  store.set(report.reportId, report);
}

export function getReport(rid: string) {
  return store.get(rid) || null;
}

