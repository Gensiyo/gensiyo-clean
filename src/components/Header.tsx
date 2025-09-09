// src/components/Header.tsx
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "next-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type NavLink = { label: string; href: string };
type AuthLink = { label: string; href: string };

export default function Header() {
  const { t } = useTranslation("common");
  const [open, setOpen] = useState(false);

  // i18n 导航（带兜底）
  const primary = (t("nav.primary", { returnObjects: true }) as unknown) as NavLink[] | undefined;
  const auth = (t("nav.auth", { returnObjects: true }) as unknown) as AuthLink[] | undefined;
  const primarySafe: NavLink[] = Array.isArray(primary) ? primary : [];
  const authSafe: AuthLink[] = Array.isArray(auth) ? auth : [];

  // ESC 关闭
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // 打开时锁 body 滚动
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // 抽屉初始聚焦
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => panelRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="container h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Gensiyo">
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo"
            width={140}
            height={40}
            priority
          />
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-6">
          {primarySafe.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 桌面：语言 + 登录/注册 */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          {authSafe.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${idx === 1 ? "btn" : "btn-secondary"} text-sm`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* 移动端汉堡 */}
        <button
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <span className="sr-only">Open menu</span>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-700">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* 移动端抽屉 */}
      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* 遮罩 */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          {/* 右侧面板（注意 className 一行写完，避免字符串断行） */}
          <div
            role="dialog"
            aria-modal="true"
            ref={panelRef}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 w-[82%] max-w-xs bg-white shadow-xl p-5 outline-none animate-[slideIn_.18s_ease-out]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900">Menu</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-700">
                  <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* 主导航 */}
            <nav className="mt-6 space-y-1">
              {primarySafe.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="my-5 h-px bg-gray-200" />

            {/* 语言切换 */}
            <div className="mb-4">
              <LanguageSwitcher />
            </div>

            {/* 登录/注册 */}
            <div className="grid grid-cols-1 gap-2">
              {authSafe.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`${idx === 1 ? "btn" : "btn-secondary"} w-full text-sm text-center`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 进入动画 */}
      <style jsx global>{`
        @keyframes slideIn {
          from {
            transform: translateX(8%);
            opacity: 0.6;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-[slideIn_.18s_ease-out] {
            animation: none !important;
          }
        }
      `}</style>
    </header>
  );
}

