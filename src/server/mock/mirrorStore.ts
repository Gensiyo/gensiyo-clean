import type { MirrorScoringResult } from "@/lib/mirror/driverTypes";
import type { MirrorDriverSignal } from "@/lib/mirror/driverSignals";

export interface MockMirrorRecord {
  id: string;
  answers: Record<string, number>;
  scoring: MirrorScoringResult;
  signals: MirrorDriverSignal[];
  createdAt: string;
}

const mirrorStore = new Map<string, MockMirrorRecord>();

export function saveMockMirrorRecord(record: MockMirrorRecord) {
  mirrorStore.set(record.id, record);
  return record;
}

export function getMockMirrorRecord(id: string) {
  return mirrorStore.get(id);
}

export function listMockMirrorRecords() {
  return Array.from(mirrorStore.values()).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1,
  );
}

