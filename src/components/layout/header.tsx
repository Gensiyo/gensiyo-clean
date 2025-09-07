// src/components/Header.tsx
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

const LANGS = [
  { code: "zh", label: "中文" },
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" }
];

const normalize = (lng: string) => lng?.split("-")[0] || "zh";

export default function Header() {
  const { t, i18n } = useTranslation("common");
  const router = useRouter();

  const switchTo = async (lng: string) => {
    await router.push(router.asPath, router.asPath, { locale: lng });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* 左侧 Logo */}
        <Link href="/" aria-label="Gensiyo 首页" className="flex items-center shrink-0">
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo Logo"
            width={140}
            height={32}
            className="h-8 w-auto"
            priority
          />
        </Link>

        {/* 右侧导航 */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/about" className="text-gray-700 hover:text-blue-600">
            {t("nav.about")}
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-blue-600">
            {t("nav.products")}
          </Link>
          <Link href="/pricing" className="text-gray-700 hover:text-blue-600">
            {t("nav.pricing")}
          </Link>
          <Link href="/community" className="text-gray-700 hover:text-blue-600">
            {t("nav.community")}
          </Link>
          <Link
            href="/auth"
            className="px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            {t("actions.login")} / {t("actions.signup")}
          </Link>

          {/* 语言切换 */}
          <div className="relative">
            <select
              value={normalize(i18n.language)}
              onChange={(e) => switchTo(e.target.value)}
              className="bg-white border border-gray-300 rounded-md text-sm px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {LANGS.map((lng) => (
                <option key={lng.code} value={lng.code}>
                  {lng.label}
                </option>
              ))}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
}

