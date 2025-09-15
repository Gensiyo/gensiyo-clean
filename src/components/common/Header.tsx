// src/components/common/Header.tsx - 使用真实 Logo 的 Header
import { useTranslation } from "next-i18next";
import { useTheme } from "next-themes";
import Link from "next/link";
import Logo from "./Logo";
import Navigations from "./Navigations";
import AdvancedLanguageSwitcher from "./AdvancedLanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

interface HeaderProps {
  variant?: 'default' | 'minimal' | 'landing';
  showAuth?: boolean;
  showThemeToggle?: boolean;
  isLoggedIn?: boolean;
  user?: {
    name?: string;
    email?: string;
    avatar?: string;
    role?: 'user' | 'admin' | 'pro' | 'enterprise';
    plan?: 'free' | 'pro' | 'enterprise';
  };
  className?: string;
}

export default function Header({ 
  variant = 'default',
  showAuth = true,
  showThemeToggle = true,
  isLoggedIn = false,
  user,
  className = ""
}: HeaderProps) {
  const { t } = useTranslation("common");
  const { theme, systemTheme } = useTheme();

  // 根据主题选择 Logo 变体
  const currentTheme = theme === 'system' ? systemTheme : theme;
  const logoVariant = currentTheme === 'dark' ? 'white' : 'default';

  const baseClasses = "sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-gray-200 dark:border-slate-700";
  
  // 不同变体的配置
  const variants = {
    default: {
      showNav: true,
      logoSize: 'md' as const,
      showText: true
    },
    minimal: {
      showNav: false,
      logoSize: 'sm' as const,
      showText: false
    },
    landing: {
      showNav: true,
      logoSize: 'lg' as const,
      showText: true
    }
  };

  const config = variants[variant];

  return (
    <header className={`${baseClasses} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* 左侧：Logo + 导航 */}
        <div className="flex items-center gap-8">
          {/* Logo - 响应式显示 */}
          <div className="flex items-center">
            {/* 桌面端：完整 Logo */}
            <div className="hidden sm:block">
              <Logo 
                size={config.logoSize}
                variant={logoVariant}
                showText={config.showText}
                priority={true} // Header 中的 Logo 优先加载
              />
            </div>
            
            {/* 移动端：紧凑版 Logo */}
            <div className="block sm:hidden">
              <Logo 
                size="sm"
                variant="icon-only" // 移动端只显示图标
                priority={true}
              />
            </div>
          </div>
          
          {/* 导航菜单 */}
          {config.showNav && <Navigations />}
        </div>
        
        {/* 右侧：功能按钮 */}
        <div className="flex items-center gap-3">
          {/* 主题切换器 */}
          {showThemeToggle && (
            <ThemeToggle 
              variant="icon" 
              size="md" 
            />
          )}
          
          {/* 语言切换器 */}
          <AdvancedLanguageSwitcher 
            variant="dropdown" 
            size="md" 
            showFlags={true}
            showNativeNames={true}
          />
          
          {/* 用户菜单或登录按钮 */}
          {isLoggedIn ? (
            <UserMenu 
              isLoggedIn={true} 
              user={user}
              showNotifications={true}
            />
          ) : showAuth ? (
            <>
              {/* 桌面端：完整登录按钮 */}
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  href="/auth/signin"
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
                >
                  {t("auth.sign_in", "登录")}
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  {t("auth.sign_up", "注册")}
                </Link>
              </div>
              
              {/* 移动端：用户图标 */}
              <Link
                href="/auth/signin"
                className="sm:hidden p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
                title={t("auth.sign_in", "登录")}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

// 专用的 Header 变体组件
export function HeaderMinimal(props: Omit<HeaderProps, 'variant'>) {
  return <Header variant="minimal" showAuth={false} showThemeToggle={false} {...props} />;
}

export function HeaderLanding(props: Omit<HeaderProps, 'variant'>) {
  return <Header variant="landing" showAuth={true} {...props} />;
}

export function HeaderDashboard(props: Omit<HeaderProps, 'variant'>) {
  return <Header variant="default" showAuth={false} {...props} />;
}

