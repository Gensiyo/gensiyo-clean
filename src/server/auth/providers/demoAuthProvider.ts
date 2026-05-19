import type { AuthProvider, AuthUser } from "../types";

const DEMO_USER: AuthUser = {
  id: "demo-user",
  email: null,
  name: "Demo User",
};

export const demoAuthProvider: AuthProvider = {
  async getCurrentUser() {
    return DEMO_USER;
  },
};

