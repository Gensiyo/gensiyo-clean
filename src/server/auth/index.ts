import { getCurrentUser } from "./getCurrentUser";

export async function getCurrentUserId(): Promise<string> {
  const user = await getCurrentUser();
  return user?.id ?? "demo-user";
}

