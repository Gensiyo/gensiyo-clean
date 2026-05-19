import { getCurrentUser } from "./getCurrentUser";
import type { AuthUser } from "./types";

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Authentication required.");
  }

  return user;
}

