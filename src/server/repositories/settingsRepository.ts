import { prisma } from "@/server/db/prisma";
import type { UserSettingsData } from "@/lib/settings/types";

const DEFAULT_SETTINGS: UserSettingsData = {
  preferences: {
    language: "English",
    theme: "Dark",
    memory: "Enabled later",
  },
  workspace: {
    defaultEntry: "/app",
    preferredDecisionTool: "IRM-09",
    preferredTrainingMode: "Strategy Lab",
  },
};

export async function getUserSettings(userId: string) {
  return prisma.userSettings.findUnique({
    where: { userId },
  });
}

export async function ensureUserSettings(userId: string) {
  const existing = await prisma.userSettings.findUnique({
    where: { userId },
  });

  if (existing) return existing;

  return prisma.userSettings.create({
    data: {
      userId,
      language: DEFAULT_SETTINGS.preferences.language,
      theme: DEFAULT_SETTINGS.preferences.theme,
      memory: DEFAULT_SETTINGS.preferences.memory,
      defaultEntry: DEFAULT_SETTINGS.workspace.defaultEntry,
      preferredDecisionTool: DEFAULT_SETTINGS.workspace.preferredDecisionTool,
      preferredTrainingMode: DEFAULT_SETTINGS.workspace.preferredTrainingMode,
    },
  });
}

export async function getOrCreateUserSettings(userId: string) {
  return ensureUserSettings(userId);
}

export async function updateUserPreferences(
  userId: string,
  input: Partial<{
    language: string;
    theme: string;
    memory: string;
  }>,
) {
  await ensureUserSettings(userId);

  return prisma.userSettings.update({
    where: { userId },
    data: {
      ...(input.language !== undefined ? { language: input.language } : {}),
      ...(input.theme !== undefined ? { theme: input.theme } : {}),
      ...(input.memory !== undefined ? { memory: input.memory } : {}),
    },
  });
}

export async function updateUserWorkspaceDefaults(
  userId: string,
  input: Partial<{
    defaultEntry: string;
    preferredDecisionTool: string;
    preferredTrainingMode: string;
  }>,
) {
  await ensureUserSettings(userId);

  return prisma.userSettings.update({
    where: { userId },
    data: {
      ...(input.defaultEntry !== undefined
        ? { defaultEntry: input.defaultEntry }
        : {}),
      ...(input.preferredDecisionTool !== undefined
        ? { preferredDecisionTool: input.preferredDecisionTool }
        : {}),
      ...(input.preferredTrainingMode !== undefined
        ? { preferredTrainingMode: input.preferredTrainingMode }
        : {}),
    },
  });
}

