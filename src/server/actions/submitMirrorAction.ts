"use server";

import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { createMirrorAssessment } from "@/server/repositories/mirrorRepository";
import { scoreMirrorDrivers, generateMirrorSignals } from "@/lib/mirror";

export interface SubmitMirrorActionInput {
  answers: Record<string, number>;
}

export interface SubmitMirrorActionResult {
  ok: boolean;
  recordId?: string;
  redirectTo?: string;
  error?: string;
}

export async function submitMirrorAction(
  input: SubmitMirrorActionInput,
): Promise<SubmitMirrorActionResult> {
  try {
    const user = await requireUser();

    await ensureUser(user.id, {
      email: user.email ?? null,
      name: user.name ?? null,
    });

    const scoring = scoreMirrorDrivers({
      answers: input.answers,
    });

    const signals = generateMirrorSignals(scoring.vector);

    const record = await createMirrorAssessment({
      userId: user.id,
      answers: input.answers,
      scoring,
      signals,
    });

    return {
      ok: true,
      recordId: record.id,
      redirectTo: `/mirror?result=${record.id}`,
    };
  } catch (error) {
    console.error("submitMirrorAction failed:", error);
    return {
      ok: false,
      error: "Failed to save Mirror assessment.",
    };
  }
}

