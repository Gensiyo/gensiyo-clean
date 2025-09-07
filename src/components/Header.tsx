// src/components/Header.tsx
import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';

const LANGS = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
];

export default function Header() {
  const { t, i18n } = useTranslation('common');
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const currentLang = useMemo(
    () => LANGS.find(l => l.code === router.locale) ?? LANGS[0],
    [router.locale]
  );

  const switchTo = async (lng: string) => {
    if (router.locale === lng) return;
    // 关闭下拉并切换
    setLangOpen(false);
    await router.push(router.asPath, router.asPath, { locale: lng });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto h-14 px-4 flex items-center justify-between">
        {/* 左侧 LOGO */}
        <Link href="/" aria-label={t('site.title')} className="flex items-center gap-2">
          {/* 保留你现有的 logo 路径 */}
          <Image
            src="/assets/logos/gensiyo-logo-mit-text.jpg"
            alt="Gensiyo Logo"
            width={120}
            height={28}
            className="h-7 w-auto"
            priority
          />
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden md:flex items-center gap-5">
          <Link href="/" className="text-sm text-gray-700 hover:text-blue-600">{t('nav.home')}</Link>
          <Link href="/about" className="text-sm text-gray-700 hover:text-blue-600">{t('nav.about')}</Link>
          <Link href="/products" className="text-sm text-gray-700 hover:text-blue-600">{t('nav.products')}</Link>
          <Link href="/pricing" className="text-sm text-gray-700 hover:text-blue-600">{t('nav.pricing')}</Link>
          <Link href="/community" className="text-sm text-gray-700 hover:text-blue-600">{t('nav.community')}</Link>

          {/* 语言切换 */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(v => !v)}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              className="text-sm px-2 py-1 rounded-md border border-gray-300 hover:bg-gray-50"
            >
              {t('lang.label')}: {currentLang.label}
            </button>
            {langOpen && (
              <ul
                role="menu"
                className="absolute right-0 mt-2 w-40 rounded-md border border-gray-200 bg-white shadow-md overflow-hidden"
              >
                {LANGS.map(l => (
                  <li key={l.code}>
                    <button
                      role="menuitem"
                      onClick={() => switchTo(l.code)}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                        router.locale === l.code ? 'text-blue-600 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 登录/注册 */}
          <Link
            href="/auth"
            className="text-sm px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            {t('nav.auth')}
          </Link>
        </nav>

        {/* 移动端按钮 */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="md:hidden p-2 rounded-md hover:bg-gray-100"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* 移动端抽屉菜单 */}
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            <Link href="/" className="py-2" onClick={() => setMenuOpen(false)}>{t('nav.home')}</Link>
            <Link href="/about" className="py-2" onClick={() => setMenuOpen(false)}>{t('nav.about')}</Link>
            <Link href="/products" className="py-2" onClick={() => setMenuOpen(false)}>{t('nav.products')}</Link>
            <Link href="/pricing" className="py-2" onClick={() => setMenuOpen(false)}>{t('nav.pricing')}</Link>
            <Link href="/community" className="py-2" onClick={() => setMenuOpen(false)}>{t('nav.community')}</Link>

            <div className="py-2">
              <p className="text-xs text-gray-500 mb-1">{t('lang.label')}</p>
              <div className="flex gap-2">
                {LANGS.map(l => (
                  <button
                    key={l.code}
                    onClick={() => switchTo(l.code)}
                    className={`px-2 py-1 rounded-md border text-sm ${
                      router.locale === l.code ? 'border-blue-600 text-blue-600' : 'border-gray-300 text-gray-700'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/auth"
              className="mt-2 py-2 rounded-md bg-blue-600 text-white text-center"
              onClick={() => setMenuOpen(false)}
            >
              {t('nav.auth')}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

