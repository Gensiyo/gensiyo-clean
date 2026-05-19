import { getAuthContext, requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import type { AccountPageContract } from "@/lib/contracts/accountPage";

export async function buildAccountPageData(): Promise<AccountPageContract> {
  const user = await requireUser();
  const auth = await getAuthContext();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const settings = await getOrCreateUserSettings(user.id);

  return {
    header: {
      title: "Account",
      subtitle:
        "Manage identity, preferences, workspace defaults, and future integrations.",
    },
    profile: {
      userId: user.id,
      name: user.name ?? null,
      email: user.email ?? null,
      provider: auth.provider,
    },
    auth: {
      isAuthenticated: auth.isAuthenticated,
      provider: auth.provider,
      statusLabel: auth.isAuthenticated
        ? "Authenticated"
        : "Not authenticated",
    },
    preferences: {
      language: settings.language,
      theme: settings.theme,
      memory: settings.memory,
    },
    workspace: {
      defaultEntry: settings.defaultEntry,
      preferredDecisionTool: settings.preferredDecisionTool,
      preferredTrainingMode: settings.preferredTrainingMode,
    },
    integrations: [
      {
        id: "int-clerk",
        title: "Clerk",
        status: auth.provider === "clerk" ? "Active" : "Available later",
        description: "Ready as a future auth provider.",
      },
      {
        id: "int-supabase",
        title: "Supabase Auth",
        status: auth.provider === "supabase" ? "Active" : "Available later",
        description: "Ready for auth and database integration.",
      },
      {
        id: "int-nextauth",
        title: "NextAuth",
        status: auth.provider === "nextauth" ? "Active" : "Available later",
        description: "Ready as an alternative auth provider.",
      },
    ],
  };
}

