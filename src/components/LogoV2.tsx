"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";

type Size = "sm" | "md" | "lg" | "xl" | "2xl";
type Variant = "icon-only" | "full";

export type LogoV2Props = {
  size?: Size;
  variant?: Variant;

  /** 是否显示文本（仅 full 时有效） */
  showText?: boolean;

  /** 文本内容（默认 GENSIYO） */
  text?: string;

  /** 可点击跳转；默认 "/"；传 null 则不包 Link */
  href?: string | null;

  /** 图片加载优先级 */
  priority?: boolean;

  className?: string;

  /** 用于无障碍 */
  alt?: string;
};

const SIZE = {
  sm: { icon: 22, text: "text-sm", gap: "gap-2" },
  md: { icon: 28, text: "text-base", gap: "gap-2" },
  lg: { icon: 34, text: "text-lg", gap: "gap-3" },
  xl: { icon: 44, text: "text-xl", gap: "gap-3" },
  "2xl": { icon: 56, text: "text-2xl", gap: "gap-4" },
} as const;

function FallbackIcon({ px }: { px: number }) {
  return (
    <div
      style={{ width: px, height: px }}
      className="rounded-lg border flex items-center justify-center font-semibold"
    >
      G
    </div>
  );
}

function InnerLogo(props: Required<Pick<LogoV2Props, "size" | "variant" | "showText" | "text" | "priority" | "alt">> &
  Pick<LogoV2Props, "className">) {
  const { size, variant, showText, text, priority, alt, className } = props;

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = useMemo(() => {
    // SSR 时 resolvedTheme 可能 undefined，所以 mounted 后再判定
    if (!mounted) return false;
    return resolvedTheme === "dark";
  }, [mounted, resolvedTheme]);

  const iconPx = SIZE[size].icon;

  // 仅用“icon light/dark svg”
  const iconSrc = isDark
    ? "/assets/logos/gensiyo-icon-dark.svg"
    : "/assets/logos/gensiyo-icon-light.svg";

  // 可选：如果你有完整带字 PNG，可以在这里启用（没有也不影响）
  // const fullSrc = isDark ? "/assets/logos/gensiyo-full-dark.png" : "/assets/logos/gensiyo-full-light.png";

  const content = (
    <div className={`flex items-center ${SIZE[size].gap} ${className ?? ""}`}>
      {/* Icon */}
      <div className="relative shrink-0" style={{ width: iconPx, height: iconPx }}>
        {imgError ? (
          <FallbackIcon px={iconPx} />
        ) : (
          <Image
            src={iconSrc}
            alt={alt}
            width={iconPx}
            height={iconPx}
            priority={priority}
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Text */}
      {variant === "full" && showText ? (
        <span className={`font-semibold tracking-tight ${SIZE[size].text}`}>
          {text}
        </span>
      ) : null}
    </div>
  );

  return content;
}

export default function LogoV2({
  size = "md",
  variant = "full",
  showText = true,
  text = "GENSIYO",
  href = "/",
  priority = false,
  className = "",
  alt = "GENSIYO",
}: LogoV2Props) {
  const logo = (
    <InnerLogo
      size={size}
      variant={variant}
      showText={showText}
      text={text}
      priority={priority}
      alt={alt}
      className={className}
    />
  );

  if (!href) return logo;

  return (
    <Link href={href} aria-label={alt} className="inline-flex">
      {logo}
    </Link>
  );
}

