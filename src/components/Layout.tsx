// src/components/Layout.tsx
import type { ReactNode } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main role="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

