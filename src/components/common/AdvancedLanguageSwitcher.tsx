"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { usePathname, useRouter } from "next/navigation";

type Variant = "dropdown" | "button" | "minimal";
type Size = "sm" | "md" | "lg";

type Lang = {
  code: string;
  label: string; // English label
  native: string; // native label
  flag?: string; // emoji flag
};

export type Props = {
  variant?: Variant;
  size?: Size;

  /** ✅ Header.tsx 正在传这两个：现在支持了 */
  showFlags?: boolean;
  showNativeNames?: boolean;

  className?: string;
  "aria-label"?: string;
};

type TFunc = (key: string, defaultValue?: string) => string;

const LANGS: Lang[] = [
  { code: "en", label: "English", native: "English", flag: "🇺🇸" },
  { code: "de", label: "German", native: "Deutsch", flag: "🇩🇪" },
  { code: "zh", label: "Chinese", native: "中文", flag: "🇨🇳" },
];

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function sizeClass(size: Size) {
  switch (size) {
    case "sm":
      return "text-xs px-2 py-1";
    case "lg":
      return "text-base px-3 py-2";
    case "md":
    default:
      return "text-sm px-2.5 py-1.5";
  }
}

export default function AdvancedLanguageSwitcher({
  variant = "dropdown",
  size = "md",
  showFlags = false,
  showNativeNames = false,
  className,
  "aria-label": ariaLabel = "Switch language",
}: Props) {
  const { i18n, t: tRaw } = useTranslation();
  const t = tRaw as unknown as TFunc;

  // ✅ App Router
  const router = useRouter();
  const _pathname = usePathname();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const current = useMemo<Lang>(() => {
    const hit = LANGS.find((l) => l.code === i18n.language);
    return hit ?? LANGS[0];
  }, [i18n.language]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current) return;
      if (ref.current.contains(e.target as Node)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function displayName(lang: Lang) {
    const name = showNativeNames ? lang.native : lang.label;
    return showFlags && lang.flag ? `${lang.flag} ${name}` : name;
  }

  function persistLanguage(code: string) {
    try {
      localStorage.setItem("gensiyo_lang", code);
    } catch {
      // ignore
    }
  }

  async function setLanguage(code: string) {
    if (code === i18n.language) return;

    persistLanguage(code);

    // 1) 切换 i18n
    await i18n.changeLanguage(code);

    // 2) 如果你未来做了 URL 前缀语言（/en/... /de/... /zh/...）
    //    这里可以做 _pathname rewrite。
    //    目前为避免误伤路由结构，保持“只刷新当前页”。
    router.refresh();

    setOpen(false);
  }

  const baseBtn = cx(
    "inline-flex items-center gap-2 rounded-md border",
    "border-neutral-200 dark:border-neutral-800",
    "bg-white/70 dark:bg-neutral-950/40",
    "hover:bg-white dark:hover:bg-neutral-950/60",
    "text-neutral-800 dark:text-neutral-100",
    "transition",
    sizeClass(size)
  );

  if (variant === "minimal") {
    return (
      <button
        type="button"
        aria-label={ariaLabel}
        className={cx(
          "text-sm text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white",
          className
        )}
        onClick={() => setOpen((v) => !v)}
      >
        {displayName(current)}
      </button>
    );
  }

  if (variant === "button") {
    return (
      <div className={cx("inline-flex gap-2", className)}>
        {LANGS.map((l) => {
          const active = l.code === current.code;
          return (
            <button
              key={l.code}
              type="button"
              aria-label={`${ariaLabel}: ${l.label}`}
              className={cx(
                baseBtn,
                active &&
                  "border-neutral-900 dark:border-white text-neutral-900 dark:text-white"
              )}
              onClick={() => void setLanguage(l.code)}
            >
              {displayName(l)}
            </button>
          );
        })}
      </div>
    );
  }

  // dropdown
  return (
    <div ref={ref} className={cx("relative inline-block", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        className={baseBtn}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{displayName(current)}</span>
        <span className="ml-1 opacity-70">▾</span>
      </button>

      {open && (
        <div
          role="menu"
          className={cx(
            "absolute right-0 mt-2 min-w-[160px] overflow-hidden rounded-md border",
            "border-neutral-200 dark:border-neutral-800",
            "bg-white dark:bg-neutral-950",
            "shadow-lg"
          )}
        >
          {LANGS.map((l) => {
            const active = l.code === current.code;
            return (
              <button
                key={l.code}
                type="button"
                role="menuitem"
                className={cx(
                  "w-full text-left px-3 py-2 text-sm",
                  "hover:bg-neutral-100 dark:hover:bg-neutral-900",
                  active && "bg-neutral-100 dark:bg-neutral-900"
                )}
                onClick={() => void setLanguage(l.code)}
              >
                {displayName(l)}
              </button>
            );
          })}
          <div className="px-3 py-2 text-[11px] text-neutral-500 dark:text-neutral-500 border-t border-neutral-200 dark:border-neutral-800">
            {t("lang.note", "Language is saved locally.")}
          </div>
        </div>
      )}
    </div>
  );
}

