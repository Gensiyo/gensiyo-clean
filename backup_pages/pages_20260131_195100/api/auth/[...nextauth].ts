// src/pages/api/auth/[...nextauth].ts
import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "you@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // ⚠️ 仅开发示例：接受任意非空 email/password
        if (credentials?.email && credentials?.password) {
          return {
            id: "dev-user-id",
            name: credentials.email.split("@")[0],
            email: credentials.email,
            role: "user",
            plan: "free",
          } as any;
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin", // 你已有自定义登录页就用它；没有就注掉，走默认内置页
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role || "user";
        token.plan = (user as any).plan || "free";
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        (session.user as any).role = token.role;
        (session.user as any).plan = token.plan;
      }
      return session;
    },
  },
};

export default NextAuth(authOptions);

