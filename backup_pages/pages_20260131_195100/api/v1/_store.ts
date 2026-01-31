// 简易内存存储（开发环境用）
// 在 Serverless 场景下不可持久化；生产请切换数据库

type ReportRecord = {
  reportId: string;
  profile?: any;
  scores: Record<string, number>;
  level: string;
  advice: string[];
  createdAt: string;
};

declare global {
  // 为了避免热重载重复初始化
  // eslint-disable-next-line no-var
  var __REPORT_STORE__: Map<string, ReportRecord> | undefined;
}

const store: Map<string, ReportRecord> =
  global.__REPORT_STORE__ || new Map<string, ReportRecord>();

if (!global.__REPORT_STORE__) {
  global.__REPORT_STORE__ = store;
}

export type { ReportRecord };
export const ReportStore = {
  set: (id: string, record: ReportRecord) => store.set(id, record),
  get: (id: string) => store.get(id),
  has: (id: string) => store.has(id),
};


