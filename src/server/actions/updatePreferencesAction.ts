"use server";

import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { updateUserPreferences } from "@/server/repositories/settingsRepository";

export interface UpdatePreferencesActionInput {
  language?: string;
  theme?: string;
  memory?: string;
}

export interface UpdatePreferencesActionResult {
  ok: boolean;
  error?: string;
}

export async function updatePreferencesAction(
  input: UpdatePreferencesActionInput,
): Promise<UpdatePreferencesActionResult> {
  try {
    const user = await requireUser();

    await ensureUser(user.id, {
      email: user.email ?? null,
      name: user.name ?? null,
    });

    await updateUserPreferences(user.id, input);

    return { ok: true };
  } catch (error) {
    console.error("updatePreferencesAction failed:", error);
    return {
      ok: false,
      error: "Failed to update preferences.",
    };
  }
}

