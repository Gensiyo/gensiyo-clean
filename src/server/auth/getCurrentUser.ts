import { AUTH_PROVIDER } from "./config";
import type { AuthContext, AuthProvider } from "./types";
import { demoAuthProvider } from "./providers/demoAuthProvider";
import { clerkAuthProvider } from "./providers/clerkAuthProvider";
import { nextAuthProvider } from "./providers/nextAuthProvider";
import { supabaseAuthProvider } from "./providers/supabaseAuthProvider";

function resolveProvider(): AuthProvider {
  switch (AUTH_PROVIDER) {
    case "demo":
      return demoAuthProvider;
    case "clerk":
      return clerkAuthProvider;
    case "nextauth":
      return nextAuthProvider;
    case "supabase":
      return supabaseAuthProvider;
    default:
      return demoAuthProvider;
  }
}

export async function getCurrentUser() {
  const provider = resolveProvider();
  return provider.getCurrentUser();
}

export async function getAuthContext(): Promise<AuthContext> {
  const user = await getCurrentUser();

  return {
    provider: AUTH_PROVIDER,
    user,
    isAuthenticated: !!user,
  };
}

