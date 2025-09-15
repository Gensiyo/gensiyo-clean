import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

type Variant = "dropdown" | "button" | "minimal";
type Size = "sm" | "md" | "lg";

interface LanguageOption {
  code: "zh" | "en" | "de";
  name: string;        // 英文名
  nativeName: string;  // 自称
  flag: string;        // emoji
}

interface Props {
  variant?: Variant;
  showFlags?: boolean;
  showNativeNames?: boolean;
  size?: Size;
  className?: string;
  /** 是否把选择持久化到 localStorage（默认 true） */
  persist?: boolean;
}

const LANGUAGES: LanguageOption[] = [
  { code: "zh", name: "Chinese", nativeName: "中文",   flag: "🇨🇳" },
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "de", name: "German",  nativeName: "Deutsch", flag: "🇩🇪" },
];

const sizeClasses: Record<Size, { button: string; dropdown: string; flag: string }> = {
  sm: { button: "px-2 py-1 text-xs",        dropdown: "text-xs",  flag: "text-sm"  },
  md: { button: "px-3 py-1.5 text-sm",      dropdown: "text-sm",  flag: "text-base"},
  lg: { button: "px-4 py-2 text-base",      dropdown: "text-base",flag: "text-lg"  },
};

export default function AdvancedLanguageSwitcher({
  variant = "dropdown",
  showFlags = true,
  showNativeNames = true,
  size = "md",
  className = "",
  persist = true,
}: Props) {
  const router = useRouter();
  const { i18n } = useTranslation("common"); // 命名空间不重要，这里只拿 i18n
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const sz = sizeClasses[size];

  // 读取当前 locale（只取主语言码）
  const activeCode = (router.locale || i18n.language || "en").split("-")[0] as LanguageOption["code"];
  const current = LANGUAGES.find(l => l.code === activeCode) || LANGUAGES[0];

  // 初次挂载时从 localStorage 恢复用户偏好
  useEffect(() => {
    if (!persist) return;
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("preferred-language");
    if (saved && saved !== activeCode) {
      // 切换语言并跳转到当前路径的对应语言版本
      void i18n.changeLanguage(saved);
      router.replace(router.asPath, router.asPath, { locale: saved });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 点击外部关闭
  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (!menuRef.current) return;
      const target = e.target as Node;
      if (!menuRef.current.contains(target)) setIsOpen(false);
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  // Esc 关闭
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // 切换语言
  const switchLanguage = async (locale: LanguageOption["code"]) => {
    if (persist && typeof window !== "undefined") {
      localStorage.setItem("preferred-language", locale);
    }
    await i18n.changeLanguage(locale);                    // 通知 i18next
    router.push(router.asPath, router.asPath, { locale }); // 切换 Next.js 路由语言
    setIsOpen(false);
    // 可选：返回焦点到触发按钮，辅助可达性
    btnRef.current?.focus();
  };

  // minimal：单按钮循环
  if (variant === "minimal") {
    const idx = LANGUAGES.findIndex(l => l.code === activeCode);
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];

    return (
      <button
        ref={btnRef}
        onClick={() => switchLanguage(next.code)}
        className={`${sz.button} rounded border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300
                    hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-200 flex items-center gap-1 ${className}`}
        title={`Switch to ${next.nativeName}`}
        aria-label={`Switch language to ${next.nativeName}`}
      >
        {showFlags && <span className={sz.flag}>{current.flag}</span>}
        <span>{current.code.toUpperCase()}</span>
      </button>
    );
  }

  // button：点击展开的简化菜单
  if (variant === "button") {
    return (
      <div className={`relative ${className}`} ref={menuRef}>
        <button
          ref={btnRef}
          onClick={() => setIsOpen(o => !o)}
          className={`${sz.button} rounded-lg border border-gray-300 dark:border-slate-600
                      text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700
                      transition-colors duration-200 flex items-center gap-2`}
          aria-haspopup="menu"
          aria-expanded={isOpen}
        >
          {showFlags && <span className={sz.flag}>{current.flag}</span>}
          <span>{showNativeNames ? current.nativeName : current.code.toUpperCase()}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div
            role="menu"
            className={`absolute top-full right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg
                        border border-gray-200 dark:border-slate-700 py-2 z-50 ${sz.dropdown}`}
          >
            {LANGUAGES.map((lng) => {
              const active = lng.code === activeCode;
              return (
                <button
                  key={lng.code}
                  role="menuitem"
                  onClick={() => switchLanguage(lng.code)}
                  className={`w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700
                              transition-colors duration-200 ${active ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20" : "text-gray-700 dark:text-gray-300"}`}
                >
                  {showFlags && <span className={sz.flag}>{lng.flag}</span>}
                  <div className="flex-1">
                    <div className="font-medium">{lng.nativeName}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{lng.name}</div>
                  </div>
                  {active && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // dropdown：悬浮展开的完整菜单（默认）
  return (
    <div className={`relative ${className}`} ref={menuRef}>
      <button
        ref={btnRef}
        onClick={() => setIsOpen(o => !o)}
        onMouseEnter={() => setIsOpen(true)}
        className={`${sz.button} rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700
                    transition-colors duration-200 flex items-center gap-2`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Switch language"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        {showFlags && <span className={sz.flag}>{current.flag}</span>}
        <span className="hidden sm:inline">{showNativeNames ? current.nativeName : current.code.toUpperCase()}</span>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        role="menu"
        className={`absolute top-full right-0 mt-1 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-lg
                    border border-gray-200 dark:border-slate-700 py-2 z-50 transition-all duration-200
                    ${isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="px-3 py-2 border-b border-gray-200 dark:border-slate-600">
          <div className={`font-medium text-gray-900 dark:text-white ${sz.dropdown}`}>
            Language / 语言 / Sprache
          </div>
        </div>

        <div className="py-1">
          {LANGUAGES.map((lng) => {
            const active = lng.code === activeCode;
            return (
              <button
                key={lng.code}
                role="menuitem"
                onClick={() => switchLanguage(lng.code)}
                className={`w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-slate-700
                            transition-colors duration-200 ${sz.dropdown} ${active ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20" : "text-gray-700 dark:text-gray-300"}`}
              >
                {showFlags && <span className={sz.flag}>{lng.flag}</span>}
                <div className="flex-1">
                  <div className="font-medium">{lng.nativeName}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{lng.name}</div>
                </div>
                {active && (
                  <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

