// src/components/Layout.tsx - 全局页面框架
import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import Head from 'next/head';

// 导入通用组件
import Header from './Header';
import Footer from './Footer';

// 类型定义
interface User {
  id: string;
  name?: string;
  email?: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'pro' | 'enterprise';
  plan?: 'free' | 'pro' | 'enterprise';
}

interface LayoutProps {
  children: ReactNode;
  
  // SEO 相关
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
  
  // 布局配置
  variant?: 'default' | 'minimal' | 'landing' | 'dashboard' | 'auth';
  showHeader?: boolean;
  showFooter?: boolean;
  showAuth?: boolean;
  showThemeToggle?: boolean;
  
  // 容器样式
  containerClass?: string;
  mainClass?: string;
  fullWidth?: boolean;
  
  // 用户状态（通常来自认证上下文）
  user?: User;
  isLoggedIn?: boolean;
  onSignOut?: () => void;
  
  // 加载状态
  loading?: boolean;
}

// 页面变体配置
const LAYOUT_CONFIGS = {
  default: {
    showHeader: true,
    showFooter: true,
    showAuth: true,
    headerVariant: 'default' as const,
    footerVariant: 'default' as const,
    containerClass: 'min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900',
    mainClass: 'flex-1'
  },
  minimal: {
    showHeader: true,
    showFooter: true,
    showAuth: false,
    headerVariant: 'minimal' as const,
    footerVariant: 'minimal' as const,
    containerClass: 'min-h-screen flex flex-col bg-white dark:bg-slate-900',
    mainClass: 'flex-1'
  },
  landing: {
    showHeader: true,
    showFooter: true,
    showAuth: true,
    headerVariant: 'landing' as const,
    footerVariant: 'default' as const,
    containerClass: 'min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900',
    mainClass: 'flex-1'
  },
  dashboard: {
    showHeader: true,
    showFooter: false,
    showAuth: false,
    headerVariant: 'default' as const,
    footerVariant: 'minimal' as const,
    containerClass: 'min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900',
    mainClass: 'flex-1'
  },
  auth: {
    showHeader: true,
    showFooter: false,
    showAuth: false,
    headerVariant: 'minimal' as const,
    footerVariant: 'minimal' as const,
    containerClass: 'min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800',
    mainClass: 'flex-1 flex items-center justify-center'
  }
};

