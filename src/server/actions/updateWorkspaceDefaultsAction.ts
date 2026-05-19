"use server";

import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { updateUserWorkspaceDefaults } from "@/server/repositories/settingsRepository";
import { normalizeDefaultEntry } from "@/server/routing/defaultEntry";

export interface UpdateWorkspaceDefaultsActionInput {
  defaultEntry?: string;
  preferredDecisionTool?: string;
  preferredTrainingMode?: string;
}

export interface UpdateWorkspaceDefaultsActionResult {
  ok: boolean;
  error?: string;
}

export async function updateWorkspaceDefaultsAction(
  input: UpdateWorkspaceDefaultsActionInput,
): Promise<UpdateWorkspaceDefaultsActionResult> {
  try {
    const user = await requireUser();

    await ensureUser(user.id, {
      email: user.email ?? null,
      name: user.name ?? null,
    });

    await updateUserWorkspaceDefaults(user.id, {
      ...(input.defaultEntry !== undefined
        ? { defaultEntry: normalizeDefaultEntry(input.defaultEntry) }
        : {}),
      ...(input.preferredDecisionTool !== undefined
        ? { preferredDecisionTool: input.preferredDecisionTool }
        : {}),
      ...(input.preferredTrainingMode !== undefined
        ? { preferredTrainingMode: input.preferredTrainingMode }
        : {}),
    });

    return { ok: true };
  } catch (error) {
    console.error("updateWorkspaceDefaultsAction failed:", error);
    return {
      ok: false,
      error: "Failed to update workspace defaults.",
    };
  }
}

