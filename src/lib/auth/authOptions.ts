import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { getUserByEmail } from "./userStore";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },

  pages: {
    signIn:  "/anmelden",
    signOut: "/abmelden",
    error:   "/anmelden",
  },

  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Email & Password",
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
        mode:     { label: "Mode",     type: "text" },
      },
      async authorize(credentials) {
        console.log("[auth] authorize called", credentials?.email);

        if (!credentials?.email || !credentials?.password) {
          console.log("[auth] missing credentials");
          return null;
        }

        const user = await getUserByEmail(credentials.email.toLowerCase());
        console.log("[auth] user found:", user ? user.email : "NOT FOUND");

        if (!user) return null;

        const valid = await bcrypt.compare(credentials.password, user.passwordHash);
        console.log("[auth] password valid:", valid);

        if (!valid) return null;

        return { id: user.id, email: user.email, name: user.name, role: user.role, gensiyoId: (user as any).gensiyoId ?? "" } as any;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id        = user.id;
        token.role      = (user as any).role ?? "individual";
        token.gensiyoId = (user as any).gensiyoId ?? "";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id        = token.id;
        (session.user as any).role      = token.role;
        (session.user as any).gensiyoId = token.gensiyoId ?? "";
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
