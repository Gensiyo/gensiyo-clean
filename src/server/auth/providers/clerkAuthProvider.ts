import type { AuthProvider } from "../types";

export const clerkAuthProvider: AuthProvider = {
  async getCurrentUser() {
    return null;
  },
};
