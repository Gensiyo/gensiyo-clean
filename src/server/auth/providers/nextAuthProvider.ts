import type { AuthProvider } from "../types";

export const nextAuthProvider: AuthProvider = {
  async getCurrentUser() {
    // TODO:
    // import { auth } from "@/auth"
    // const session = await auth()
    // if (!session?.user?.id) return null
    // return {
    //   id: session.user.id,
    //   email: session.user.email ?? null,
    //   name: session.user.name ?? null,
    // }

    throw new Error("NextAuth provider is not configured yet.");
  },
};

