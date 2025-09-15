// src/components/common/AdvancedLanguageSwitcher.tsx
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean;
}

interface AdvancedLanguageSwitcherProps {
  variant?: 'dropdown' | 'button' | 'minimal';
  showFlags?: boolean;
  showNativeNames?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AdvancedLanguageSwitcher({
  variant = 'dropdown',
  showFlags = true,
  showNativeNames = true,
  size = 'md',
  className = ""
}: AdvancedLanguageSwitcherProps) {
  const router = useRouter();
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 支持的语言配置
  const languages: LanguageOption[] = [
    {
      code: 'zh',
      name: 'Chinese',
      nativeName: '中文',
      flag: '🇨🇳'
    },
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸'
    },
    {
      code: 'de',
      name: 'German',
      nativeName: 'Deutsch',
      flag: '🇩🇪'
    },
    {
      code: 'ja',
      name: 'Japanese',
      nativeName: '日本語',
      flag: '🇯🇵'
    },
    {
      code: 'ko',
      name: 'Korean',
      nativeName: '한국어',
      flag: '🇰🇷'
    },
    {
      code: 'fr',
      name: 'French',
      nativeName: 'Français',
      flag: '🇫🇷'
    }
  ];

  // 获取当前语言
  const currentLanguage = languages.find(lang => lang.code === router.locale) || languages[0];

  // 点击外部关闭下拉菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 切换语言
  const switchLanguage = (locale: string) => {
    router.push(router.asPath, router.asPath, { locale });
    setIsOpen(false);
    
    // 可选：保存用户语言偏好
    localStorage.setItem('preferred-language', locale);
  };

  const sizeClasses = {
    sm: {
      button: 'px-2 py-1 text-xs',
      dropdown: 'text-xs',
      flag: 'text-sm'
    },
    md: {
      button: 'px-3 py-1.5 text-sm',
      dropdown: 'text-sm',
      flag: 'text-base'
    },
    lg: {
      button: 'px-4 py-2 text-base',
      dropdown: 'text-base',
      flag: 'text-lg'
    }
  };

  const sizeConfig = sizeClasses[size];

  // 最简化变体
  if (variant === 'minimal') {
    return (
      <button
        onClick={() => switchLanguage(router.locale === 'zh' ? 'en' : 'zh')}
        className={`
          ${sizeConfig.button}
          rounded border border-gray-300 dark:border-slate-600
          text-gray-700 dark:text-gray-300
          hover:bg-gray-50 dark:hover:bg-slate-700
          transition-colors duration-200
          ${className}
        `}
        aria-label={t('language.switch', '切换语言')}
      >
        {currentLanguage.code.toUpperCase()}
      </button>
    );
  }

  // 按钮变体
  if (variant === 'button') {
    return (
      <div className={`relative ${className}`} ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`
            ${sizeConfig.button}
            rounded-lg border border-gray-300 dark:border-slate-600
            text-gray-700 dark:text-gray-300
            hover:bg-gray-50 dark:hover:bg-slate-700
            transition-colors duration-200
            flex items-center gap-2
          `}
          aria-label={t('language.switch', '切换语言')}
        >
          {showFlags && (
            <span className={sizeConfig.flag}>{currentLanguage.flag}</span>
          )}
          <span>
            {showNativeNames ? currentLanguage.nativeName : currentLanguage.code.toUpperCase()}
          </span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* 下拉菜单 */}
        {isOpen && (
          <div className={`
            absolute top-full right-0 mt-2 w-48
            bg-white dark:bg-slate-800 rounded-lg shadow-lg
            border border-gray-200 dark:border-slate-700
            py-2 z-50
            ${sizeConfig.dropdown}
          `}>
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => switchLanguage(language.code)}
                className={`
                  w-full px-4 py-2 text-left flex items-center gap-3
                  hover:bg-gray-50 dark:hover:bg-slate-700
                  transition-colors duration-200
                  ${router.locale === language.code 
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                    : 'text-gray-700 dark:text-gray-300'
                  }
                `}
              >
                {showFlags && (
                  <span className={sizeConfig.flag}>{language.flag}</span>
                )}
                <div className="flex-1">
                  <div className="font-medium">
                    {showNativeNames ? language.nativeName : language.name}
                  </div>
                  {showNativeNames && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {language.name}
                    </div>
                  )}
                </div>
                {router.locale === language.code && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 默认下拉变体
  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className={`
          ${sizeConfig.button}
          rounded-lg text-gray-700 dark:text-gray-300
          hover:bg-gray-100 dark:hover:bg-slate-700
          transition-colors duration-200
          flex items-center gap-2
        `}
        aria-label={t('language.switch', '切换语言')}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        
        {showFlags && (
          <span className={sizeConfig.flag}>{currentLanguage.flag}</span>
        )}
        
        <span className="hidden sm:inline">
          {showNativeNames ? currentLanguage.nativeName : currentLanguage.code.toUpperCase()}
        </span>
        
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* 悬停下拉菜单 */}
      <div 
        className={`
          absolute top-full right-0 mt-1 w-56
          bg-white dark:bg-slate-800 rounded-lg shadow-lg
          border border-gray-200 dark:border-slate-700
          py-2 z-50
          transition-all duration-200
          ${isOpen 
            ? 'opacity-100 visible translate-y-0' 
            : 'opacity-0 invisible -translate-y-2'
          }
        `}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="px-3 py-2 border-b border-gray-200 dark:border-slate-600">
          <div className={`font-medium text-gray-900 dark:text-white ${sizeConfig.dropdown}`}>
            {t('language.select', '选择语言')}
          </div>
        </div>
        
        <div className="py-1">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => switchLanguage(language.code)}
              className={`
                w-full px-4 py-2 text-left flex items-center gap-3
                hover:bg-gray-50 dark:hover:bg-slate-700
                transition-colors duration-200
                ${sizeConfig.dropdown}
                ${router.locale === language.code 
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                  : 'text-gray-700 dark:text-gray-300'
                }
              `}
            >
              {showFlags && (
                <span className={sizeConfig.flag}>{language.flag}</span>
              )}
              <div className="flex-1">
                <div className="font-medium">
                  {language.nativeName}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {language.name}
                </div>
              </div>
              {router.locale === language.code && (
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
        
        <div className="px-3 py-2 border-t border-gray-200 dark:border-slate-600">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {t('language.help_translate', '帮助翻译')} →
          </div>
        </div>
      </div>
    </div>
  );
}

