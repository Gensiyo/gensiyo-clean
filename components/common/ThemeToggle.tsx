"use client";

import { useMemo } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";

type Theme = "light" | "dark" | "system";
type TFunc = (key: string, defaultValue?: string) => string;

function getThemeLabel(theme: Theme, t: TFunc): string {
  switch (theme) {
    case "light":
      return t("theme.light", "Light mode");
    case "dark":
      return t("theme.dark", "Dark mode");
    case "system":
      return t("theme.system", "System mode");
    default:
      return "";
  }
}

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { t: tRaw } = useTranslation();

  // react-i18next 的 t 在你的工程里被推断成 unknown（通常是类型配置未接入）
  // 这里用一个安全的函数签名兜底即可，不影响运行
  const t = tRaw as unknown as TFunc;

  const current = (theme ?? "system") as Theme;

  const label = useMemo(() => {
    // resolvedTheme 可能是 'light' | 'dark' | undefined
    // 但我们 UI 显示仍以用户选择的 theme 为准
    return getThemeLabel(current, t);
  }, [current, t]);

  function cycle() {
    const next: Theme =
      current === "light" ? "dark" : current === "dark" ? "system" : "light";
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={cycle}
      className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
      aria-label={label}
      title={label}
    >
      <span className="opacity-80">
        {resolvedTheme === "dark" ? "🌙" : "☀️"}
      </span>
      <span>{label}</span>
    </button>
  );
}

