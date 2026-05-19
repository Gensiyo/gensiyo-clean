// app/layout.tsx
// ✅ Server Component — 不加 "use client"
import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/lib/lang/clientLang";
import { SessionProvider } from "next-auth/react";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "GENSIYO — Cognitive Infrastructure Platform",
    template: "%s | GENSIYO",
  },
  description:
    "GENSIYO is a cognitive infrastructure for thinking, decision, and capability growth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body>
        <AuthProvider>
          {/* ✅ 删掉 initialLang="zh"，让 LangProvider 从 localStorage 自动读取 */}
          <LangProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </LangProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

