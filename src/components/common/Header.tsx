// src/components/common/Header.tsx
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import Link from "next/link";
import dynamic from "next/dynamic";

import Logo from "./Logo";
import Navigations from "./Navigations";
// ✅ 这些组件在客户端会访问 window/document，用动态导入并关闭 SSR 更稳
const AdvancedLanguageSwitcher = dynamic(() => import("./AdvancedLanguageSwitcher"), { ssr: false });
const ThemeToggle = dynamic(() => import("./ThemeToggle"), { ssr: false });
import UserMenu from "./UserMenu";

interface HeaderProps {
  variant?: "default" | "minimal" | "landing";
  showAuth?: boolean;
  showThemeToggle?: boolean;
  isLoggedIn?: boolean;
  user?: {
    name?: string;
    email?: string;
    avatar?: string;
    role?: "user" | "admin" | "pro" | "enterprise";
    plan?: "free" | "pro" | "enterprise";
  };
  className?: string;
}

export default function Header({
  variant = "default",
  showAuth = true,
  showThemeToggle = true,
  isLoggedIn = false,
  user,
  className = "",
}: HeaderProps) {
  const { t, i18n } = useTranslation("common");
  // ✅ 用 resolvedTheme 避免首屏“亮暗切换抖动”
  const { resolvedTheme } = useTheme();
  const logoVariant = resolvedTheme === "dark" ? "white" : "default";

  const baseClasses =
    "sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-gray-200 dark:border-slate-700";

  const variants = {
    default: { showNav: true, logoSize: "md" as const, showText: true },
    minimal: { showNav: false, logoSize: "sm" as const, showText: false },
    landing: { showNav: true, logoSize: "lg" as const, showText: true },
  };
  const config = variants[variant];

  // ✅ 调试日志放进组件内部，避免顶层引用 t/i18n 报错
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("Header - Locale:", i18n.language);
      console.log("Header - Sign In:", t("auth.sign_in"));
    }
  }, [i18n.language, t]);

  return (
    <header className={`${baseClasses} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* 左：Logo + 导航 */}
        <div className="flex items-center gap-8">
          <div className="flex items-center">
            {/* 桌面：完整 Logo */}
            <div className="hidden sm:block">
              <Logo size={config.logoSize} variant={logoVariant} showText={config.showText} priority />
            </div>
            {/* 移动：紧凑 Logo */}
            <div className="block sm:hidden">
              <Logo size="sm" variant="icon-only" priority />
            </div>
          </div>

          {/* ✅ 确保 Navigations 根元素是横向：flex items-center gap-6（去掉 hidden md:flex） */}
          {config.showNav && <Navigations />}
        </div>

        {/* 右：功能按钮 */}
        <div className="flex items-center gap-3">
          {showThemeToggle && <ThemeToggle variant="icon" size="md" aria-label="Toggle theme" />}

          <AdvancedLanguageSwitcher
            variant="dropdown"
            size="md"
            showFlags
            showNativeNames
            aria-label="Switch language"
          />

          {isLoggedIn ? (
            <UserMenu isLoggedIn user={user} showNotifications />
          ) : showAuth ? (
            <>
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  href="/auth/signin"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
                >
                  {t("auth.sign_in", "Sign In")}
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  {t("auth.sign_up", "Sign Up")}
                </Link>
              </div>

              {/* 移动端入口 */}
              <Link
                href="/auth/signin"
                className="sm:hidden p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
                title={t("auth.sign_in", "Sign In")}
                aria-label={t("auth.sign_in", "Sign In")}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export function HeaderMinimal(props: Omit<HeaderProps, "variant">) {
  return <Header variant="minimal" showAuth={false} showThemeToggle={false} {...props} />;
}
export function HeaderLanding(props: Omit<HeaderProps, "variant">) {
  return <Header variant="landing" showAuth {...props} />;
}
export function HeaderDashboard(props: Omit<HeaderProps, "variant">) {
  return <Header variant="default" showAuth={false} {...props} />;
}
