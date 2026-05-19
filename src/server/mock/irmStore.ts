import type { IRM09ScoringResult } from "@/lib/gen-invest/irm09Types";
import type { IRM09ScenarioComparisonResult } from "@/lib/gen-invest/irm09Scenario";
import type { CombinedInsightResult } from "@/lib/insights/types";

export interface MockIRMRecord {
  id: string;
  templateSlug: string;
  inputValues: Record<string, number>;
  scoring: IRM09ScoringResult;
  combinedInsight: CombinedInsightResult;
  scenarioComparison?: IRM09ScenarioComparisonResult;
  createdAt: string;
}

const irmStore = new Map<string, MockIRMRecord>();

export function saveMockIRMRecord(record: MockIRMRecord) {
  irmStore.set(record.id, record);
  return record;
}

export function getMockIRMRecord(id: string) {
  return irmStore.get(id);
}

export function listMockIRMRecords() {
  return Array.from(irmStore.values()).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1,
  );
}