export default function Layout({
  children,
  
  // SEO
  title,
  description,
  keywords,
  ogImage,
  canonical,
  
  // 布局配置
  variant = 'default',
  showHeader,
  showFooter,
  showAuth,
  showThemeToggle = true,
  
  // 容器样式
  containerClass,
  mainClass,
  fullWidth = false,
  
  // 用户状态
  user,
  isLoggedIn = false,
  onSignOut,
  
  // 加载状态
  loading = false
}: LayoutProps) {
  const router = useRouter();
  const { t } = useTranslation(['common', 'seo']);
  const [mounted, setMounted] = useState(false);

  // 避免服务端渲染不匹配
  useEffect(() => {
    setMounted(true);
  }, []);

  // 获取布局配置
  const config = LAYOUT_CONFIGS[variant];
  
  // 合并配置
  const layoutConfig = {
    showHeader: showHeader ?? config.showHeader,
    showFooter: showFooter ?? config.showFooter,
    showAuth: showAuth ?? config.showAuth,
    headerVariant: config.headerVariant,
    footerVariant: config.footerVariant,
    containerClass: containerClass || config.containerClass,
    mainClass: mainClass || config.mainClass
  };

  // SEO 配置
  const seoTitle = title 
    ? `${title} | ${t('seo:brand_name', 'Gensiyo')}` 
    : t('seo:default_title', 'Gensiyo - 认知科学驱动的个人发展平台');
    
  const seoDescription = description || t('seo:default_description', 
    '基于认知科学的个人发展和企业解决方案平台，帮助个人和组织提升认知能力和决策质量。');
    
  const seoKeywords = keywords || t('seo:default_keywords', 
    '认知科学,个人发展,企业解决方案,认知评估,AI教练,元认知训练');

  const canonicalUrl = canonical || `${process.env.NEXT_PUBLIC_SITE_URL || 'https://gensiyo.com'}${router.asPath}`;
  
  const ogImageUrl = ogImage || `${process.env.NEXT_PUBLIC_SITE_URL || 'https://gensiyo.com'}/images/og-default.jpg`;

  // 根据路由自动调整变体
  const getAutoVariant = () => {
    const path = router.pathname;
    
    if (path.startsWith('/auth/')) return 'auth';
    if (path.startsWith('/dashboard') || path.startsWith('/profile') || path.startsWith('/settings')) return 'dashboard';
    if (path === '/' || path.startsWith('/mirror') || path.startsWith('/pricing')) return 'landing';
    if (path.startsWith('/admin')) return 'minimal';
    
    return 'default';
  };

  const finalVariant = variant === 'default' ? getAutoVariant() : variant;
  const finalConfig = LAYOUT_CONFIGS[finalVariant];

  // 页面加载状态
  if (!mounted) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      {/* SEO Head */}
      <Head>
        {/* 基础 SEO */}
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta name="keywords" content={seoKeywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:site_name" content="Gensiyo" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta name="twitter:image" content={ogImageUrl} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* 主题色 */}
        <meta name="theme-color" content="#3b82f6" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        
        {/* 语言 */}
        <meta httpEquiv="content-language" content={router.locale || 'zh'} />
        <link rel="alternate" hrefLang="zh" href={`https://gensiyo.com/zh${router.asPath}`} />
        <link rel="alternate" hrefLang="en" href={`https://gensiyo.com/en${router.asPath}`} />
        <link rel="alternate" hrefLang="x-default" href={`https://gensiyo.com${router.asPath}`} />
        
        {/* 预加载关键资源 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Gensiyo",
              "url": "https://gensiyo.com",
              "logo": "https://gensiyo.com/images/logo.png",
              "description": seoDescription,
              "sameAs": [
                "https://twitter.com/gensiyo",
                "https://linkedin.com/company/gensiyo"
              ]
            })
          }}
        />
      </Head>

      {/* 全局加载状态 */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 flex items-center gap-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-gray-900 dark:text-white">
              {t('common:loading', '加载中...')}
            </span>
          </div>
        </div>
      )}

      {/* 主容器 */}
      <div className={finalConfig.containerClass}>
        {/* Header */}
        {finalConfig.showHeader && (
          <Header 
            variant={finalConfig.headerVariant}
            showAuth={finalConfig.showAuth}
            showThemeToggle={showThemeToggle}
            isLoggedIn={isLoggedIn}
            user={user}
            onSignOut={onSignOut}
          />
        )}

        {/* Main Content */}
        <main className={finalConfig.mainClass}>
          {fullWidth ? (
            children
          ) : (
            <div className={`
              mx-auto px-4 sm:px-6 lg:px-8
              ${variant === 'auth' ? 'max-w-md' : 
                variant === 'dashboard' ? 'max-w-7xl' : 
                'max-w-7xl'}
            `}>
              {children}
            </div>
          )}
        </main>

        {/* Footer */}
        {finalConfig.showFooter && (
          <Footer 
            variant={finalConfig.footerVariant}
            showSocial={variant !== 'minimal' && variant !== 'auth'}
          />
        )}
      </div>

      {/* 返回顶部按钮 */}
      {variant !== 'auth' && variant !== 'minimal' && (
        <BackToTop />
      )}

      {/* 开发环境调试信息 */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-2 rounded font-mono z-50">
          <div>Variant: {finalVariant}</div>
          <div>Locale: {router.locale}</div>
          <div>User: {isLoggedIn ? user?.name || 'Logged In' : 'Guest'}</div>
        </div>
      )}
    </>
  );
}

// 返回顶部组件
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 p-3 bg-blue-600 hover:bg-blue-700 
        text-white rounded-full shadow-lg transition-all duration-300 z-40
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'}
      `}
      aria-label="返回顶部"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}

// 便捷的页面 Wrapper 组件
export function PageWrapper({ 
  children, 
  title, 
  description,
  variant,
  ...props 
}: Omit<LayoutProps, 'user' | 'isLoggedIn' | 'onSignOut'>) {
  // 这里可以集成认证状态
  // const { user, isLoggedIn, signOut } = useAuth();

  return (
    <Layout
      title={title}
      description={description}
      variant={variant}
      // user={user}
      // isLoggedIn={isLoggedIn}
      // onSignOut={signOut}
      {...props}
    >
      {children}
    </Layout>
  );
}

