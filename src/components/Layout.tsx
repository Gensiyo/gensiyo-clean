// src/components/Layout.tsx
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ThemeToggle from '@/components/common/ThemeToggle';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { i18n } = useTranslation();

  // 同步 Next.js 当前路由语言到 i18next
  useEffect(() => {
    if (router.locale && router.locale !== i18n.language) {
      i18n.changeLanguage(router.locale);
    }
  }, [router.locale, i18n]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main role="main" className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

