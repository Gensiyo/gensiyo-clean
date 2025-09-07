import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

// 根据您的目录结构调整此路径：
// 假设 LanguageSwitcher.tsx 位于 src/components 下，而 Header.js 位于 src/components/layout 下，则是 ../LanguageSwitcher
import LanguageSwitcher from "../LanguageSwitcher";

export default function Header() {
  const router = useRouter();

  // 定义导航项，移除 '/lang'
  const navItems = [
    { href: "/", label: "首页" },
    { href: "/about", label: "关于我们" },
    { href: "/products", label: "产品体系" },
    { href: "/pricing", label: "价格" },
    { href: "/community", label: "社区" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center">
        {/* Logo */}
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

        {/* 导航 */}
        <nav className="flex-1 overflow-x-auto no-scrollbar">
          <div className="flex items-center text-sm md:text-base font-medium min-w-max">
            {navItems.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`mx-3 md:mx-4 ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* 语言切换按钮 */}
        <div className="shrink-0 ml-4">
          <LanguageSwitcher />
        </div>

        {/* 登录按钮 */}
        <div className="shrink-0 ml-4">
          <Link
            href="/auth"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm md:text-base font-medium"
          >
            登录 / 注册
          </Link>
        </div>
      </div>
    </header>
  );
}

