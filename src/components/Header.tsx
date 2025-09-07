// src/components/Header.tsx
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation("common");

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.products"), href: "/products" },
    { label: t("nav.community"), href: "/community" },
    { label: t("nav.pricing"), href: "/pricing" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  const authItems = [
    { label: t("nav.login"), href: "/auth" },
    { label: t("nav.signup"), href: "/signup" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* 左侧 Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Gensiyo">
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo"
            width={140}
            height={40}
            priority
          />
        </Link>

        {/* 中间导航 */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 右侧：语言切换 + 登录/注册 */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          {authItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-gray-700 hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
