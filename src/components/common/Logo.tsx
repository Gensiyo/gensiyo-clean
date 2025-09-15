// src/components/common/Logo.tsx - 更新为使用真实图片
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "next-i18next";

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'default' | 'white' | 'dark' | 'icon-only' | 'text-only';
  href?: string;
  className?: string;
  interactive?: boolean;
  priority?: boolean; // 用于 Next.js Image 优化
}

export default function Logo({ 
  size = 'md',
  showText = true,
  variant = 'default',
  href = '/',
  className = '',
  interactive = true,
  priority = false
}: LogoProps) {
  const { t } = useTranslation("common");

  // 使用 site 配置
  const siteName = t('site.title', 'Gensiyo');
  const siteTagline = t('site.tagline', '增强你的思维，创造你的未来');
  const homeLink = t('common.home', '返回首页');

  // 尺寸配置 - 为图片优化
  const sizeConfigs = {
    xs: { 
      width: 80,
      height: 24,
      containerClass: 'h-6'
    },
    sm: { 
      width: 100,
      height: 30,
      containerClass: 'h-8'
    },
    md: { 
      width: 120,
      height: 36,
      containerClass: 'h-9'
    },
    lg: { 
      width: 150,
      height: 45,
      containerClass: 'h-11'
    },
    xl: { 
      width: 200,
      height: 60,
      containerClass: 'h-15'
    }
  };

  const config = sizeConfigs[size];

  // 根据变体选择不同的显示方式
  const renderLogo = () => {
    switch (variant) {
      case 'icon-only':
        // 只显示图标部分（需要单独的图标文件）
        return (
          <div className={`${config.containerClass} flex items-center`}>
            <Image
              src="/assets/logos/gensiyo-icon.jpg" // 如果有单独的图标文件
              alt={siteName}
              width={config.height}
              height={config.height}
              className="object-contain"
              priority={priority}
              onError={(e) => {
                // 降级为文字版本
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextSibling.style.display = 'flex';
              }}
            />
            {/* 降级方案 */}
            <div 
              className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-sm" 
              style={{ display: 'none' }}
            >
              <span className="text-white font-bold text-sm">G</span>
            </div>
          </div>
        );

      case 'text-only':
        // 只显示文字
        return (
          <div className={`flex flex-col ${config.containerClass} justify-center`}>
            <span className={`font-bold text-gray-900 dark:text-white ${
              size === 'xs' ? 'text-sm' : 
              size === 'sm' ? 'text-base' : 
              size === 'md' ? 'text-xl' : 
              size === 'lg' ? 'text-2xl' : 'text-3xl'
            }`}>
              {siteName}
            </span>
            {size !== 'xs' && size !== 'sm' && (
              <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                {siteTagline}
              </span>
            )}
          </div>
        );

      case 'white':
        // 白色背景版本（如果有的话）
        return (
          <div className={`${config.containerClass} flex items-center`}>
            <Image
              src="/assets/logos/gensiyo-logo-white.jpg" // 白色版本
              alt={siteName}
              width={config.width}
              height={config.height}
              className="object-contain"
              priority={priority}
              onError={(e) => {
                // 降级为默认版本
                e.currentTarget.src = "/assets/logos/gensiyo-logo-mit-text.jpg";
              }}
            />
          </div>
        );

      case 'dark':
        // 深色背景版本（如果有的话）
        return (
          <div className={`${config.containerClass} flex items-center`}>
            <Image
              src="/assets/logos/gensiyo-logo-dark.jpg" // 深色版本
              alt={siteName}
              width={config.width}
              height={config.height}
              className="object-contain"
              priority={priority}
              onError={(e) => {
                // 降级为默认版本
                e.currentTarget.src = "/assets/logos/gensiyo-logo-mit-text.jpg";
              }}
            />
          </div>
        );

      default:
        // 默认版本 - 使用主 logo
        return (
          <div className={`${config.containerClass} flex items-center`}>
            <Image
              src="/assets/logos/gensiyo-logo-mit-text.jpg"
              alt={`${siteName} - ${siteTagline}`}
              width={config.width}
              height={config.height}
              className="object-contain"
              priority={priority}
              onError={(e) => {
                // 图片加载失败时的降级方案
                const target = e.target as HTMLImageElement;
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `
                    <div class="flex items-center gap-2">
                      <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-sm">
                        <span class="text-white font-bold text-sm">G</span>
                      </div>
                      ${showText ? `<span class="text-xl font-bold text-gray-900 dark:text-white">${siteName}</span>` : ''}
                    </div>
                  `;
                }
              }}
            />
          </div>
        );
    }
  };

  const logoContent = (
    <div className={`flex items-center ${className}`}>
      {renderLogo()}
    </div>
  );

  if (!interactive || !href) {
    return logoContent;
  }

  return (
    <Link 
      href={href} 
      className={`
        inline-flex items-center transition-all duration-200
        ${interactive ? 'hover:opacity-90 hover:scale-105' : ''}
      `}
      aria-label={homeLink}
      title={`${siteName} - ${siteTagline}`}
    >
      {logoContent}
    </Link>
  );
}

// 专用的 Logo 变体组件，方便使用
export function LogoIcon({ size = 'md', ...props }: Omit<LogoProps, 'variant'>) {
  return <Logo variant="icon-only" size={size} showText={false} {...props} />;
}

export function LogoText({ size = 'md', ...props }: Omit<LogoProps, 'variant'>) {
  return <Logo variant="text-only" size={size} {...props} />;
}

export function LogoFull({ size = 'md', ...props }: Omit<LogoProps, 'variant'>) {
  return <Logo variant="default" size={size} {...props} />;
}

