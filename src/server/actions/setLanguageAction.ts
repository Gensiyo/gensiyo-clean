"use server";

import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { updateUserPreferences } from "@/server/repositories/settingsRepository";

export interface SetLanguageActionResult {
  ok: boolean;
  error?: string;
}

export async function setLanguageAction(
  language: "English" | "Deutsch" | "中文",
): Promise<SetLanguageActionResult> {
  try {
    const user = await requireUser();

    await ensureUser(user.id, {
      email: user.email ?? null,
      name: user.name ?? null,
    });

    await updateUserPreferences(user.id, { language });

    return { ok: true };
  } catch (error) {
    console.error("setLanguageAction failed:", error);
    return {
      ok: false,
      error: "Failed to update language.",
    };
  }
}

