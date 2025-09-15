// src/components/common/types.ts - 通用类型定义
export interface User {
  id: string;
  name?: string;
  email?: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'pro' | 'enterprise';
  plan?: 'free' | 'pro' | 'enterprise';
  createdAt: string;
  lastLoginAt?: string;
}

export interface HeaderConfig {
  variant?: 'default' | 'minimal' | 'landing';
  showAuth?: boolean;
  showThemeToggle?: boolean;
  showNotifications?: boolean;
}

// src/pages/_app.tsx - 使用示例
import type { AppProps } from 'next/app';
import { appWithTranslation } from 'next-i18next';
import { ThemeProvider } from 'next-themes';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

function MyApp({ Component, pageProps }: AppProps) {
  // 模拟用户状态 (实际项目中使用 NextAuth 或其他认证方案)
  const user = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/avatars/john.jpg',
    role: 'pro' as const,
    plan: 'pro' as const,
    createdAt: '2024-01-01'
  };
  const isLoggedIn = false; // 根据实际登录状态

  const handleSignOut = () => {
    // 处理退出登录逻辑
    console.log('User signed out');
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col">
        <Header 
          variant="default"
          showAuth={true}
          showThemeToggle={true}
          isLoggedIn={isLoggedIn}
          user={user}
        />
        
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        
        <Footer 
          variant="default"
          showSocial={true}
        />
      </div>
    </ThemeProvider>
  );
}

export default appWithTranslation(MyApp);

// src/pages/index.tsx - 首页使用示例
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Logo from '@/components/common/Logo';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Landing 页面的特殊 Header */}
      <Header 
        variant="landing"
        showAuth={true}
        showThemeToggle={true}
        isLoggedIn={false}
      />
      
      <main>
        {/* 页面内容 */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto text-center">
            <Logo size="xl" variant="gradient" interactive={false} className="justify-center mb-8" />
            <h1 className="text-4xl font-bold mb-6">
              欢迎使用 Gensiyo
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              基于认知科学的个人发展平台
            </p>
          </div>
        </section>
      </main>
      
      <Footer variant="default" showSocial={true} />
    </div>
  );
}

// src/pages/dashboard.tsx - 仪表板使用示例
import { useState } from 'react';
import Header from '@/components/common/Header';
import ThemeToggle from '@/components/common/ThemeToggle';
import AdvancedLanguageSwitcher from '@/components/common/AdvancedLanguageSwitcher';

export default function Dashboard() {
  const [user] = useState({
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'pro' as const,
    plan: 'pro' as const,
    createdAt: '2024-01-01'
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header 
        variant="minimal"
        showAuth={false}
        showThemeToggle={false}
        isLoggedIn={true}
        user={user}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            仪表板
          </h1>
          
          {/* 独立使用的组件 */}
          <div className="flex items-center gap-4">
            <AdvancedLanguageSwitcher 
              variant="button"
              showFlags={true}
              showNativeNames={false}
              size="sm"
            />
            <ThemeToggle variant="icon" size="md" />
          </div>
        </div>
        
        {/* 仪表板内容 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold mb-4">认知评估</h3>
            <p className="text-gray-600 dark:text-gray-300">查看您的最新评估结果</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold mb-4">学习进度</h3>
            <p className="text-gray-600 dark:text-gray-300">跟踪您的学习路径</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold mb-4">社区动态</h3>
            <p className="text-gray-600 dark:text-gray-300">查看最新的社区互动</p>
          </div>
        </div>
      </main>
    </div>
  );
}

// src/components/layout/Layout.tsx - 布局组件示例
import { ReactNode } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

interface LayoutProps {
  children: ReactNode;
  variant?: 'default' | 'minimal' | 'landing';
  showAuth?: boolean;
  user?: any;
  isLoggedIn?: boolean;
}

export default function Layout({ 
  children, 
  variant = 'default',
  showAuth = true,
  user,
  isLoggedIn = false
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900">
      <Header 
        variant={variant}
        showAuth={showAuth}
        showThemeToggle={true}
        isLoggedIn={isLoggedIn}
        user={user}
      />
      
      <main className="flex-1">
        {children}
      </main>
      
      <Footer 
        variant={variant === 'minimal' ? 'minimal' : 'default'}
        showSocial={variant !== 'minimal'}
      />
    </div>
  );
}

// src/styles/globals.css - 必要的样式
/*
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    @apply scroll-smooth;
  }
  
  body {
    @apply bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100;
  }
}

@layer utilities {
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
*/

// next-i18next.config.js - 国际化配置
/*
module.exports = {
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en', 'de', 'ja', 'ko', 'fr'],
    localeDetection: false
  },
  fallbackLng: {
    default: ['zh']
  }
};
*/

// tailwind.config.js - Tailwind 配置
/*
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}


