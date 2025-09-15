// src/components/common/ThemeToggle.tsx
"use client";

import { useEffect, useState } from "react";

// 也可以换成你自己的图标库
function SunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...props}>
      <path d="M12 4V2m0 20v-2M4.93 4.93 3.52 3.52m16.96 16.96-1.41-1.41M4 12H2m20 0h-2M4.93 19.07l-1.41 1.41M20.48 3.52l-1.41 1.41" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  );
}

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...props}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

type ThemeMode = "light" | "dark" | "system";

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const isDark = mode === "dark" || (mode === "system" && getSystemPrefersDark());
  root.classList.toggle("dark", isDark);
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system");
  const [mounted, setMounted] = useState(false);

  // 初次挂载：读取 localStorage，应用主题
  useEffect(() => {
    try {
      const saved = (localStorage.getItem("theme-mode") as ThemeMode) || "system";
      setMode(saved);
      applyTheme(saved);
    } finally {
      setMounted(true);
    }
  }, []);

  // 跟随系统变化（当选择 system 时）
  useEffect(() => {
    if (!mounted) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (mode === "system") applyTheme("system");
    };
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, [mode, mounted]);

  const handleSet = (m: ThemeMode) => {
    setMode(m);
    try {
      localStorage.setItem("theme-mode", m);
    } catch {}
    applyTheme(m);
  };

  // 避免 SSR 与 CSR 不一致：未挂载前显示占位
  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <SunIcon />
      </button>
    );
  }

  const nextMode: ThemeMode = mode === "light" ? "dark" : mode === "dark" ? "system" : "light";
  const labelMap: Record<ThemeMode, string> = {
    light: "浅色模式",
    dark: "深色模式",
    system: "系统模式",
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => handleSet(nextMode)}
        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        aria-label={`切换主题（当前：${labelMap[mode]}）`}
        title={`切换主题（当前：${labelMap[mode]}）`}
      >
        {mode === "dark" ? <MoonIcon /> : <SunIcon />}
      </button>
    </div>
  );
}

