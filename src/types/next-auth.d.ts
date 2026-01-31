import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: "user" | "admin" | "pro" | "enterprise";
      plan?: "free" | "pro" | "enterprise";
    } | null;
  }
}

