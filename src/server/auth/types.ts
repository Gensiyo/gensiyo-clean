export type AuthProviderName =
  | "demo"
  | "clerk"
  | "nextauth"
  | "supabase";

export interface AuthUser {
  id: string;
  email?: string | null;
  name?: string | null;
}

export interface AuthContext {
  provider: AuthProviderName;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

export interface AuthProvider {
  getCurrentUser(): Promise<AuthUser | null>;
}

