import { useRouter } from 'next/router';
import { useState } from 'react';

const LANGS = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const switchTo = async (lng: string) => {
    if (router.locale === lng) return;
    // 关键：用 Next 的路由切换 locale，保持当前路径不变
    await router.push(router.asPath, router.asPath, { locale: lng, scroll: false });
    setOpen(false);
  };

  if (compact) {
    // 适合 Footer 的简版（只显示当前语言，点击弹出）
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(v => !v)}
          className="text-sm text-gray-600 hover:text-gray-900"
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          {LANGS.find(l => l.code === router.locale)?.label ?? 'Language'}
        </button>
        {open && (
          <ul
            role="listbox"
            className="absolute z-10 mt-2 w-36 rounded-md border bg-white shadow"
          >
            {LANGS.map(l => (
              <li key={l.code}>
                <button
                  role="option"
                  onClick={() => switchTo(l.code)}
                  className={`block w-full px-3 py-2 text-left text-sm hover:bg-gray-50 ${
                    router.locale === l.code ? 'font-semibold' : ''
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  // 适合 Header 的完整版（下拉选择）
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="rounded-lg border px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {LANGS.find(l => l.code === router.locale)?.label ?? 'Language'}
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-10 mt-2 w-40 rounded-md border bg-white shadow"
        >
          {LANGS.map(l => (
            <li key={l.code}>
              <button
                role="option"
                onClick={() => switchTo(l.code)}
                className={`block w-full px-3 py-2 text-left text-sm hover:bg-gray-50 ${
                  router.locale === l.code ? 'font-semibold' : ''
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
