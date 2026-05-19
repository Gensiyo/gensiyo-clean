import type { FullChallengeScoringResult } from "@/lib/sandbox/types";

export interface MockSandboxAttemptRecord {
  id: string;
  challengeSlug: string;
  answers: Record<string, string>;
  scoring: FullChallengeScoringResult;
  createdAt: string;
}

const sandboxStore = new Map<string, MockSandboxAttemptRecord>();

export function saveMockSandboxAttempt(record: MockSandboxAttemptRecord) {
  sandboxStore.set(record.id, record);
  return record;
}

export function getMockSandboxAttempt(id: string) {
  return sandboxStore.get(id);
}

export function listMockSandboxAttempts() {
  return Array.from(sandboxStore.values()).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1,
  );
}

