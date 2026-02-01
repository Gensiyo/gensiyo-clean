// src/components/common/Logo.tsx
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";

interface LogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  _showText?: boolean;
  variant?: "default" | "white" | "dark" | "icon-only" | "text-only";
  href?: string;
  className?: string;
  interactive?: boolean;
  priority?: boolean; // Next.js Image 优先加载
}

type SizeCfg = { w: number; h: number; container: string; text: string };

const SIZE: Record<NonNullable<LogoProps["size"]>, SizeCfg> = {
  xs: { w: 80,  h: 24, container: "h-6",  text: "text-sm"  },
  sm: { w: 100, h: 30, container: "h-8",  text: "text-base"},
  md: { w: 120, h: 36, container: "h-9",  text: "text-xl"  },
  lg: { w: 150, h: 45, container: "h-11", text: "text-2xl" },
  xl: { w: 200, h: 60, container: "h-16", text: "text-3xl" },
};

export default function Logo({
  size = "md",
  _showText = true,
  variant = "default",
  href = "/",
  className = "",
  interactive = true,
  priority = false,
}: LogoProps) {
  const { t } = useTranslation("common");

  // safer fallbacks
  const siteName = t("site.title", "Gensiyo");
  const siteTagline = t("site.tagline", "Enhance your thinking. Create your future.");
  const homeLabel = t("nav.home", t("home", "Home"));

  const cfg = SIZE[size];

  // 根据 variant 选择初始图片
  const initialSrc = useMemo(() => {
    if (variant === "icon-only") return "/assets/logos/gensiyo-icon.png";
    if (variant === "white")     return "/assets/logos/gensiyo-white.png";
    if (variant === "dark")      return "/assets/logos/gensiyo-text.png";
    // default/text-only
    return "/assets/logos/gensiyo-full.png";
  }, [variant]);

  // 如果图片不存在/加载失败，优雅降级为文字/简图
  const [imgSrc, setImgSrc] = useState<string>(initialSrc);
  const [imgError, setImgError] = useState<boolean>(false);

  const handleError = () => {
    // 尝试从 white/dark 回落到默认主图；默认主图失败则文字Fallback
    if (imgSrc !== "/assets/logos/gensiyo-full.png") {
      setImgSrc("/assets/logos/gensiyo-full.png");
    } else {
      setImgError(true);
    }
  };

  // —— 子视图渲染 —— //
  const renderIconOnly = () => {
    if (!imgError) {
      return (
        <div className={`${cfg.container} flex items-center`}>
          <Image
            src={imgSrc}
            alt={siteName}
            width={cfg.h}    // 图标用正方形
            height={cfg.h}
            className="object-contain"
            priority={priority}
            onError={handleError}
          />
        </div>
      );
    }
    // 极限降级
    return (
      <div className={`${cfg.container} flex items-center`}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-sm">G</span>
        </div>
      </div>
    );
  };

  const renderTextOnly = () => (
    <div className={`flex flex-col ${cfg.container} justify-center`}>
      <span className={`font-bold text-gray-900 dark:text-white ${cfg.text}`}>{siteName}</span>
      {size !== "xs" && size !== "sm" && (
        <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">{siteTagline}</span>
      )}
    </div>
  );

  const renderImage = () => {
    if (imgError || variant === "text-only") {
      return renderTextOnly();
    }
    return (
      <div className={`${cfg.container} flex items-center`}>
        <Image
          src={imgSrc}
          alt={`${siteName} - ${siteTagline}`}
          width={cfg.w}
          height={cfg.h}
          className="object-contain"
          priority={priority}
          onError={handleError}
        />
      </div>
    );
  };

  // 主内容
  const content = (
    <div className={`flex items-center ${className}`}>
      {variant === "icon-only" ? renderIconOnly() : renderImage()}
    </div>
  );

  // 不需要交互或没有链接时，直接返回
  if (!interactive || !href) return content;

  return (
    <Link
      href={href}
      className={`inline-flex items-center transition-all duration-200 hover:opacity-90 hover:scale-105`}
      aria-label={homeLabel}
      title={`${siteName} - ${siteTagline}`}
    >
      {content}
    </Link>
  );
}

// 便捷变体
export function LogoIcon(props: Omit<LogoProps, "variant">) {
  return <Logo variant="icon-only" _showText={false} {...props} />;
}
export function LogoText(props: Omit<LogoProps, "variant">) {
  return <Logo variant="text-only" {...props} />;
}
export function LogoFull(props: Omit<LogoProps, "variant">) {
  return <Logo variant="default" {...props} />;
}

