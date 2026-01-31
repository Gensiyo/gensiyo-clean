// src/components/common/ThemeToggle.tsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Monitor } from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

export default function ThemeToggle() {
  const { t } = useTranslation('common');
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  // 仅在客户端渲染后执行
  useEffect(() => {
    setMounted(true);
    const savedTheme = (localStorage.getItem('theme') as Theme) || 'system';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    
    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      root.classList.toggle('dark', newTheme === 'dark');
    }
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  // 避免服务端渲染时的闪烁
  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
    );
  }

  return (
    <div className="relative inline-block">
      <button
        onClick={() => {
          const themes: Theme[] = ['light', 'dark', 'system'];
          const currentIndex = themes.indexOf(theme);
          const nextTheme = themes[(currentIndex + 1) % themes.length];
          handleThemeChange(nextTheme);
        }}
        className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        aria-label={t('theme.toggle', 'Toggle theme')}
        title={getThemeLabel(theme, t)}
      >
        {theme === 'light' && <Sun className="w-5 h-5 text-yellow-500" />}
        {theme === 'dark' && <Moon className="w-5 h-5 text-blue-400" />}
        {theme === 'system' && <Monitor className="w-5 h-5 text-gray-600 dark:text-gray-300" />}
      </button>

      {/* 可选：显示当前主题文字 */}
      <span className="ml-2 text-sm text-gray-600 dark:text-gray-300 hidden sm:inline">
        {getThemeLabel(theme, t)}
      </span>
    </div>
  );
}

// 辅助函数：获取主题标签
function getThemeLabel(theme: Theme, t: any): string {
  switch (theme) {
    case 'light':
      return t('theme.light', 'Light mode');
    case 'dark':
      return t('theme.dark', 'Dark mode');
    case 'system':
      return t('theme.system', 'System mode');
    default:
      return '';
  }
}

